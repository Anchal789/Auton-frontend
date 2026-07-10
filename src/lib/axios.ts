import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { getSession, saveSession, clearAllAuth } from "../utils/session";
import { decrypt } from "../utils/encryption";

type RetryRequest = InternalAxiosRequestConfig & { _retry?: boolean };

const api = axios.create({
	baseURL: import.meta.env.VITE_BASE_URL,
	headers: { "Content-Type": "application/json" },
	timeout: 1500000,
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
	const session = getSession();
	if (session?.accessToken) {
		config.headers.Authorization = `Bearer ${session.accessToken}`;
	}
	return config;
});

let isRefreshing = false;
let failedQueue: {
	resolve: (token: string) => void;
	reject: (error: unknown) => void;
}[] = [];

const processQueue = (error: unknown, token: string | null = null) => {
	failedQueue.forEach((p) => {
		if (token) p.resolve(token);
		else p.reject(error);
	});
	failedQueue = [];
};

api.interceptors.response.use(
	(res) => res,
	async (error: AxiosError) => {
		const originalRequest = error.config as RetryRequest;

		if (!originalRequest) return Promise.reject(error);

		const status = error.response?.status;

		const isAuthRoute =
			originalRequest.url?.includes("/auth/login") ||
			originalRequest.url?.includes("/auth/register") ||
			originalRequest.url?.includes("/auth/refresh");

		if (status !== 401 || isAuthRoute) {
			const msg =
				(error.response?.data as unknown)?.message ||
				error.message ||
				"Something went wrong";
			return Promise.reject(new Error(msg));
		}

		if (originalRequest._retry) {
			return Promise.reject(error);
		}

		if (isRefreshing) {
			return new Promise((resolve, reject) => {
				failedQueue.push({
					resolve: (token: string) => {
						originalRequest.headers = originalRequest.headers || {};
						originalRequest.headers.Authorization = `Bearer ${token}`;
						resolve(api(originalRequest));
					},
					reject,
				});
			});
		}

		originalRequest._retry = true;
		isRefreshing = true;

		try {
			const stored = localStorage.getItem("qasist_refresh");
			if (!stored) throw new Error("Session expired");

			const parsed = decrypt(stored) as {
				refreshToken: string;
				sessionId: string;
			};

			if (!parsed?.refreshToken || !parsed?.sessionId) {
				throw new Error("Invalid refresh data");
			}

			const { data } = await axios.post(
				`${import.meta.env.VITE_BASE_URL}/auth/refresh`,
				{
					refreshToken: parsed.refreshToken,
					sessionId: parsed.sessionId,
				},
			);

			const {
				accessToken,
				refreshToken: newRefreshToken,
				expiresAt,
			} = data.data;

			if (!accessToken || !newRefreshToken) {
				throw new Error("Invalid refresh response");
			}

			saveSession(newRefreshToken, accessToken, expiresAt, parsed.sessionId);

			processQueue(null, accessToken);

			originalRequest.headers = originalRequest.headers || {};
			originalRequest.headers.Authorization = `Bearer ${accessToken}`;

			return api(originalRequest);
		} catch (err: unknown) {
			processQueue(err, null);
			clearAllAuth();
			return Promise.reject(
				new Error(
					err?.response?.data?.message || err?.message || "Session expired",
				),
			);
		} finally {
			isRefreshing = false;
		}
	},
);

export default api;

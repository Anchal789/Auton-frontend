import api from "./axios";

export const fetchData = async <T>({
	url,
	params,
	baseUrl,
}: {
	url: string;
	params?: Record<string, unknown>;
	baseUrl?: string;
}): Promise<T> => {
	return await api.get<T>(baseUrl ?? url, { params }).then((res) => res.data);
};

export const postData = async <T>({
	url,
	payload,
	params,
	baseUrl,
}: {
	url: string;
	payload: unknown;
	params?: Record<string, unknown>;
	baseUrl?: string;
}): Promise<T> => {
	const res = await api.post<T>(baseUrl ?? url, payload, { params });
	return res.data;
};

export const putData = async <T>({
	url,
	payload,
	params,
	baseUrl,
}: {
	url: string;
	payload: unknown;
	params?: Record<string, unknown>;
	baseUrl?: string;
}): Promise<T> => {
	const res = await api.put<T>(baseUrl ?? url, payload, { params });
	return res.data;
};

export const deleteData = async <T>({
	url,
	params,
	baseUrl,
}: {
	url: string;
	params?: Record<string, unknown>;
	baseUrl?: string;
}): Promise<T> => {
	return await api.delete<T>(baseUrl ?? url, { params }).then((res) => res.data);
};

// session.ts

import { AuthUserData } from "../types/Auth";
import { SessionDataType } from "../types/common";
import { decrypt, encrypt } from "./encryption";

const SESSION_KEY = "qasist_session";
const REFRESH_KEY = "qasist_refresh";
const AUTH_KEY = "qasist_auth";

export const saveSession = (
	refreshToken: string,
	accessToken: string,
	expiresAt: string,
	sessionId?: string
): void => {
	const session: SessionDataType = {
		refreshToken,
		accessToken,
		expiresAt,
		createdAt: Date.now(),
	};
	sessionStorage.setItem(SESSION_KEY, encrypt(session));

	localStorage.setItem(REFRESH_KEY, encrypt({ refreshToken, sessionId }));
};

export const getSession = (): SessionDataType | null => {
	const raw = sessionStorage.getItem(SESSION_KEY);
	if (!raw) return null;
	
	const session = decrypt<SessionDataType>(raw);
	return session;
};

export const getRefreshToken = (): string | null => {
	const raw = localStorage.getItem(REFRESH_KEY);
	if (!raw) return null;
	const data = decrypt<{ refreshToken: string }>(raw);
	return data?.refreshToken ?? null;
};

export const clearSession = (): void => {
	sessionStorage.removeItem(SESSION_KEY);
};

export const clearAllAuth = (): void => {
	sessionStorage.removeItem(SESSION_KEY);
	localStorage.removeItem(REFRESH_KEY);
	localStorage.removeItem(AUTH_KEY);
};

export const saveAuthToLocal = (user: AuthUserData): void => {
	const safeData: AuthUserData = {
		uuid: user.uuid,
		email: user.email,
		photoUrl: user.photoUrl,
		name: user.name,
		firstName: user.firstName,
		lastName: user.lastName,
		emailVerified: user.emailVerified,
		role: user.role,
	};
	localStorage.setItem(AUTH_KEY, encrypt(safeData));
};

export const loadAuthFromLocal = (): AuthUserData | null => {
	const raw = localStorage.getItem(AUTH_KEY);
	if (!raw) return null;
	return decrypt<AuthUserData>(raw);
};
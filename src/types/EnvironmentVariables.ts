/** Matches backend EnvironmentDto (read response) */
export interface ProjectEnvironmentVariableType {
	id: string;
	projectId: string;
	name: string;
	baseUrl: string;
	globalHeaders: Record<string, string>;
	isProduction: boolean;
	allowExecution: boolean;
	createdAt: string;
	updatedAt: string | null;
	variables: Record<string, string>;
	authConfig?: EnvironmentAuthConfigDto;
}

/** Matches backend EnvironmentAuthConfigDto (safe read — no secrets) */
export interface EnvironmentAuthConfigDto {
	authType: number;
	loginEndpoint: string | null;
	tokenPath: string | null;
	refreshTokenPath: string | null;
	headerName: string;
	prefix: string;
	hasStaticToken: boolean;
	hasCredentials: boolean;
	customHeaders: Record<string, string>;
}

/** Form-side type where variables/globalHeaders/customHeaders are raw text strings */
export interface EnvironmentFormValues {
	name: string | null;
	baseUrl: string | null;
	globalHeaders: string | null;
	isProduction: boolean;
	allowExecution: boolean;
	variables: string | null;
	authConfig?: {
		authType: number;
		loginEndpoint: string | null;
		token: string | null;
		tokenPath: string | null;
		refreshTokenPath: string | null;
		headerName: string | null;
		prefix: string | null;
		hasStaticToken: boolean;
		hasCredentials: boolean;
		customHeaders: string | null;
		loginBody: string | null;
		loginContentType: string | null;
		expiryPath: string | null;
		username: string | null;
		password: string | null;
		headerValue: string | null;
		refreshEndpoint: string | null;
		refreshBody: string | null;
	};
}

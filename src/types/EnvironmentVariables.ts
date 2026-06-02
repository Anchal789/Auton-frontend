export interface ProjectEnvironmentVariableType {
	id: string;
	projectId: string;
	name: string | null;
	baseUrl: string | null;
	globalHeaders: Record<string, string> | string | null;
	isProduction: boolean;
	allowExecution: boolean;
	createdAt: string | null;
	updatedAt: string | null;
	variables: Record<string, string> | string | null;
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
		customHeaders?: Record<string, string> | string | null;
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

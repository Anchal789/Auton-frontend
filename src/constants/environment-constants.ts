import { ProjectEnvironmentVariableType } from "../types/EnvironmentVariables";

export const defaultEnvironmentVariableSettingValue: Partial<ProjectEnvironmentVariableType> =
	{
		name: null,
		baseUrl: null,
		globalHeaders: null,
		isProduction: false,
		allowExecution: true,
		variables: null,
		authConfig: {
			authType: 0,
			loginEndpoint: null,
			token: null,
			tokenPath: null,
			refreshTokenPath: null,
			headerName: null,
			prefix: null,
			hasStaticToken: false,
			hasCredentials: false,
			customHeaders: null,
			loginBody: null,
			loginContentType: null,
			expiryPath: null,
			username: null,
			password: null,
			headerValue: null,
			refreshEndpoint: null,
			refreshBody: null,
		},
	};

export const environmentAuthTypeOptions = [
	{
		label: "None",
		value: 0,
	},
	{
		label: "Bearer",
		value: 1,
	},
	{
		label: "ApiKey",
		value: 3,
	},
	{
		label: "Basic",
		value: 4,
	},
	{
		label: "OAuth2",
		value: 5,
	},
	{
		label: "Custom",
		value: 6,
	},
];

export const URL_REGEX = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;

export const JSON_PATH_REGEX =
	/^[a-zA-Z_][a-zA-Z0-9_]*(\.[a-zA-Z_][a-zA-Z0-9_]*)*$/;

export const HTTP_HEADER_NAME_REGEX = /^[A-Za-z0-9_-]+$/;

export const parseEnvString = (envText: string) => {
	const result = {};

	// Split the raw text by newlines
	const lines = envText.split("\n");

	lines.forEach((line) => {
		const trimmedLine = line.trim();

		// Skip empty lines and comments
		if (!trimmedLine || trimmedLine.startsWith("#")) {
			return;
		}

		// Find the first occurrence of '='
		const firstEqualsIndex = trimmedLine.indexOf("=");

		// If there's no '=', it's an invalid line, just skip it
		if (firstEqualsIndex === -1) {
			return;
		}

		// Extract the key and value based on the first '='
		const key = trimmedLine.substring(0, firstEqualsIndex).trim();
		let value = trimmedLine.substring(firstEqualsIndex + 1).trim();

		// Strip surrounding quotes if the user pasted them (e.g., VITE_API="http://...")
		if (
			(value.startsWith('"') && value.endsWith('"')) ||
			(value.startsWith("'") && value.endsWith("'"))
		) {
			value = value.substring(1, value.length - 1);
		}

		result[key] = value;
	});

	return result;
};

export const validateRawTextFormat = (
	value: Record<string, string> | string | null,
): boolean | string => {
	if (!value) return true; // Optional fields are valid when empty

	const lines = value.split("\n");

	for (let i = 0; i < lines.length; i++) {
		const trimmedLine = lines[i].trim();

		// Skip empty lines or comment lines
		if (!trimmedLine || trimmedLine.startsWith("#")) {
			continue;
		}

		// Check for the presence of the equals sign
		const firstEqualsIndex = trimmedLine.indexOf("=");
		if (firstEqualsIndex === -1) {
			return `Line ${i + 1} is missing an "=" assignment. Format must be KEY=VALUE.`;
		}

		// Extract key and check if it is empty
		const key = trimmedLine.substring(0, firstEqualsIndex).trim();
		if (!key) {
			return `Line ${i + 1} has an empty Key before the "=" sign.`;
		}

		// Ensure key doesn't contain spaces (standard config rule)
		if (/\s/.test(key)) {
			return `Line ${i + 1} contains an invalid Key "${key}". Keys cannot contain spaces.`;
		}
	}

	return true;
};

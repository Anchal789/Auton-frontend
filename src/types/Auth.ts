export interface AuthUserData {
	uuid: string;
	email: string;
	photoUrl: string;
	name: string | null;
	firstName: string | null;
	lastName: string | null;
	emailVerified: boolean;
	role?: number;
	accessToken?: string;
}

export interface AuthUser {
	user: AuthUserData;
	isLoggedIn?: boolean;
}

export interface UseAuthUser extends AuthUser {
	setAuthUser: (user: AuthUser) => void;
	logout: () => void;
}

export interface BackendLoginResponse {
	accessToken: string;
	refreshToken: string;
	expiresAt: string;
	user: {
		id: string;
		email: string;
		firstName: string;
		lastName: string;
		role: number;
		isActive: boolean;
	};
}

export interface BackendRegisterResponse {
	user: {
		email: string;
		firstName: string;
		lastName: string;
		password: string;
		role: number;
	};
}

export interface RegisterFormValuesType {
	email: string;
	password: string;
	confirmPassword: string;
	firstName?: string;
	lastName?: string;
}

export interface LoginFormValuesType {
	email: string;
	password: string;
}

export interface GoogleButtonProps {
	type: "signup" | "signin" | "continue";
	onClick: () => void;
	disabled?: boolean;
	loading?: boolean;
}

export interface AuthCardProps {
	title: string;
	subtitle?: string;
	children: React.ReactNode;
	/** Rendered below the card (e.g. "Don't have an account?") */
	footer?: React.ReactNode;
}

export interface AuthSubmitButtonProps {
	loading: boolean;
	disabled: boolean;
	label: string;
}
// Password: 6–20 chars, at least 1 letter, 1 number, 1 symbol
const PASSWORD_REGEX =
	/^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~])[A-Za-z\d!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]{6,20}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[A-Za-z\s'-]{1,50}$/;

export const validateEmail = (email: string): string | null => {
	if (!email.trim()) return "Email is required.";
	if (!EMAIL_REGEX.test(email.trim())) return "Enter a valid email address.";
	return null;
};

export const validatePassword = (password: string): string | null => {
	if (!password) return "Password is required.";
	if (password.length < 6) return "Password must be at least 6 characters.";
	if (password.length > 20) return "Password must be at most 20 characters.";
	if (!PASSWORD_REGEX.test(password))
		return "Password must contain letters, a number, and a symbol (e.g. @, #, !).";
	return null;
};

export const validateFirstName = (name: string): string | null => {
	if (!name.trim()) return "First name is required.";
	if (!NAME_REGEX.test(name.trim()))
		return "First name can only contain letters.";
	return null;
};

export const validateLastName = (name: string): string | null => {
	if (!name.trim()) return "Last name is required.";
	if (!NAME_REGEX.test(name.trim()))
		return "Last name can only contain letters.";
	return null;
};

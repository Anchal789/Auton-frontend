import { useState } from "react";
import { signInWithGoogle } from "../../utils/google-sign-in";
import GoogleButton from "../../ui/GoogleButton";
import AuthCard from "../../ui/AuthCard";
import AuthSubmitButton from "../../ui/AuthSubmitButton";
import ErrorAlert from "../../components/ErrorAlert";
import { useAuth } from "../../store/useStore";
import { saveSession, saveAuthToLocal } from "../../utils/session";
import { useNavigate } from "react-router-dom";
import { InputAdornment } from "@mui/material";
import { v4 as uuidv4 } from "uuid";
import { useForm } from "react-hook-form";
import {
	AuthUserData,
	BackendLoginResponse,
	BackendRegisterResponse,
	RegisterFormValuesType,
} from "../../types/Auth";
import TextField from "../../components/TextField";
import { EMAIL_REGEX, PASSWORD_REGEX } from "../../constants/auth-constants";
import Typography from "../../components/Typography";
import Box from "../../components/Box";
import { useMutateData } from "../../lib/useData";
import { Lock, Mail, Person } from "@mui/icons-material";

const RegisterPage = () => {
	const { setAuthUser } = useAuth();
	const navigate = useNavigate();

	const { mutateAsync: registerMutate } =
		useMutateData<BackendRegisterResponse>();
	const { mutateAsync: loginMutate } = useMutateData<BackendLoginResponse>();

	const [loading, setLoading] = useState(false);
	const [googleLoading, setGoogleLoading] = useState(false);
	const [globalError, setGlobalError] = useState<string | null>(null);

	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm<RegisterFormValuesType>({
		defaultValues: {
			email: "",
			password: "",
			confirmPassword: "",
			firstName: "",
			lastName: "",
		},
		mode: "onTouched",
	});

	const passwordValue = watch("password");

	const finishAndStore = (
		userData: AuthUserData,
		accessToken: string,
		refreshToken: string,
		expiresAt: string,
	) => {
		setAuthUser({ user: userData, isLoggedIn: true });
		saveAuthToLocal(userData);
		saveSession(refreshToken, accessToken, expiresAt);
		navigate("/projects", { replace: true });
	};

	const handleGoogleSignup = async () => {
		setGlobalError(null);
		setGoogleLoading(true);
		try {
			const user = await signInWithGoogle();
			if (!user?.email)
				throw new Error("Google sign-in was cancelled or failed.");

			const nameParts = user.displayName?.split(" ") ?? [];
			const gFirst = nameParts[0] || "User";
			const gLast = nameParts.slice(1).join(" ") || "";

			try {
				await registerMutate({
					url: "/auth/register",
					payload: {
						email: user.email,
						password: uuidv4(),
						firstName: gFirst,
						lastName: gLast,
					},
				});
			} catch (error) {
				console.error(error);
			}

			const firebaseToken = await user.getIdToken();
			const loginRes = await loginMutate({
				url: "/auth/login",
				payload: {
					email: user.email,
					password: firebaseToken,
					sessionId: uuidv4(),
				},
			});

			finishAndStore(
				{
					uuid: user.uid,
					email: user.email,
					photoUrl: user.photoURL || "",
					name: user.displayName,
					firstName: gFirst,
					lastName: gLast,
					emailVerified: user.emailVerified,
					role: loginRes.data.user.role,
				},
				loginRes.data.accessToken,
				loginRes.data.refreshToken,
				loginRes.data.expiresAt,
			);
		} catch (err: unknown) {
			setGlobalError(
				err instanceof Error ? err.message : "Google sign-up failed.",
			);
		} finally {
			setGoogleLoading(false);
		}
	};

	const onSubmit = async (data: RegisterFormValuesType) => {
		setGlobalError(null);
		setLoading(true);
		try {
			const firstName = data.firstName?.trim() || "";
			const lastName = data.lastName?.trim() || "";

			await registerMutate({
				url: "/auth/register",
				payload: {
					email: data.email,
					password: data.password,
					firstName,
					lastName,
				},
			});

			const loginRes = await loginMutate({
				url: "/auth/login",
				payload: {
					email: data.email,
					password: data.password,
					sessionId: uuidv4(),
				},
			});

			finishAndStore(
				{
					uuid: loginRes.data.user.id,
					email: data.email,
					photoUrl: "",
					name: [firstName, lastName].filter(Boolean).join(" ") || null,
					firstName: firstName || null,
					lastName: lastName || null,
					emailVerified: false,
					role: loginRes.data.user.role,
				},
				loginRes.data.accessToken,
				loginRes.data.refreshToken,
				loginRes.data.expiresAt,
			);
		} catch (err: unknown) {
			if (err instanceof Error) {
				const msg = err.message;
				if (
					msg.includes("already exists") ||
					msg.includes("already registered")
				)
					setGlobalError(
						"An account with this email already exists. Try logging in.",
					);
				else setGlobalError(msg || "Registration failed. Please try again.");
			} else {
				setGlobalError("Something went wrong. Please try again.");
			}
		} finally {
			setLoading(false);
		}
	};

	return (
		<AuthCard
			title='Start shipping faster'
			subtitle='Create your account and get started today'
			footer={
				<Typography variant='body2' sx={{ color: "text.secondary" }}>
					Already have an account?{" "}
					<Typography
						component='span'
						variant='body2'
						fontWeight={500}
						onClick={() => navigate("/login")}
						sx={{
							color: "secondary.main",
							cursor: "pointer",
							"&:hover": { color: "secondary.light" },
							transition: "color 0.15s",
						}}
					>
						Sign in
					</Typography>
				</Typography>
			}
		>
			<form
				onSubmit={handleSubmit(onSubmit)}
				style={{ display: "flex", flexDirection: "column", gap: 16 }}
			>
				<Box sx={{ display: "flex", gap: 1.5 }}>
					<Box sx={{ flex: 1 }}>
						<Typography
							variant='body2'
							fontWeight={500}
							sx={{ color: "text.primary", mb: 0.75 }}
						>
							First Name
						</Typography>
						<TextField
							placeholder='Jane'
							autoComplete='given-name'
							error={!!errors.firstName}
							helperText={errors.firstName?.message ?? ""}
							slotProps={{
								input: {
									startAdornment: (
										<InputAdornment position='start'>
											<Person sx={{ fontSize: 17 }} />
										</InputAdornment>
									),
								},
							}}
							{...register("firstName", {
								maxLength: { value: 50, message: "Max 50 characters." },
							})}
						/>
					</Box>

					<Box sx={{ flex: 1 }}>
						<Typography
							variant='body2'
							fontWeight={500}
							sx={{ color: "text.primary", mb: 0.75 }}
						>
							Last Name
						</Typography>
						<TextField
							placeholder='Doe'
							autoComplete='family-name'
							error={!!errors.lastName}
							helperText={errors.lastName?.message ?? ""}
							slotProps={{
								input: {
									startAdornment: (
										<InputAdornment position='start'>
											<Person sx={{ fontSize: 17 }} />
										</InputAdornment>
									),
								},
							}}
							{...register("lastName", {
								maxLength: { value: 50, message: "Max 50 characters." },
							})}
						/>
					</Box>
				</Box>

				<Box>
					<Typography
						variant='body2'
						fontWeight={500}
						sx={{ color: "text.primary", mb: 0.75 }}
					>
						Work Email
					</Typography>
					<TextField
						type='email'
						placeholder='you@company.com'
						autoComplete='email'
						error={!!errors.email}
						helperText={errors.email?.message ?? ""}
						slotProps={{
							input: {
								startAdornment: (
									<InputAdornment position='start'>
										<Mail sx={{ fontSize: 17 }} />
									</InputAdornment>
								),
							},
						}}
						{...register("email", {
							required: "Email is required.",
							pattern: {
								value: EMAIL_REGEX,
								message: "Enter a valid email address.",
							},
						})}
					/>
				</Box>

				<Box>
					<Typography
						variant='body2'
						fontWeight={500}
						sx={{ color: "text.primary", mb: 0.75 }}
					>
						Password
					</Typography>
					<TextField
						isPassword
						placeholder='Min 6 chars, include a symbol'
						autoComplete='new-password'
						error={!!errors.password}
						helperText={errors.password?.message ?? ""}
						slotProps={{
							input: {
								startAdornment: (
									<InputAdornment position='start'>
										<Lock sx={{ fontSize: 17 }} />
									</InputAdornment>
								),
							},
						}}
						{...register("password", {
							required: "Password is required.",
							pattern: {
								value: PASSWORD_REGEX,
								message: "6–20 characters · letters, numbers & symbol",
							},
						})}
					/>
				</Box>

				<Box>
					<Typography
						variant='body2'
						fontWeight={500}
						sx={{ color: "text.primary", mb: 0.75 }}
					>
						Confirm Password
					</Typography>
					<TextField
						isPassword
						placeholder='Re-enter your password'
						autoComplete='new-password'
						error={!!errors.confirmPassword}
						helperText={errors.confirmPassword?.message ?? ""}
						slotProps={{
							input: {
								startAdornment: (
									<InputAdornment position='start'>
										<Lock sx={{ fontSize: 17 }} />
									</InputAdornment>
								),
							},
						}}
						{...register("confirmPassword", {
							required: "Please confirm your password.",
							validate: (value) =>
								value === passwordValue || "Passwords do not match.",
						})}
					/>
				</Box>

				<ErrorAlert message={globalError} />

				<AuthSubmitButton
					loading={loading}
					disabled={googleLoading}
					label='Create Account'
				/>
			</form>

			<Box
				sx={{ mt: 3, pt: 3, borderTop: "1px solid", borderColor: "divider" }}
			>
				<GoogleButton
					type='signup'
					onClick={handleGoogleSignup}
					disabled={loading}
					loading={googleLoading}
				/>
			</Box>
		</AuthCard>
	);
};

export default RegisterPage;

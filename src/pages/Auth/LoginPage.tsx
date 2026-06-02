import { useState } from "react";
import { signInWithGoogle } from "../../utils/google-sign-in";
import GoogleButton from "../../ui/GoogleButton";
import AuthCard from "../../ui/AuthCard";
import AuthSubmitButton from "../../ui/AuthSubmitButton";
import OrDivider from "../../components/Divider";
import ErrorAlert from "../../components/ErrorAlert";
import { useAuth } from "../../store/useStore";
import { saveSession, saveAuthToLocal } from "../../utils/session";
import { useNavigate, useLocation } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import {
	AuthUserData,
	BackendLoginResponse,
	LoginFormValuesType,
} from "../../types/Auth";
import TextField from "../../components/TextField";
import {
	Link,
	Checkbox,
	FormControlLabel,
	InputAdornment,
} from "@mui/material";
import Typography from "../../components/Typography";
import Box from "../../components/Box";
import { useForm } from "react-hook-form";
import { EMAIL_REGEX, PASSWORD_REGEX } from "../../constants/auth-constants";
import { useMutateData } from "../../lib/useData";
import { Lock, Mail } from "@mui/icons-material";

const LoginPage = () => {
	const { setAuthUser } = useAuth();
	const { mutateAsync: loginMutate } = useMutateData<BackendLoginResponse>();

	const navigate = useNavigate();
	const location = useLocation();
	const from = (location.state as { from?: string })?.from || "/projects";

	const [globalError, setGlobalError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [googleLoading, setGoogleLoading] = useState(false);
	const [rememberMe, setRememberMe] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<LoginFormValuesType>({
		defaultValues: { email: "", password: "" },
		mode: "onTouched",
	});

	const finishAndStore = (
		userData: AuthUserData,
		accessToken: string,
		refreshToken: string,
		expiresAt: string,
		sessionId: string,
	) => {
		setAuthUser({ user: userData, isLoggedIn: true });
		saveAuthToLocal(userData);
		saveSession(refreshToken, accessToken, expiresAt, sessionId);
		navigate(from, { replace: true });
	};

	const handleGoogleLogin = async () => {
		setGlobalError(null);
		setGoogleLoading(true);
		try {
			const user = await signInWithGoogle();
			if (!user?.email)
				throw new Error("Google sign-in was cancelled or failed.");

			const firebaseToken = await user.getIdToken();
			const sessionId = uuidv4();
			const loginRes = await loginMutate({
				url: "/auth/login",
				payload: {
					email: user.email,
					password: firebaseToken,
					sessionId,
				},
			});

			const nameParts = user.displayName?.split(" ") ?? [];
			finishAndStore(
				{
					uuid: user.uid,
					email: user.email,
					photoUrl: user.photoURL || "",
					name: user.displayName,
					firstName: nameParts[0] || null,
					lastName: nameParts.slice(1).join(" ") || null,
					emailVerified: user.emailVerified,
					role: loginRes.data.user.role,
				},
				loginRes.data.accessToken,
				loginRes.data.refreshToken,
				loginRes.data.expiresAt,
				sessionId,
			);
		} catch (err: unknown) {
			setGlobalError(
				err instanceof Error ? err.message : "Google login failed.",
			);
		} finally {
			setGoogleLoading(false);
		}
	};

	const onSubmit = async (data: LoginFormValuesType) => {
		setGlobalError(null);
		setLoading(true);
		try {
			const sessionId = uuidv4();
			const loginRes = await loginMutate({
				url: "/auth/login",
				payload: { email: data.email, password: data.password, sessionId },
			});

			finishAndStore(
				{
					uuid: loginRes.data.user.id,
					email: data.email,
					photoUrl: "",
					name: null,
					firstName: loginRes.data.user.firstName || null,
					lastName: loginRes.data.user.lastName || null,
					emailVerified: false,
					role: loginRes.data.user.role,
				},
				loginRes.data.accessToken,
				loginRes.data.refreshToken,
				loginRes.data.expiresAt,
				sessionId,
			);
		} catch (err: unknown) {
			if (err instanceof Error) {
				const msg = err.message;
				if (
					msg.includes("Invalid") ||
					msg.includes("credentials") ||
					msg.includes("password")
				)
					setGlobalError("Invalid email or password. Please try again.");
				else setGlobalError(msg || "Login failed. Please try again.");
			} else {
				setGlobalError("Login failed.");
			}
		} finally {
			setLoading(false);
		}
	};

	return (
		<AuthCard
			title='Welcome back'
			subtitle='Sign in to continue your QA journey'
			footer={
				<Typography variant='body2' sx={{ color: "text.secondary" }}>
					Don't have an account?{" "}
					<Typography
						component='span'
						variant='body2'
						fontWeight={500}
						onClick={() => navigate("/register")}
						sx={{
							color: "secondary.main",
							cursor: "pointer",
							"&:hover": { color: "secondary.light" },
							transition: "color 0.15s",
						}}
					>
						Sign up
					</Typography>
				</Typography>
			}
		>
			<GoogleButton
				type='signin'
				onClick={handleGoogleLogin}
				disabled={loading}
				loading={googleLoading}
			/>

			<Box sx={{ "& .MuiTypography-root": { color: "text.secondary" } }}>
				<OrDivider />
			</Box>

			<form
				onSubmit={handleSubmit(onSubmit)}
				style={{ display: "flex", flexDirection: "column", gap: 16 }}
			>
				<Box>
					<Typography
						variant='body2'
						fontWeight={500}
						sx={{ color: "text.primary", mb: 0.75 }}
					>
						Email Address
					</Typography>
					<TextField
						type='email'
						placeholder='you@example.com'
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
					<Box
						sx={{
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center",
							mb: 0.75,
						}}
					>
						<Typography
							variant='body2'
							fontWeight={500}
							sx={{ color: "text.primary" }}
						>
							Password
						</Typography>
					</Box>
					<TextField
						isPassword
						placeholder='Your password'
						autoComplete='current-password'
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
								message: "6–40 characters · letters, numbers & symbol",
							},
						})}
					/>
				</Box>

				<Box
					sx={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
					}}
				>
					<FormControlLabel
						control={
							<Checkbox
								size='small'
								checked={rememberMe}
								onChange={(e) => setRememberMe(e.target.checked)}
								sx={{
									color: "text.disabled",
									"&.Mui-checked": { color: "secondary.main" },
									p: 0.5,
								}}
							/>
						}
						label={
							<Typography variant='body2' sx={{ color: "text.secondary" }}>
								Remember me
							</Typography>
						}
						sx={{ m: 0, gap: 0.5 }}
					/>

					<Link
						href='/forgot-password'
						underline='hover'
						variant='caption'
						sx={{
							color: "secondary.main",
							fontWeight: 500,
							"&:hover": { color: "secondary.light" },
							transition: "color 0.15s",
						}}
					>
						Forgot password?
					</Link>
				</Box>

				<ErrorAlert message={globalError} />

				<AuthSubmitButton 
					loading={loading} 
					disabled={googleLoading} 
					label="Sign In" 
				/>
			</form>
		</AuthCard>
	);
};

export default LoginPage;
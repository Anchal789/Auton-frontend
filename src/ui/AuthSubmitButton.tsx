import { alpha } from "@mui/material";
import { ArrowRight } from "@mui/icons-material";
import Button from "../components/Button";
import { AuthSubmitButtonProps } from "../types/Auth";

const AuthSubmitButton = ({
	loading,
	disabled,
	label,
}: AuthSubmitButtonProps) => (
	<Button
		type='submit'
		fullWidth
		loading={loading}
		disabled={disabled}
		endIcon={!loading ? <ArrowRight sx={{ fontSize: 18 }} /> : undefined}
		sx={{
			mt: 1,
			background: (theme) =>
				`linear-gradient(to right, ${theme.palette.secondary.main}, ${alpha(
					theme.palette.secondary.main,
					0.7,
				)})`,
			color: "secondary.contrastText",
			borderRadius: "12px",
			py: 1.4,
			fontWeight: 600,
			fontSize: "15px",
			boxShadow: "none",
			letterSpacing: "0.01em",
			transition: "box-shadow 0.2s, background 0.2s, transform 0.2s",
			"&:hover": {
				background: (theme) =>
					`linear-gradient(to right, ${theme.palette.secondary.light}, ${theme.palette.secondary.main})`,
				boxShadow: (theme) =>
					`0 8px 28px ${alpha(theme.palette.secondary.main, 0.25)}`,
				"& .MuiButton-endIcon": {
					transform: "translateX(4px)",
				},
			},
			"& .MuiButton-endIcon": {
				transition: "transform 0.2s",
			},
			"&.Mui-disabled": {
				background: (theme) => alpha(theme.palette.secondary.main, 0.25),
				color: "text.disabled",
			},
		}}
	>
		{label}
	</Button>
);

export default AuthSubmitButton;

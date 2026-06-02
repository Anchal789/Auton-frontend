import {
	Button as ButtonMui,
	CircularProgress,
	type ButtonProps,
} from "@mui/material";

const Button = ({
	loading = false,
	disabled,
	children,
	className,
	...props
}: ButtonProps & {
	loading?: boolean;
}) => {
	return (
		<ButtonMui
			fullWidth={props.fullWidth || false}
			disabled={disabled || loading}
			className={className}
			variant={props.variant || "contained"}
			color={props.color || "secondary"}
			{...props}
		>
			{loading ? <CircularProgress size={18} color='inherit' /> : children}
		</ButtonMui>
	);
};

export default Button;

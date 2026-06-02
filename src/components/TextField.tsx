import {
	TextField as MUITextField,
	TextFieldProps,
	InputAdornment,
	IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";

type AppTextFieldProps = TextFieldProps & {
	isPassword?: boolean;
};

const TextField = ({
	isPassword = false,
	type,
	...props
}: AppTextFieldProps) => {
	const [showPassword, setShowPassword] = useState(false);

	const inputType = isPassword ? (showPassword ? "text" : "password") : type;

	return (
		<MUITextField
			type={inputType}
			fullWidth
			size='small'
			variant='outlined'
			multiline={props.multiline || false}
			{...props}
			slotProps={{
				...props.slotProps,
				input: {
					...props.slotProps?.input,
					...(isPassword && {
						endAdornment: (
							<InputAdornment position='start'>
								<IconButton
									onClick={() => setShowPassword((v) => !v)}
									edge='end'
									size='small'
									tabIndex={-1}
									aria-label={showPassword ? "Hide password" : "Show password"}
								>
									{showPassword ? (
										<VisibilityOff fontSize='small' />
									) : (
										<Visibility fontSize='small' />
									)}
								</IconButton>
							</InputAdornment>
						),
					}),
				},
				formHelperText: {
					...props.slotProps?.formHelperText,
					style: {
						...props.slotProps?.formHelperText?.style,
						marginLeft: 0,
					},
				},
			}}
		/>
	);
};

export default TextField;

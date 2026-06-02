import { FunctionComponent } from "react";
import {
	FormControl,
	InputLabel,
	Select as MuiSelect,
	MenuItem,
} from "@mui/material";
import { CustomSelectProps } from "../types/common";

const Select: FunctionComponent<CustomSelectProps> = ({
	label,
	options,
	fullWidth = true,
	variant = "outlined",
	size,
	...props
}) => {
	const labelId = props.id ? `${props.id}-label` : "custom-select-label";

	return (
		<FormControl
			fullWidth={fullWidth}
			variant={variant}
			size={size}
			disabled={props.disabled}
			error={props.error}
			sx={props.sx}
		>
			{label && <InputLabel id={labelId}>{label}</InputLabel>}
			<MuiSelect
				labelId={label ? labelId : undefined}
				label={label}
				{...props}
				sx={undefined}
			>
				{options.map((option) => (
					<MenuItem
						key={option.value}
						value={option.value}
						disabled={option.disabled}
					>
						{option.label}
					</MenuItem>
				))}
			</MuiSelect>
		</FormControl>
	);
};

export default Select;

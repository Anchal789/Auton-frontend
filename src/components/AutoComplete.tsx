import {
	Autocomplete as MuiAutocomplete,
	type AutocompleteProps,
	type TextFieldProps,
	type ChipTypeMap,
} from "@mui/material"; 
import type { ElementType } from "react";
import TextField from "./TextField";

type AppAutocompleteProps<
	T,
	Multiple extends boolean | undefined = false,
	DisableClearable extends boolean | undefined = false,
	FreeSolo extends boolean | undefined = false,
	ChipComponent extends ElementType = ChipTypeMap["defaultComponent"],
> = Omit<
	AutocompleteProps<T, Multiple, DisableClearable, FreeSolo, ChipComponent>,
	"renderInput"
> & {
	label?: string;
	placeholder?: string;
	error?: boolean;
	helperText?: string;
	textFieldProps?: Omit<
		TextFieldProps,
		"label" | "placeholder" | "error" | "helperText"
	>;
	className?: string;
};
const Autocomplete = <
	T,
	Multiple extends boolean | undefined = false,
	DisableClearable extends boolean | undefined = false,
	FreeSolo extends boolean | undefined = false,
>({
	label,
	placeholder,
	error,
	helperText,
	textFieldProps,
	sx,
	className,
	...props
}: AppAutocompleteProps<T, Multiple, DisableClearable, FreeSolo>) => {
	return (
		<MuiAutocomplete
			className={className}
			{...props}
			sx={{
				"& .MuiOutlinedInput-root": {
					borderRadius: "8px",
				},
				...sx,
			}}
			renderInput={(params) => (
				<TextField
					{...params}
					{...textFieldProps}
					label={label}
					placeholder={placeholder}
					error={error}
					helperText={helperText}
					size='small'
					sx={{
						"& .MuiOutlinedInput-root": {
							borderRadius: "8px",
						},
						"& .MuiFormHelperText-root": {
							marginLeft: 0,
						},
						...textFieldProps?.sx,
					}}
				/>
			)}
		/>
	);
};

export default Autocomplete;

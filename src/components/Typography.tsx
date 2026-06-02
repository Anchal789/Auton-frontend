import {
	Typography as MuiTypography,
	type TypographyProps,
} from "@mui/material";

const Typography = ({
	children,
	fontWeight,
	className,
	...props
}: TypographyProps & { fontWeight?: number }) => {
	return (
		<MuiTypography
			className={className}
			sx={{
				fontWeight: fontWeight,
			}}
			{...props}
		>
			{children}
		</MuiTypography>
	);
};

export default Typography;

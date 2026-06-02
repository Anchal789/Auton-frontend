import { FunctionComponent } from "react";
import { BoxProps, Box as MuiBox } from "@mui/material";

const Box: FunctionComponent<BoxProps & { display?: string, to?: string }> = ({
	children,
	...props
}) => (
	<MuiBox
		component={props.component || "div"}
		sx={{
			display: props.display,
		}}
		{...props}
	>
		{children}
	</MuiBox>
);

export default Box;

import { Divider as MuiDivider } from "@mui/material";
import Box from "./Box";
import Typography from "./Typography";

const OrDivider = () => (
	<Box sx={{ display: "flex", alignItems: "center", gap: 1.5, my: 2.5 }}>
		<MuiDivider sx={{ flex: 1, borderColor: "#e5e7eb" }} />
		<Typography variant='caption' color='text.disabled'>
			or
		</Typography>
		<MuiDivider sx={{ flex: 1, borderColor: "#e5e7eb" }} />
	</Box>
);

export default OrDivider;

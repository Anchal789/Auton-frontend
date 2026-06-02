import { Search, Command } from "lucide-react";
import { alpha } from "@mui/material/styles";
import Box from "../../components/Box";
import Typography from "../../components/Typography";
import { FunctionComponent } from "react";
import { SidebarSearchProps } from "../../types/ui/Sidebar";

export const SidebarSearch: FunctionComponent<SidebarSearchProps> = ({ collapsed, theme }) => {
	if (collapsed) return null;

	return (
		<Box sx={{ px: 1.5, pt: 1.5, pb: 0.5 }}>
			<Box
				component="button"
				sx={{
					width: "100%",
					display: "flex",
					alignItems: "center",
					gap: 1,
					px: 1.5,
					py: 1,
					borderRadius: 2,
					bgcolor: "rgba(255,255,255,0.05)",
					border: "1px solid",
					borderColor: alpha(theme.palette.divider, 0.3),
					color: "text.secondary",
					cursor: "pointer",
					transition: "all 0.2s",
					"&:hover": {
						borderColor: alpha(theme.palette.divider, 0.6),
						color: "text.primary",
					},
				}}
			>
				<Search size={14} />
				<Typography sx={{ flex: 1, textAlign: "left", fontSize: "0.75rem" }}>
					Search or jump to…
				</Typography>
				<Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
					<Command size={12} />
					<Typography sx={{ fontSize: "0.75rem" }}>K</Typography>
				</Box>
			</Box>
		</Box>
	);
};
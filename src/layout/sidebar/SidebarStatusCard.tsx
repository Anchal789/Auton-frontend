import { Zap } from "lucide-react";
import { alpha } from "@mui/material/styles";
import Box from "../../components/Box";
import Typography from "../../components/Typography";
import { FunctionComponent } from "react";
import { SidebarStatusCardProps } from "../../types/ui/Sidebar";

export const SidebarStatusCard: FunctionComponent<SidebarStatusCardProps> = ({ collapsed, theme }) => {
	if (collapsed) return null;

	return (
		<Box
			sx={{
				mx: 1,
				mb: 1,
				p: 1.5,
				borderRadius: 3,
				background: `linear-gradient(to bottom right, ${alpha(theme.palette.secondary.main, 0.1)}, ${alpha(theme.palette.info.main, 0.05)})`,
				border: "1px solid",
				borderColor: alpha(theme.palette.secondary.main, 0.2),
			}}
		>
			<Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
				<Box sx={{ color: "secondary.main", display: "flex" }}>
					<Zap size={14} />
				</Box>
				<Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: "secondary.main" }}>
					Pro Plan
				</Typography>
			</Box>
			<Typography sx={{ fontSize: "0.6875rem", color: "text.secondary", mb: 1, lineHeight: 1.5 }}>
				847 / 1,000 AI tests used this month
			</Typography>
			<Box sx={{ height: 6, bgcolor: alpha(theme.palette.divider, 0.5), borderRadius: 50, overflow: "hidden" }}>
				<Box
					sx={{
						height: "100%",
						width: "84.7%",
						background: `linear-gradient(to right, ${theme.palette.secondary.main}, ${theme.palette.info.light})`,
						borderRadius: 50,
					}}
				/>
			</Box>
		</Box>
	);
};
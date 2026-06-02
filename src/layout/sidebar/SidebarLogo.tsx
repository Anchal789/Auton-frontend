import { Activity, Circle } from "lucide-react";
import { alpha } from "@mui/material/styles";
import Box from "../../components/Box";
import Typography from "../../components/Typography";
import { FunctionComponent } from "react";
import { SidebarLogoProps } from "../../types/ui/Sidebar";

export const SidebarLogo: FunctionComponent<SidebarLogoProps> = ({ collapsed, theme }) => {
	return (
		<Box
			sx={{
				display: "flex",
				alignItems: "center",
				height: 64,
				px: 2,
				borderBottom: "1px solid",
				borderColor: alpha(theme.palette.divider, 0.3),
				flexShrink: 0,
				position: "relative",
			}}
		>
			<Box sx={{ position: "relative", flexShrink: 0, display: "flex", alignItems: "center" }}>
				<Box
					sx={{
						position: "absolute",
						inset: 0,
						bgcolor: alpha(theme.palette.secondary.main, 0.3),
						borderRadius: 2,
						filter: "blur(4px)",
					}}
				/>
				<Box sx={{ color: "secondary.main", position: "relative", display: "flex" }}>
					<Activity size={28} />
				</Box>
			</Box>

			{!collapsed && (
				<Box sx={{ ml: 1.5, overflow: "hidden" }}>
					<Typography
						variant="h6"
						fontWeight={700}
						sx={{
							background: `linear-gradient(to right, ${theme.palette.secondary.main}, ${theme.palette.info.light})`,
							WebkitBackgroundClip: "text",
							WebkitTextFillColor: "transparent",
							whiteSpace: "nowrap",
							lineHeight: 1.2,
							transition: "opacity 0.2s ease",
						}}
					>
						QAsist
					</Typography>
					<Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mt: 0.25 }}>
						<Box sx={{ color: "success.main", display: "flex" }}>
							<Circle size={8} fill="currentColor" />
						</Box>
						<Typography sx={{ fontSize: "0.625rem", color: "text.secondary", whiteSpace: "nowrap" }}>
							All systems operational
						</Typography>
					</Box>
				</Box>
			)}
		</Box>
	);
};
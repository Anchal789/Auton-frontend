import { ChevronLeftIcon } from "lucide-react";
import { alpha } from "@mui/material/styles";
import Box from "../../components/Box";
import { FunctionComponent } from "react";
import { SidebarToggleButtonProps } from "../../types/ui/Sidebar";

export const SidebarToggleButton: FunctionComponent<SidebarToggleButtonProps> = ({ collapsed, setCollapsed, theme }) => {
	return (
		<Box
			component="button"
			onClick={() => setCollapsed(!collapsed)}
			sx={{
				display: { xs: "none", md: "flex" }, // Hide on mobile layouts
				position: "absolute",
				right: -12,
				top: 72,
				width: 24,
				height: 24,
				bgcolor: "background.default",
				border: "1px solid",
				borderColor: alpha(theme.palette.divider, 0.6),
				borderRadius: "50%",
				alignItems: "center",
				justifyContent: "center",
				cursor: "pointer",
				zIndex: 20,
				boxShadow: 2,
				transition: "all 0.2s ease",
				color: "text.secondary",
				"&:hover": {
					borderColor: alpha(theme.palette.secondary.main, 0.5),
					bgcolor: alpha(theme.palette.secondary.main, 0.1),
					color: "secondary.main",
				},
			}}
		>
			<ChevronLeftIcon
				size={14}
				style={{
					transform: collapsed ? "rotate(180deg)" : "none",
					transition: "transform 0.28s ease",
				}}
			/>
		</Box>
	);
};
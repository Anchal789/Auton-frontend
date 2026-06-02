import { Link as RouterLink } from "react-router-dom";
import { Settings, Bell, LogOutIcon } from "lucide-react";
import { alpha } from "@mui/material/styles";
import Box from "../../components/Box";
import Typography from "../../components/Typography";
import { FunctionComponent } from "react";
import { SidebarFooterProps } from "../../types/ui/Sidebar";

export const SidebarFooter: FunctionComponent<SidebarFooterProps & { onLinkClick?: () => void }> = ({ 
	collapsed, theme, isActive, onLinkClick 
}) => {
	return (
		<Box sx={{ px: 1, pb: 1, pt: 1, borderTop: "1px solid", borderColor: alpha(theme.palette.divider, 0.3), flexShrink: 0 }}>
			<Box
				component={RouterLink}
				to="/settings"
				onClick={onLinkClick}
				title={collapsed ? "Settings" : undefined}
				sx={{
					display: "flex",
					alignItems: "center",
					gap: 1.5,
					px: 1.5,
					py: 1.25,
					borderRadius: 2.5,
					mb: 0.5,
					textDecoration: "none",
					transition: "all 0.15s",
					bgcolor: isActive("/settings") ? alpha(theme.palette.secondary.main, 0.1) : "transparent",
					color: isActive("/settings") ? "secondary.main" : "text.secondary",
					"&:hover": {
						bgcolor: isActive("/settings") ? alpha(theme.palette.secondary.main, 0.1) : "rgba(255,255,255,0.05)",
						color: isActive("/settings") ? "secondary.main" : "text.primary",
					},
				}}
			>
				<Box sx={{ display: "flex", flexShrink: 0 }}>
					<Settings size={18} />
				</Box>
				{!collapsed && <Typography sx={{ fontSize: "0.875rem", fontWeight: 500 }}>Settings</Typography>}
			</Box>

			<Box
				sx={{
					display: "flex",
					alignItems: "center",
					justifyContent: collapsed ? "center" : "flex-start",
					gap: 1.5,
					px: 1.5,
					py: 1.25,
					borderRadius: 2.5,
					cursor: "pointer",
					transition: "all 0.15s",
					"&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
				}}
			>
				<Box
					sx={{
						width: 32,
						height: 32,
						borderRadius: "50%",
						background: `linear-gradient(to bottom right, ${theme.palette.secondary.main}, ${theme.palette.info.main})`,
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						flexShrink: 0,
						boxShadow: `0 4px 12px ${alpha(theme.palette.secondary.main, 0.2)}`,
					}}
				>
					<Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "secondary.contrastText" }}>
						JD
					</Typography>
				</Box>
				{!collapsed && (
					<Box sx={{ flex: 1, minWidth: 0 }}>
						<Typography sx={{ fontSize: "0.875rem", fontWeight: 500, color: "text.primary", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", lineHeight: 1, mb: 0.25 }}>
							John Doe
						</Typography>
						<Typography sx={{ fontSize: "0.6875rem", color: "text.secondary", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
							QA Lead · Acme Inc.
						</Typography>
					</Box>
				)}
				{!collapsed && (
					<Box sx={{ display: "flex", color: "text.secondary", flexShrink: 0 }}>
						<Bell size={16} />
					</Box>
				)}
			</Box>

			<Box
				component={RouterLink}
				to="/login"
				onClick={onLinkClick}
				title={collapsed ? "Sign Out" : undefined}
				sx={{
					display: "flex",
					alignItems: "center",
					gap: 1.5,
					px: 1.5,
					py: 1.25,
					borderRadius: 2.5,
					mt: 0.5,
					color: "text.secondary",
					textDecoration: "none",
					transition: "all 0.15s",
					"&:hover": {
						bgcolor: alpha(theme.palette.error.main, 0.1),
						color: "error.light",
					},
				}}
			>
				<Box sx={{ display: "flex", flexShrink: 0 }}>
					<LogOutIcon size={18} />
				</Box>
				{!collapsed && <Typography sx={{ fontSize: "0.875rem", fontWeight: 500 }}>Sign Out</Typography>}
			</Box>
		</Box>
	);
};
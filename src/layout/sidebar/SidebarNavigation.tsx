import { Link as RouterLink } from "react-router-dom";
import { alpha } from "@mui/material/styles";
import Box from "../../components/Box";
import Typography from "../../components/Typography";
import { navSections } from "../../constants/common-constants";
import { NavItem, SidebarNavigationProps } from "../../types/ui/Sidebar";
import { FunctionComponent } from "react";

export const SidebarNavigation: FunctionComponent<SidebarNavigationProps & { onLinkClick?: () => void }> = ({ 
	collapsed, theme, isActive, onLinkClick 
}) => {
	return (
		<Box
			component="nav"
			sx={{
				flex: 1,
				overflowY: "auto",
				py: 1.5,
				px: 1,
				"&::-webkit-scrollbar": { display: "none" },
				scrollbarWidth: "none",
			}}
		>
			{navSections.map((section) => (
				<Box key={section.label} sx={{ mb: 2.5 }}>
					{!collapsed && (
						<Typography
							sx={{
								px: 1.5,
								mb: 0.75,
								fontSize: "0.625rem",
								fontWeight: 600,
								color: alpha(theme.palette.text.secondary, 0.5),
								textTransform: "uppercase",
								letterSpacing: "0.1em",
							}}
						>
							{section.label}
						</Typography>
					)}
					{section.items.map((item: NavItem) => {
						const active = isActive(item.path);
						return (
							<Box
								component={RouterLink}
								to={item.path}
								key={item.label}
								onClick={onLinkClick}
								title={collapsed ? item.label : undefined}
								sx={{
									position: "relative",
									display: "flex",
									alignItems: "center",
									gap: 1.5,
									px: 1.5,
									py: 1.25,
									borderRadius: 2.5,
									mb: 0.25,
									textDecoration: "none",
									transition: "all 0.15s ease",
									bgcolor: active ? alpha(theme.palette.secondary.main, 0.1) : "transparent",
									color: active ? "secondary.main" : "text.secondary",
									"&:hover": {
										bgcolor: active ? alpha(theme.palette.secondary.main, 0.1) : "rgba(255,255,255,0.05)",
										color: active ? "secondary.main" : "text.primary",
									},
								}}
							>
								{active && (
									<Box
										sx={{
											position: "absolute",
											left: 0,
											top: "50%",
											transform: "translateY(-50%)",
											width: 3,
											height: 20,
											bgcolor: "secondary.main",
											borderTopRightRadius: 4,
											borderBottomRightRadius: 4,
										}}
									/>
								)}
								<Box sx={{ display: "flex", flexShrink: 0 }}>
									<item.icon size={18} />
								</Box>
								{!collapsed && (
									<Typography sx={{ fontSize: "0.875rem", fontWeight: 500, whiteSpace: "nowrap", flex: 1, lineHeight: 1 }}>
										{item.label}
									</Typography>
								)}
								{!collapsed && item.badge && (
									<Typography
										className={item.badgeColor}
										sx={{
											fontSize: "0.625rem",
											px: 0.75,
											py: 0.25,
											borderRadius: 50,
											fontWeight: 600,
											bgcolor: item.badgeColor ? undefined : alpha(theme.palette.divider, 0.5),
											color: item.badgeColor ? undefined : "text.secondary",
										}}
									>
										{item.badge}
									</Typography>
								)}
							</Box>
						);
					})}
				</Box>
			))}
		</Box>
	);
};
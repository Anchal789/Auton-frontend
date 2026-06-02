import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useTheme, alpha } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Menu } from "lucide-react";
import Box from "../../components/Box";

import { SidebarLogo } from "./SidebarLogo";
import { SidebarSearch } from "./SidebarSearch";
import { SidebarNavigation } from "./SidebarNavigation";
import { SidebarStatusCard } from "./SidebarStatusCard";
import { SidebarFooter } from "./SidebarFooter";
import { SidebarToggleButton } from "./SidebarToggleButton";

const Sidebar = () => {
	const [collapsed, setCollapsed] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);
	const location = useLocation();
	const theme = useTheme();
	
	// Mobile detection to control responsive drawer behavior
	const isMobile = useMediaQuery(theme.breakpoints.down("md"));
	
	// Force the sidebar to be fully expanded when viewed on mobile screens
	const effectiveCollapsed = isMobile ? false : collapsed;

	const isActive = (path: string) => {
		if (path === "/dashboard") return location.pathname === "/dashboard";
		return location.pathname.startsWith(path);
	};

	const handleMobileClose = () => {
		if (isMobile) setMobileOpen(false);
	};

	return (
		<>
			{/* ── Mobile Overlay Backdrop ── */}
			{isMobile && (
				<Box
					onClick={handleMobileClose}
					sx={{
						position: "fixed",
						inset: 0,
						bgcolor: "rgba(0, 0, 0, 0.6)",
						zIndex: 1199,
						backdropFilter: "blur(4px)",
						opacity: mobileOpen ? 1 : 0,
						pointerEvents: mobileOpen ? "auto" : "none",
						transition: "opacity 0.3s ease",
					}}
				/>
			)}

			{/* ── Sidebar Container ── */}
			<Box
				component="aside"
				sx={{
					position: { xs: "fixed", md: "relative" },
					zIndex: { xs: 1200, md: 1 },
					display: "flex",
					flexDirection: "column",
					borderRight: "1px solid",
					borderColor: alpha(theme.palette.divider, 0.4),
					bgcolor: "background.default",
					flexShrink: 0,
					overflow: "hidden",
					height: "100vh",
					width: { xs: 280, md: effectiveCollapsed ? 72 : 256 },
					transform: {
						xs: mobileOpen ? "translateX(0)" : "translateX(-100%)",
						md: "none",
					},
					transition: theme.transitions.create(["width", "transform"], {
						easing: theme.transitions.easing.sharp,
						duration: 280,
					}),
					boxShadow: { 
						xs: mobileOpen ? `4px 0 24px rgba(0,0,0,0.5)` : "none", 
						md: "none" 
					}
				}}
			>
				<Box
					sx={{
						position: "absolute",
						top: 0,
						left: 0,
						width: "100%",
						height: 192,
						background: `linear-gradient(to bottom, ${alpha(theme.palette.primary.main, 0.05)}, transparent)`,
						pointerEvents: "none",
					}}
				/>

				<SidebarLogo collapsed={effectiveCollapsed} theme={theme} />
				<SidebarSearch collapsed={effectiveCollapsed} theme={theme} />
				<SidebarNavigation 
					collapsed={effectiveCollapsed} 
					theme={theme} 
					isActive={isActive} 
					onLinkClick={handleMobileClose} 
				/>
				<SidebarStatusCard collapsed={effectiveCollapsed} theme={theme} />
				<SidebarFooter 
					collapsed={effectiveCollapsed} 
					theme={theme} 
					isActive={isActive} 
					onLinkClick={handleMobileClose} 
				/>
				<SidebarToggleButton 
					collapsed={collapsed} 
					setCollapsed={setCollapsed} 
					theme={theme} 
				/>
			</Box>

			{/* ── Mobile Hamburger Toggle (Visible when closed) ── */}
			{isMobile && (
				<Box
					component="button"
					onClick={() => setMobileOpen(true)}
					sx={{
						position: "fixed",
						bottom: 24,
						left: 24,
						zIndex: 1100,
						width: 48,
						height: 48,
						borderRadius: "50%",
						bgcolor: "secondary.main",
						color: "secondary.contrastText",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						boxShadow: `0 4px 12px ${alpha(theme.palette.secondary.main, 0.4)}`,
						border: "none",
						cursor: "pointer",
						transform: mobileOpen ? "scale(0)" : "scale(1)",
						transition: "transform 0.2s ease",
					}}
				>
					<Menu size={24} />
				</Box>
			)}
		</>
	);
};

export default Sidebar;
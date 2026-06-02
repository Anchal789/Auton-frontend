import { useState } from "react";
import { Link } from "react-router-dom";
import { Container, IconButton, alpha } from "@mui/material";
import { Timeline, Menu, Close } from "@mui/icons-material";
import Box from "./Box";
import Typography from "./Typography";

export const LandingNavbar = () => {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const navItems = ["Features", "Pricing", "Integrations", "Docs", "Blog"];

	return (
		<Box
			component='nav'
			sx={{
				position: "sticky",
				top: 0,
				zIndex: 50,
				borderBottom: "1px solid",
				borderColor: (theme) => alpha(theme.palette.divider, 0.4),
				bgcolor: (theme) => alpha(theme.palette.background.default, 0.8),
				backdropFilter: "blur(16px)",
			}}
		>
			<Container maxWidth='xl'>
				<Box
					sx={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						height: 64,
					}}
				>
					<Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
						<Box
							component={Link}
							to='/'
							sx={{
								display: "flex",
								alignItems: "center",
								gap: 1.5,
								textDecoration: "none",
							}}
						>
							<Box sx={{ position: "relative", display: "flex" }}>
								<Box
									sx={{
										position: "absolute",
										inset: 0,
										bgcolor: (theme) =>
											alpha(theme.palette.secondary.main, 0.25),
										borderRadius: "8px",
										filter: "blur(4px)",
										transition: "all 0.2s",
										"&:hover": { filter: "blur(6px)" },
									}}
								/>
								<Timeline
									sx={{
										color: "secondary.main",
										position: "relative",
										fontSize: 28,
									}}
								/>
							</Box>
							<Typography
								variant='h6'
								fontWeight={700}
								sx={{
									background: (theme) =>
										`linear-gradient(to right, ${theme.palette.secondary.main}, ${theme.palette.info.light})`,
									WebkitBackgroundClip: "text",
									WebkitTextFillColor: "transparent",
								}}
							>
								QAsist
							</Typography>
						</Box>

						<Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
							{navItems.map((item) => (
								<Typography
									key={item}
									component='a'
									href={`#${item.toLowerCase()}`}
									sx={{
										fontSize: "0.875rem",
										color: "text.secondary",
										textDecoration: "none",
										transition: "color 0.2s",
										"&:hover": { color: "text.primary" },
									}}
								>
									{item}
								</Typography>
							))}
						</Box>
					</Box>

					<Box
						sx={{
							display: { xs: "none", md: "flex" },
							alignItems: "center",
							gap: 1.5,
						}}
					>
						<Typography
							component={Link}
							to='/login'
							sx={{
								fontSize: "0.875rem",
								color: "text.secondary",
								textDecoration: "none",
								px: 1.5,
								py: 0.75,
								transition: "color 0.2s",
								"&:hover": { color: "text.primary" },
							}}
						>
							Sign In
						</Typography>
						<Typography
							component={Link}
							to='/dashboard'
							sx={{
								fontSize: "0.875rem",
								color: "text.secondary",
								textDecoration: "none",
								px: 2,
								py: 0.75,
								border: "1px solid",
								borderColor: (theme) => alpha(theme.palette.divider, 0.5),
								borderRadius: 2,
								transition: "all 0.2s",
								"&:hover": { color: "text.primary", borderColor: "divider" },
							}}
						>
							Live Demo
						</Typography>
						<Typography
							component={Link}
							to='/register'
							sx={{
								fontSize: "0.875rem",
								fontWeight: 500,
								textDecoration: "none",
								px: 2.5,
								py: 1,
								bgcolor: "secondary.main",
								color: "secondary.contrastText",
								borderRadius: 2,
								transition: "all 0.2s",
								"&:hover": {
									bgcolor: "secondary.light",
									boxShadow: (theme) =>
										`0 4px 14px ${alpha(theme.palette.secondary.main, 0.3)}`,
								},
							}}
						>
							Start Free →
						</Typography>
					</Box>

					<IconButton
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
						sx={{
							display: { xs: "flex", md: "none" },
							color: "text.secondary",
						}}
					>
						{mobileMenuOpen ? <Close /> : <Menu />}
					</IconButton>
				</Box>
			</Container>

			{mobileMenuOpen && (
				<Box
					sx={{
						display: { md: "none" },
						borderTop: "1px solid",
						borderColor: (theme) => alpha(theme.palette.divider, 0.4),
						bgcolor: (theme) => alpha(theme.palette.background.default, 0.95),
						backdropFilter: "blur(16px)",
						px: 2,
						py: 2,
					}}
				>
					<Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
						{navItems.map((item) => (
							<Typography
								key={item}
								component='a'
								href={`#${item.toLowerCase()}`}
								sx={{
									py: 1,
									fontSize: "0.875rem",
									color: "text.secondary",
									textDecoration: "none",
									"&:hover": { color: "text.primary" },
								}}
							>
								{item}
							</Typography>
						))}
						<Box
							sx={{ pt: 2, display: "flex", flexDirection: "column", gap: 1.5 }}
						>
							<Link to='/login' style={{ textDecoration: "none" }}>
								Sign in
							</Link>
							<Link
								to='/register'
								style={{
									textAlign: "center",
									paddingBottom: 1.25,
									paddingTop: 1.25,
									backgroundColor: "secondary.main",
									color: "secondary.contrastText",
									borderRadius: 2,
									fontSize: "0.875rem",
									fontWeight: 500,
									textDecoration: "none",
								}}
							>
								Start Free
							</Link>
						</Box>
					</Box>
				</Box>
			)}
		</Box>
	);
};

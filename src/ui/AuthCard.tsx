import { Paper, alpha } from "@mui/material";
import { Link } from "react-router-dom";
import Box from "../components/Box";
import Typography from "../components/Typography";
import { AuthCardProps } from "../types/Auth";

const AuthCard = ({ title, subtitle, children, footer }: AuthCardProps) => {
	return (
		<Box
			sx={{
				minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
				bgcolor: "background.default", px: 2, position: "relative", overflow: "hidden",
			}}
		>
			<Box sx={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
				<Box
					sx={{
						position: "absolute", top: 0, left: "25%", width: 384, height: 384,
						bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.05),
						borderRadius: "50%", filter: "blur(80px)",
					}}
				/>
				<Box
					sx={{
						position: "absolute", bottom: 0, right: "25%", width: 384, height: 384,
						bgcolor: (theme) => alpha(theme.palette.primary.light, 0.05),
						borderRadius: "50%", filter: "blur(80px)",
					}}
				/>
			</Box>

			<Box sx={{ width: "100%", maxWidth: 440, position: "relative", zIndex: 10 }}>
				<Box sx={{ textAlign: "center", mb: 4 }}>
					<Link to='/' style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20, textDecoration: "none" }}>
						<Box sx={{ position: "relative", display: "flex" }}>
							<Box sx={{ position: "absolute", inset: 0, bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.25), borderRadius: "8px", filter: "blur(10px)" }} />
						</Box>
						<Typography
							variant='h5' fontWeight={700}
							sx={{
								background: (theme) => `linear-gradient(to right, ${theme.palette.secondary.main}, ${theme.palette.primary.light})`,
								WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1,
							}}
						>
							QAsist
						</Typography>
					</Link>
					<Typography variant='h5' fontWeight={700} sx={{ color: "text.primary", mb: 0.5 }}>{title}</Typography>
					{subtitle && <Typography variant='body2' sx={{ color: "text.secondary" }}>{subtitle}</Typography>}
				</Box>

				<Paper
					elevation={0}
					sx={{
						bgcolor: (theme) => alpha(theme.palette.background.paper, 0.8),
						backdropFilter: "blur(12px)",
						border: "1px solid",
						borderColor: "divider",
						borderRadius: "16px", p: { xs: 3, sm: 4 }, width: "100%",
						transition: "border-color 0.25s ease",
						"&:hover": { borderColor: (theme) => alpha(theme.palette.secondary.main, 0.3) },
					}}
				>
					{children}
				</Paper>
				{footer && <Box sx={{ textAlign: "center", mt: 3 }}>{footer}</Box>}
			</Box>
		</Box>
	);
};

export default AuthCard;
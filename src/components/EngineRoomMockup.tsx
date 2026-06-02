import { useState } from "react";
import { alpha } from "@mui/material";
import { Grid } from "@mui/material";
import { Circle, AutoAwesome, CheckCircle } from "@mui/icons-material";
import { motion } from "framer-motion";
import Box from "./Box";
import Typography from "./Typography";

export const EngineRoomMockup = () => {
	const [activeTab, setActiveTab] = useState<"engineer" | "manager">(
		"engineer",
	);

	return (
		<Box
			component={motion.div}
			initial={{ opacity: 0, y: 40 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, delay: 0.2 }}
			sx={{
				position: "relative",
				mt: 8,
				maxWidth: "72rem",
				mx: "auto",
				width: "100%",
			}}
		>
			<Box
				sx={{
					position: "absolute",
					inset: 0,
					background: (theme) =>
						`linear-gradient(to top, ${theme.palette.background.default}, transparent, transparent)`,
					zIndex: 10,
					pointerEvents: "none",
					top: "60%",
				}}
			/>
			<Box
				sx={{
					position: "absolute",
					inset: -4,
					background: (theme) =>
						`linear-gradient(to bottom right, ${alpha(theme.palette.secondary.main, 0.2)}, ${alpha(theme.palette.info.main, 0.1)}, ${alpha(theme.palette.primary.main, 0.1)})`,
					borderRadius: 4,
					filter: "blur(24px)",
				}}
			/>
			<Box
				sx={{
					position: "relative",
					borderRadius: 4,
					overflow: "hidden",
					border: "1px solid",
					borderColor: (theme) => alpha(theme.palette.divider, 0.4),
					boxShadow: 24,
					bgcolor: "#0B0C0F",
				}}
			>
				<Box
					sx={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						px: 2,
						py: 1.5,
						borderBottom: "1px solid",
						borderColor: (theme) => alpha(theme.palette.divider, 0.3),
						bgcolor: "#0D0E12",
					}}
				>
					<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
						<Box
							sx={{
								width: 12,
								height: 12,
								borderRadius: "50%",
								bgcolor: "error.main",
								opacity: 0.8,
							}}
						/>
						<Box
							sx={{
								width: 12,
								height: 12,
								borderRadius: "50%",
								bgcolor: "warning.main",
								opacity: 0.8,
							}}
						/>
						<Box
							sx={{
								width: 12,
								height: 12,
								borderRadius: "50%",
								bgcolor: "success.main",
								opacity: 0.8,
							}}
						/>
						<Typography
							sx={{
								ml: { xs: 1, sm: 2 },
								fontSize: "0.75rem",
								color: "text.secondary",
								fontFamily: "monospace",
							}}
						>
							QAsist · Engine Room
						</Typography>
					</Box>
					<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
						<Circle sx={{ fontSize: 6, color: "success.light" }} />
						<Typography
							sx={{
								display: { xs: "none", sm: "block" },
								fontSize: "0.625rem",
								color: "text.secondary",
							}}
						>
							Connected to staging
						</Typography>
					</Box>
				</Box>

				<Box
					sx={{
						display: "flex",
						flexDirection: { xs: "column", md: "row" },
						minHeight: { xs: "auto", md: 420 },
					}}
				>
					<Box
						sx={{
							width: { xs: "100%", md: 208 },
							borderRight: { xs: "none", md: "1px solid" },
							borderBottom: { xs: "1px solid", md: "none" },
							borderColor: (theme) => alpha(theme.palette.divider, 0.3),
							bgcolor: "#0B0C0F",
							display: "flex",
							flexDirection: { xs: "row", md: "column" },
							p: 1.5,
							gap: 0.5,
							overflowX: "auto",
							"&::-webkit-scrollbar": { display: "none" },
							scrollbarWidth: "none",
						}}
					>
						{[
							{ label: "Dashboard", active: false },
							{ label: "Analytics", active: false },
							{ label: "Projects", active: false, badge: "6" },
							{ label: "AI Review Queue", active: false, badge: "36" },
							{ label: "Engine Room", active: true },
						].map((item) => (
							<Box
								key={item.label}
								sx={{
									display: "flex",
									alignItems: "center",
									gap: 1,
									px: 1.5,
									py: 1,
									borderRadius: 2,
									fontSize: "0.75rem",
									whiteSpace: "nowrap",
									bgcolor: item.active
										? (theme) => alpha(theme.palette.secondary.main, 0.1)
										: "transparent",
									color: item.active ? "secondary.main" : "text.secondary",
									border: "1px solid",
									borderColor: item.active
										? (theme) => alpha(theme.palette.secondary.main, 0.2)
										: "transparent",
								}}
							>
								<Box
									sx={{
										width: 6,
										height: 6,
										borderRadius: "50%",
										bgcolor: item.active ? "secondary.main" : "text.disabled",
									}}
								/>
								<Typography sx={{ flex: 1, fontSize: "inherit" }}>
									{item.label}
								</Typography>
								{item.badge && (
									<Box
										sx={{
											px: 0.75,
											py: 0.25,
											bgcolor: "rgba(255,255,255,0.05)",
											borderRadius: 1,
											fontSize: "0.625rem",
										}}
									>
										{item.badge}
									</Box>
								)}
							</Box>
						))}
					</Box>

					<Box
						sx={{
							flex: 1,
							display: "flex",
							flexDirection: "column",
							overflow: "hidden",
						}}
					>
						<Box
							sx={{
								display: "flex",
								flexWrap: "wrap",
								alignItems: "center",
								gap: 1.5,
								px: { xs: 1.5, sm: 2.5 },
								py: 1.5,
								borderBottom: "1px solid",
								borderColor: (theme) => alpha(theme.palette.divider, 0.3),
								bgcolor: "#0D0E12",
							}}
						>
							{(["engineer", "manager"] as const).map((tab) => (
								<Box
									key={tab}
									component='button'
									onClick={() => setActiveTab(tab)}
									sx={{
										px: 1.5,
										py: 0.75,
										borderRadius: 2,
										fontSize: "0.75rem",
										fontWeight: 500,
										textTransform: "capitalize",
										border: "1px solid",
										cursor: "pointer",
										bgcolor:
											activeTab === tab
												? (theme) => alpha(theme.palette.secondary.main, 0.1)
												: "transparent",
										color:
											activeTab === tab ? "secondary.main" : "text.secondary",
										borderColor:
											activeTab === tab
												? (theme) => alpha(theme.palette.secondary.main, 0.2)
												: "transparent",
										"&:hover": {
											color:
												activeTab === tab ? "secondary.main" : "text.primary",
										},
									}}
								>
									{tab} View
								</Box>
							))}
							<Box sx={{ flex: 1 }} />
							<Box
								sx={{
									display: "flex",
									alignItems: "center",
									gap: 0.75,
									bgcolor: (theme) => alpha(theme.palette.error.main, 0.1),
									border: "1px solid",
									borderColor: (theme) => alpha(theme.palette.error.main, 0.2),
									px: 1,
									py: 0.5,
									borderRadius: 1,
								}}
							>
								<Circle sx={{ fontSize: 6, color: "error.light" }} />
								<Typography sx={{ fontSize: "0.625rem", color: "error.light" }}>
									Production
								</Typography>
							</Box>
						</Box>

						{activeTab === "engineer" ? (
							<Box
								sx={{
									flex: 1,
									display: "flex",
									flexDirection: { xs: "column", lg: "row" },
									overflow: "hidden",
								}}
							>
								<Box
									sx={{
										flex: 1,
										p: { xs: 1.5, sm: 2 },
										display: "flex",
										flexDirection: "column",
										gap: 1.5,
										overflowY: "auto",
									}}
								>
									<Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
										<Box
											sx={{
												px: 1.5,
												py: 1,
												bgcolor: (theme) =>
													alpha(theme.palette.success.main, 0.1),
												border: "1px solid",
												borderColor: (theme) =>
													alpha(theme.palette.success.main, 0.2),
												borderRadius: 1,
												fontSize: "0.75rem",
												color: "success.light",
												fontFamily: "monospace",
											}}
										>
											POST
										</Box>
										<Box
											sx={{
												flex: 1,
												minWidth: "180px",
												px: 1.5,
												py: 1,
												bgcolor: "rgba(255,255,255,0.05)",
												border: "1px solid",
												borderColor: (theme) =>
													alpha(theme.palette.divider, 0.3),
												borderRadius: 1,
												fontSize: "0.75rem",
												color: "text.secondary",
												fontFamily: "monospace",
												whiteSpace: "nowrap",
												overflow: "hidden",
												textOverflow: "ellipsis",
											}}
										>
											https://api.acme.com/v2/orders
										</Box>
										<Box
											sx={{
												px: 2,
												py: 1,
												bgcolor: "secondary.main",
												color: "secondary.contrastText",
												borderRadius: 1,
												fontSize: "0.75rem",
												fontWeight: 600,
												textAlign: "center",
												width: { xs: "100%", sm: "auto" },
											}}
										>
											Execute
										</Box>
									</Box>
									<Box
										sx={{
											bgcolor: "rgba(255,255,255,0.05)",
											border: "1px solid",
											borderColor: (theme) => alpha(theme.palette.divider, 0.3),
											borderRadius: 2,
											p: 1.5,
											fontFamily: "monospace",
											fontSize: "0.75rem",
											display: "flex",
											flexDirection: "column",
											gap: 0.5,
											overflowX: "auto",
										}}
									>
										<Box
											sx={{ display: "flex", gap: 1.5, whiteSpace: "nowrap" }}
										>
											<Typography
												component='span'
												sx={{ color: "text.secondary", fontSize: "inherit" }}
											>
												14:33:01
											</Typography>
											<Typography
												component='span'
												sx={{ color: "success.light", fontSize: "inherit" }}
											>
												INFO
											</Typography>
											<Typography
												component='span'
												sx={{ color: "text.primary", fontSize: "inherit" }}
											>
												POST /api/orders → 201 Created (89ms)
											</Typography>
										</Box>
										<Box
											sx={{ display: "flex", gap: 1.5, whiteSpace: "nowrap" }}
										>
											<Typography
												component='span'
												sx={{ color: "text.secondary", fontSize: "inherit" }}
											>
												14:33:05
											</Typography>
											<Typography
												component='span'
												sx={{ color: "success.light", fontSize: "inherit" }}
											>
												INFO
											</Typography>
											<Typography
												component='span'
												sx={{ color: "text.primary", fontSize: "inherit" }}
											>
												GET /api/users/42 → 200 OK (31ms)
											</Typography>
										</Box>
										<Box
											sx={{ display: "flex", gap: 1.5, whiteSpace: "nowrap" }}
										>
											<Typography
												component='span'
												sx={{ color: "text.secondary", fontSize: "inherit" }}
											>
												14:33:12
											</Typography>
											<Typography
												component='span'
												sx={{ color: "error.light", fontSize: "inherit" }}
											>
												ERROR
											</Typography>
											<Typography
												component='span'
												sx={{ color: "text.primary", fontSize: "inherit" }}
											>
												POST /api/payments → 500 timeout
											</Typography>
										</Box>
									</Box>
									<Grid container spacing={1}>
										{[
											{
												label: "Tests Passing",
												value: "847",
												color: "success.light",
											},
											{
												label: "AI Generated",
												value: "1.2k",
												color: "secondary.main",
											},
											{
												label: "Avg Latency",
												value: "68ms",
												color: "info.light",
											},
										].map((m) => (
											<Grid size={{ xs: 12, sm: 4 }} key={m.label}>
												<Box
													sx={{
														bgcolor: "rgba(255,255,255,0.05)",
														border: "1px solid",
														borderColor: (theme) =>
															alpha(theme.palette.divider, 0.3),
														borderRadius: 2,
														p: 1.5,
													}}
												>
													<Typography
														sx={{
															fontSize: "1.125rem",
															fontWeight: 700,
															color: m.color,
														}}
													>
														{m.value}
													</Typography>
													<Typography
														sx={{
															fontSize: "0.625rem",
															color: "text.secondary",
															mt: 0.5,
														}}
													>
														{m.label}
													</Typography>
												</Box>
											</Grid>
										))}
									</Grid>
								</Box>
								<Box
									sx={{
										width: { xs: "100%", lg: 224 },
										borderLeft: { xs: "none", lg: "1px solid" },
										borderTop: { xs: "1px solid", lg: "none" },
										borderColor: (theme) => alpha(theme.palette.divider, 0.3),
										bgcolor: "#0D0E12",
										p: 1.5,
										display: "flex",
										flexDirection: "column",
										gap: 1,
										overflowY: "auto",
									}}
								>
									<Box
										sx={{
											display: "flex",
											alignItems: "center",
											gap: 1,
											mb: 1,
										}}
									>
										<AutoAwesome
											sx={{ fontSize: 14, color: "secondary.main" }}
										/>
										<Typography
											sx={{
												fontSize: "0.75rem",
												fontWeight: 600,
												color: "text.primary",
											}}
										>
											AI Test Cases
										</Typography>
									</Box>
									{[
										{
											title: "Valid order creation",
											priority: "High",
											approved: true,
										},
										{
											title: "Missing required fields",
											priority: "High",
											approved: false,
										},
										{
											title: "Duplicate order check",
											priority: "Med",
											approved: false,
										},
										{
											title: "Payment timeout",
											priority: "High",
											approved: false,
										},
									].map((tc, i) => (
										<Box
											key={i}
											sx={{
												p: 1,
												borderRadius: 2,
												border: "1px solid",
												borderColor: tc.approved
													? (theme) => alpha(theme.palette.success.main, 0.2)
													: (theme) => alpha(theme.palette.divider, 0.3),
												bgcolor: tc.approved
													? (theme) => alpha(theme.palette.success.main, 0.05)
													: "rgba(255,255,255,0.03)",
											}}
										>
											<Box
												sx={{
													display: "flex",
													alignItems: "center",
													justifyContent: "space-between",
													mb: 0.5,
												}}
											>
												<Typography
													sx={{
														fontSize: "0.625rem",
														color: "text.primary",
														fontWeight: 500,
														whiteSpace: "nowrap",
														overflow: "hidden",
														textOverflow: "ellipsis",
														flex: 1,
													}}
												>
													{tc.title}
												</Typography>
												{tc.approved && (
													<CheckCircle
														sx={{
															fontSize: 12,
															color: "success.light",
															ml: 1,
															flexShrink: 0,
														}}
													/>
												)}
											</Box>
											<Box
												component='span'
												sx={{
													px: 0.75,
													py: 0.25,
													borderRadius: 1,
													fontSize: "0.5625rem",
													bgcolor:
														tc.priority === "High"
															? (theme) => alpha(theme.palette.error.main, 0.2)
															: (theme) =>
																	alpha(theme.palette.warning.main, 0.2),
													color:
														tc.priority === "High"
															? "error.light"
															: "warning.light",
												}}
											>
												{tc.priority}
											</Box>
										</Box>
									))}
								</Box>
							</Box>
						) : (
							<Box
								sx={{
									flex: 1,
									p: { xs: 1.5, sm: 2 },
									display: "flex",
									flexDirection: "column",
									gap: 1.5,
									overflowY: "auto",
								}}
							>
								<Grid container spacing={1}>
									{[
										{
											label: "Hours Saved",
											value: "103h",
											color: "secondary.main",
											trend: "+12%",
										},
										{
											label: "Pass Rate",
											value: "94.2%",
											color: "success.light",
											trend: "+2.1%",
										},
										{
											label: "Active Projects",
											value: "12",
											color: "info.light",
											trend: "+3",
										},
										{
											label: "AI Tests",
											value: "1,247",
											color: "primary.light",
											trend: "+842",
										},
									].map((m) => (
										<Grid size={{ xs: 6, sm: 3 }} key={m.label}>
											<Box
												sx={{
													bgcolor: "rgba(255,255,255,0.05)",
													border: "1px solid",
													borderColor: (theme) =>
														alpha(theme.palette.divider, 0.3),
													borderRadius: 2,
													p: 1.5,
												}}
											>
												<Typography
													sx={{
														fontSize: { xs: "1rem", sm: "1.25rem" },
														fontWeight: 700,
														color: m.color,
													}}
												>
													{m.value}
												</Typography>
												<Typography
													sx={{
														fontSize: "0.625rem",
														color: "text.secondary",
														mt: 0.5,
													}}
												>
													{m.label}
												</Typography>
												<Typography
													sx={{
														fontSize: "0.625rem",
														color: "success.light",
														mt: 1,
													}}
												>
													{m.trend}
												</Typography>
											</Box>
										</Grid>
									))}
								</Grid>
								<Box
									sx={{
										bgcolor: "rgba(255,255,255,0.05)",
										border: "1px solid",
										borderColor: (theme) => alpha(theme.palette.divider, 0.3),
										borderRadius: 2,
										p: 1.5,
									}}
								>
									<Typography
										sx={{ fontSize: "0.75rem", color: "text.secondary", mb: 1 }}
									>
										ROI: Engineering Hours Saved by AI Testing
									</Typography>
									<Box
										sx={{
											display: "flex",
											alignItems: "flex-end",
											gap: { xs: 0.25, sm: 0.5 },
											height: { xs: 60, sm: 80 },
										}}
									>
										{[35, 48, 62, 71, 89, 103].map((v, i) => (
											<Box
												key={i}
												sx={{
													flex: 1,
													background: (theme) =>
														`linear-gradient(to top, ${alpha(theme.palette.secondary.main, 0.6)}, ${alpha(theme.palette.secondary.main, 0.2)})`,
													borderRadius: 0.5,
													height: `${(v / 103) * 100}%`,
												}}
											/>
										))}
									</Box>
									<Box
										sx={{
											display: "flex",
											justifyContent: "space-between",
											mt: 0.5,
										}}
									>
										{["Dec", "Jan", "Feb", "Mar", "Apr", "May"].map((m) => (
											<Typography
												key={m}
												sx={{ fontSize: "0.5625rem", color: "text.secondary" }}
											>
												{m}
											</Typography>
										))}
									</Box>
								</Box>
							</Box>
						)}
					</Box>
				</Box>
			</Box>
		</Box>
	);
};

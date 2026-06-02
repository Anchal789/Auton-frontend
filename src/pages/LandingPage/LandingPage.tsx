import { useState } from "react";
import { Link } from "react-router-dom";
import { Container, alpha, Grid } from "@mui/material";
import {
	Timeline,
	ArrowForward,
	CheckCircle,
	Terminal,
	AutoAwesome,
	BarChart,
	Shield,
	Bolt,
	People,
	CallSplit,
	Code,
	RocketLaunch,
	ChevronRight,
	Star,
	PlayArrow,
	Circle,
	Check,
	Business,
	Public,
	Lock,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { useCounter } from "../../hooks/useCounter";
import { LandingNavbar } from "../../components/LandingNavbar";
import Typography from "@/components/Typography";
import Box from "@/components/Box";
import { EngineRoomMockup } from "../../components/EngineRoomMockup";

const features = [
	{
		icon: AutoAwesome,
		title: "AI Test Generation",
		description:
			"Feed it an OpenAPI spec or paste an API response. Get 20+ production-ready test cases in seconds — edge cases, boundary tests, negative paths included.",
		tag: "Core Feature",
	},
	{
		icon: Terminal,
		title: "Real-Time Monitoring",
		description:
			"Live WebSocket connection to your deployments. Auto-discover endpoints, stream logs, and get instant Slack/PagerDuty alerts on failure.",
		tag: "Always On",
	},
	{
		icon: CallSplit,
		title: "CI/CD Integration",
		description:
			"One-line integration with GitHub Actions, CircleCI, Jenkins, and Bitbucket. Test gates block bad merges automatically.",
		tag: "DevOps Native",
	},
	{
		icon: BarChart,
		title: "Manager Dashboards",
		description:
			"ROI calculators, engineering hours saved, bug escape rates, coverage trends. Give leadership the data they need to justify QA investment.",
		tag: "ROI Visibility",
	},
	{
		icon: Shield,
		title: "Enterprise Security",
		description:
			"SSO via SAML/OIDC, JWT token validation, RBAC, audit trails, SOC 2 compliance mode. Deploy on-prem or in your VPC.",
		tag: "Enterprise",
	},
	{
		icon: People,
		title: "Team Collaboration",
		description:
			"Review queues, inline comments, @mentions, approval workflows. Turn AI-generated test cases into team-owned test suites.",
		tag: "Collaboration",
	},
];

const testimonials = [
	{
		quote:
			"QAsist cut our QA sprint from 2 weeks to 3 days. The AI catches edge cases our engineers miss after 8 hours of staring at code.",
		author: "Sarah Chen",
		role: "VP Engineering",
		company: "Fintech Unicorn (Series C)",
		avatar: "SC",
		rating: 5,
	},
	{
		quote:
			"We went from 40% API test coverage to 94% in one sprint. The ROI dashboard alone was enough to get budget approved for the whole engineering org.",
		author: "Marcus Rodriguez",
		role: "QA Lead",
		company: "E-commerce Scale-up",
		avatar: "MR",
		rating: 5,
	},
	{
		quote:
			"Finally, a QA tool built by engineers for engineers. Not by people who've never seen a terminal. The Engine Room is Postman + Datadog in one pane.",
		author: "Priya Agarwal",
		role: "Staff Engineer",
		company: "SaaS Platform (ARR $12M)",
		avatar: "PA",
		rating: 5,
	},
];

const pricingTiers = [
	{
		name: "Starter",
		price: "Free",
		sub: "forever",
		description:
			"For individual developers and solo QA engineers exploring AI-powered testing.",
		features: [
			"2 Projects",
			"200 AI test generations / month",
			"Basic deployment monitoring",
			"API runner (50 requests/day)",
			"Community support",
			"7-day log history",
		],
		cta: "Get Started Free",
		href: "/register",
		highlight: false,
		badge: null,
	},
	{
		name: "Pro",
		price: "$79",
		sub: "per seat / month",
		description:
			"For engineering teams that need unlimited testing power and full CI/CD integration.",
		features: [
			"Unlimited projects",
			"Unlimited AI test generations",
			"Advanced deployment monitoring",
			"Unlimited API runner",
			"GitHub / Jira / Slack integrations",
			"90-day log history",
			"Priority support (4hr SLA)",
			"Team review workflows",
			"Analytics & ROI dashboard",
		],
		cta: "Start 14-Day Free Trial",
		href: "/register",
		highlight: true,
		badge: "Most Popular",
	},
	{
		name: "Enterprise",
		price: "Custom",
		sub: "contact us",
		description:
			"For large engineering organizations with complex compliance and security requirements.",
		features: [
			"Everything in Pro",
			"SSO (SAML / OIDC)",
			"RBAC + audit logs",
			"On-prem or VPC deployment",
			"SOC 2 compliance mode",
			"Dedicated Customer Success Manager",
			"99.9% SLA",
			"Custom integrations",
			"Volume discounts",
		],
		cta: "Talk to Sales",
		href: "/register",
		highlight: false,
		badge: null,
	},
];

const integrations = [
	"GitHub",
	"GitLab",
	"Bitbucket",
	"Jira",
	"Linear",
	"Slack",
	"PagerDuty",
	"CircleCI",
	"Jenkins",
	"Datadog",
];

const StatsBar = () => {
	const tests = useCounter(15847);
	const teams = useCounter(534);
	const saved = useCounter(2100000);
	const bugs = useCounter(99847);

	return (
		<Box
			sx={{
				borderTop: "1px solid",
				borderBottom: "1px solid",
				borderColor: (theme) => alpha(theme.palette.divider, 0.3),
				bgcolor: (theme) => alpha(theme.palette.background.paper, 0.2),
				backdropFilter: "blur(4px)",
				py: 8,
			}}
		>
			<Container maxWidth='xl'>
				<Grid container spacing={4} sx={{ textAlign: "center" }}>
					{[
						{
							value: tests.toLocaleString(),
							label: "AI Tests Generated",
							suffix: "+",
						},
						{
							value: teams.toLocaleString(),
							label: "Engineering Teams",
							suffix: "+",
						},
						{
							value: `$${(saved / 1000000).toFixed(1)}M`,
							label: "Engineering Hours Saved",
							suffix: "",
						},
						{
							value: bugs.toLocaleString(),
							label: "Bugs Caught in Staging",
							suffix: "+",
						},
					].map((stat, i) => (
						<Grid size={{ xs: 6, md: 3 }} key={i}>
							<Typography
								variant='h4'
								fontWeight={700}
								color='text.primary'
								sx={{ fontVariantNumeric: "tabular-nums" }}
							>
								{stat.value}
								{stat.suffix}
							</Typography>
							<Typography variant='body2' color='text.secondary' sx={{ mt: 1 }}>
								{stat.label}
							</Typography>
						</Grid>
					))}
				</Grid>
			</Container>
		</Box>
	);
};

export const Landing = () => {
	const [activeTab, setActiveTab] = useState<"manager" | "engineer">(
		"engineer",
	);

	return (
		<Box
			sx={{
				minHeight: "100vh",
				bgcolor: "background.default",
				position: "relative",
			}}
		>
			<Box
				sx={{
					position: "fixed",
					inset: 0,
					pointerEvents: "none",
					overflow: "hidden",
					zIndex: 0,
				}}
			>
				<Box
					sx={{
						position: "absolute",
						inset: 0,
						opacity: 0.03,
						backgroundImage: (theme) =>
							`linear-gradient(${theme.palette.secondary.main} 1px, transparent 1px), linear-gradient(90deg, ${theme.palette.secondary.main} 1px, transparent 1px)`,
						backgroundSize: "48px 48px",
					}}
				/>
				<Box
					sx={{
						position: "absolute",
						top: 0,
						left: "33%",
						width: 600,
						height: 600,
						bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.08),
						borderRadius: "50%",
						filter: "blur(120px)",
					}}
				/>
				<Box
					sx={{
						position: "absolute",
						top: "33%",
						right: 0,
						width: 400,
						height: 400,
						bgcolor: (theme) => alpha(theme.palette.info.main, 0.06),
						borderRadius: "50%",
						filter: "blur(100px)",
					}}
				/>
				<Box
					sx={{
						position: "absolute",
						bottom: 0,
						left: 0,
						width: 400,
						height: 400,
						bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
						borderRadius: "50%",
						filter: "blur(100px)",
					}}
				/>
			</Box>

			<LandingNavbar />

			<Box component='main' sx={{ position: "relative", zIndex: 10 }}>
				<Box component='section' sx={{ pt: 10, pb: 8, overflow: "hidden" }}>
					<Container maxWidth='xl'>
						<Box
							component={motion.div}
							initial={{ opacity: 0, y: 24 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.7 }}
							sx={{ textAlign: "center" }}
						>
							<Box
								sx={{
									display: "inline-flex",
									alignItems: "center",
									gap: 1,
									px: 2,
									py: 0.75,
									bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.1),
									border: "1px solid",
									borderColor: (theme) =>
										alpha(theme.palette.secondary.main, 0.25),
									borderRadius: 50,
									mb: 4,
								}}
							>
								<AutoAwesome sx={{ fontSize: 14, color: "secondary.main" }} />
								<Typography
									sx={{
										fontSize: "0.75rem",
										fontWeight: 600,
										color: "secondary.main",
									}}
								>
									AI-Native QA Platform · Now in Public Beta
								</Typography>
								<ChevronRight sx={{ fontSize: 14, color: "secondary.main" }} />
							</Box>

							<Typography
								variant='h2'
								fontWeight={700}
								color='text.primary'
								sx={{
									mb: 3,
									lineHeight: 1.08,
									letterSpacing: "-0.02em",
									fontSize: { xs: "3rem", md: "4.5rem" },
								}}
							>
								Ship software with{" "}
								<br sx={{ display: { xs: "none", md: "block" } }} />
								<Box
									component='span'
									sx={{
										background: (theme) =>
											`linear-gradient(to right, ${theme.palette.secondary.main}, ${theme.palette.success.light}, ${theme.palette.info.light})`,
										WebkitBackgroundClip: "text",
										WebkitTextFillColor: "transparent",
									}}
								>
									total confidence
								</Box>
							</Typography>

							<Typography
								sx={{
									fontSize: "1.25rem",
									color: "text.secondary",
									maxWidth: "42rem",
									mx: "auto",
									mb: 5,
									lineHeight: 1.6,
								}}
							>
								QAsist uses AI to generate test cases from your APIs, monitor
								your deployments in real-time, and give every stakeholder —
								engineers and managers alike — exactly the signal they need.
							</Typography>

							<Box
								sx={{
									display: "flex",
									flexDirection: { xs: "column", sm: "row" },
									gap: 1.5,
									justifyContent: "center",
									mb: 3,
								}}
							>
								<Box
									component={Link}
									to='/register'
									sx={{
										display: "inline-flex",
										alignItems: "center",
										justifyContent: "center",
										gap: 1,
										px: 4,
										py: 1.75,
										background: (theme) =>
											`linear-gradient(to right, ${theme.palette.secondary.main}, ${alpha(theme.palette.secondary.main, 0.8)})`,
										color: "secondary.contrastText",
										borderRadius: 3,
										fontWeight: 600,
										textDecoration: "none",
										transition: "all 0.2s",
										"&:hover": {
											boxShadow: (theme) =>
												`0 10px 30px ${alpha(theme.palette.secondary.main, 0.3)}`,
											"& svg": { transform: "translateX(4px)" },
										},
									}}
								>
									Start Free — No Credit Card
									<ArrowForward
										sx={{ fontSize: 18, transition: "transform 0.2s" }}
									/>
								</Box>
								<Box
									component={Link}
									to='/dashboard'
									sx={{
										display: "inline-flex",
										alignItems: "center",
										justifyContent: "center",
										gap: 1,
										px: 4,
										py: 1.75,
										bgcolor: "rgba(255,255,255,0.05)",
										border: "1px solid",
										borderColor: (theme) => alpha(theme.palette.divider, 0.5),
										color: "text.primary",
										borderRadius: 3,
										fontWeight: 500,
										textDecoration: "none",
										transition: "all 0.2s",
										"&:hover": {
											bgcolor: "rgba(255,255,255,0.1)",
											borderColor: "divider",
										},
									}}
								>
									<PlayArrow sx={{ fontSize: 18, color: "secondary.main" }} />
									Explore Live Demo
								</Box>
							</Box>

							<Typography
								sx={{
									fontSize: "0.75rem",
									color: (theme) => alpha(theme.palette.text.secondary, 0.6),
								}}
							>
								Free forever for individuals · No setup required · Works with
								any REST API
							</Typography>
						</Box>

						<EngineRoomMockup />
					</Container>
				</Box>

				<StatsBar />

				<Box
					component='section'
					id='integrations'
					sx={{ py: 6, overflow: "hidden" }}
				>
					<Container maxWidth='xl'>
						<Typography
							sx={{
								textAlign: "center",
								fontSize: "0.75rem",
								fontWeight: 600,
								color: (theme) => alpha(theme.palette.text.secondary, 0.6),
								textTransform: "uppercase",
								letterSpacing: "0.1em",
								mb: 3,
							}}
						>
							Integrates with your entire stack
						</Typography>
						<Box
							sx={{
								display: "flex",
								flexWrap: "wrap",
								justifyContent: "center",
								gap: 1.5,
							}}
						>
							{integrations.map((name) => (
								<Box
									key={name}
									sx={{
										px: 2,
										py: 1,
										bgcolor: (theme) =>
											alpha(theme.palette.background.paper, 0.5),
										border: "1px solid",
										borderColor: (theme) => alpha(theme.palette.divider, 0.4),
										borderRadius: 2,
										fontSize: "0.875rem",
										color: "text.secondary",
										transition: "all 0.2s",
										"&:hover": {
											color: "text.primary",
											borderColor: "divider",
										},
									}}
								>
									{name}
								</Box>
							))}
						</Box>
					</Container>
				</Box>

				<Box component='section' id='features' sx={{ py: 12 }}>
					<Container maxWidth='xl'>
						<Box sx={{ textAlign: "center", mb: 8 }}>
							<Box
								component={motion.div}
								initial={{ opacity: 0, y: 16 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
							>
								<Typography
									sx={{
										fontSize: "0.75rem",
										fontWeight: 600,
										color: "secondary.main",
										textTransform: "uppercase",
										letterSpacing: "0.1em",
										mb: 1.5,
									}}
								>
									Platform Capabilities
								</Typography>
								<Typography
									variant='h3'
									fontWeight={700}
									color='text.primary'
									sx={{ mb: 2, letterSpacing: "-0.02em" }}
								>
									Everything your QA team needs
								</Typography>
								<Typography
									sx={{
										fontSize: "1.125rem",
										color: "text.secondary",
										maxWidth: "42rem",
										mx: "auto",
									}}
								>
									One platform. From AI test generation to production
									monitoring. No duct tape, no 12 different tools.
								</Typography>
							</Box>
						</Box>

						<Grid container spacing={2.5}>
							{features.map((feature, i) => (
								<Grid size={{ xs: 12 , md: 6, lg: 4}} key={i}>
									<Box
										component={motion.div}
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ delay: i * 0.08 }}
										sx={{ position: "relative", height: "100%", group: true }}
									>
										<Box
											sx={{
												height: "100%",
												p: 3,
												bgcolor: (theme) =>
													alpha(theme.palette.background.paper, 0.6),
												border: "1px solid",
												borderColor: (theme) =>
													alpha(theme.palette.divider, 0.5),
												borderRadius: 4,
												transition: "all 0.2s",
												"&:hover": { borderColor: "divider" },
											}}
										>
											<Box
												sx={{
													display: "flex",
													alignItems: "flex-start",
													justifyContent: "space-between",
													mb: 2,
												}}
											>
												<Box
													sx={{
														width: 48,
														height: 48,
														bgcolor: "rgba(255,255,255,0.05)",
														borderRadius: 3,
														display: "flex",
														alignItems: "center",
														justifyContent: "center",
													}}
												>
													<feature.icon
														sx={{ fontSize: 24, color: "secondary.main" }}
													/>
												</Box>
												<Typography
													sx={{
														fontSize: "0.625rem",
														fontWeight: 600,
														color: (theme) =>
															alpha(theme.palette.text.secondary, 0.6),
														textTransform: "uppercase",
														letterSpacing: "0.1em",
														bgcolor: "rgba(255,255,255,0.05)",
														px: 1,
														py: 0.5,
														borderRadius: 50,
														border: "1px solid",
														borderColor: (theme) =>
															alpha(theme.palette.divider, 0.3),
													}}
												>
													{feature.tag}
												</Typography>
											</Box>
											<Typography
												variant='h6'
												fontWeight={600}
												color='text.primary'
												sx={{ mb: 1 }}
											>
												{feature.title}
											</Typography>
											<Typography
												sx={{
													fontSize: "0.875rem",
													color: "text.secondary",
													lineHeight: 1.6,
												}}
											>
												{feature.description}
											</Typography>
										</Box>
									</Box>
								</Grid>
							))}
						</Grid>
					</Container>
				</Box>

				<Box
					component='section'
					sx={{
						py: 12,
						background: (theme) =>
							`linear-gradient(to bottom, ${alpha(theme.palette.background.paper, 0.1)}, transparent)`,
					}}
				>
					<Container maxWidth='xl'>
						<Box sx={{ textAlign: "center", mb: 8 }}>
							<Typography
								sx={{
									fontSize: "0.75rem",
									fontWeight: 600,
									color: "secondary.main",
									textTransform: "uppercase",
									letterSpacing: "0.1em",
									mb: 1.5,
								}}
							>
								How It Works
							</Typography>
							<Typography
								variant='h3'
								fontWeight={700}
								color='text.primary'
								sx={{ mb: 2, letterSpacing: "-0.02em" }}
							>
								From spec to test in 60 seconds
							</Typography>
						</Box>
						<Grid container spacing={4} sx={{ position: "relative" }}>
							<Box
								sx={{
									display: { xs: "none", md: "block" },
									position: "absolute",
									top: 32,
									left: "33%",
									right: "33%",
									height: "1px",
									background: (theme) =>
										`linear-gradient(to right, ${alpha(theme.palette.secondary.main, 0.3)}, ${theme.palette.divider}, ${alpha(theme.palette.secondary.main, 0.3)})`,
								}}
							/>
							{[
								{
									step: "01",
									icon: Code,
									title: "Connect Your API",
									desc: "Paste an OpenAPI spec, import a Postman collection, or point QAsist at your running service. Auto-discovery handles the rest.",
								},
								{
									step: "02",
									icon: AutoAwesome,
									title: "AI Generates Tests",
									desc: "Our AI analyzes your API schema, generates comprehensive test suites covering happy paths, edge cases, auth flows, and error states.",
								},
								{
									step: "03",
									icon: RocketLaunch,
									title: "Review, Approve, Ship",
									desc: "Engineers review AI drafts in the queue, approve or tweak them, and tests run automatically on every deployment via CI/CD.",
								},
							].map((step, i) => (
								<Grid size={{xs: 12, md: 4}} key={i}>
									<Box
										component={motion.div}
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ delay: i * 0.1 }}
										sx={{ position: "relative", textAlign: "center" }}
									>
										<Box
											sx={{
												width: 64,
												height: 64,
												background: (theme) =>
													`linear-gradient(to bottom right, ${theme.palette.secondary.main}, ${alpha(theme.palette.secondary.main, 0.6)})`,
												borderRadius: 4,
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
												mx: "auto",
												mb: 2,
												boxShadow: (theme) =>
													`0 10px 25px ${alpha(theme.palette.secondary.main, 0.2)}`,
											}}
										>
											<step.icon
												sx={{ fontSize: 32, color: "secondary.contrastText" }}
											/>
										</Box>
										<Typography
											sx={{
												fontSize: "0.75rem",
												fontWeight: 700,
												color: (theme) =>
													alpha(theme.palette.secondary.main, 0.6),
												mb: 1,
											}}
										>
											{step.step}
										</Typography>
										<Typography
											variant='h6'
											fontWeight={600}
											color='text.primary'
											sx={{ mb: 1 }}
										>
											{step.title}
										</Typography>
										<Typography
											sx={{
												fontSize: "0.875rem",
												color: "text.secondary",
												lineHeight: 1.6,
											}}
										>
											{step.desc}
										</Typography>
									</Box>
								</Grid>
							))}
						</Grid>
					</Container>
				</Box>

				<Box component='section' id='pricing' sx={{ py: 12 }}>
					<Container maxWidth='xl'>
						<Box sx={{ textAlign: "center", mb: 8 }}>
							<Typography
								sx={{
									fontSize: "0.75rem",
									fontWeight: 600,
									color: "secondary.main",
									textTransform: "uppercase",
									letterSpacing: "0.1em",
									mb: 1.5,
								}}
							>
								Pricing
							</Typography>
							<Typography
								variant='h3'
								fontWeight={700}
								color='text.primary'
								sx={{ mb: 2, letterSpacing: "-0.02em" }}
							>
								Start free. Scale without limits.
							</Typography>
							<Typography
								sx={{
									fontSize: "1.125rem",
									color: "text.secondary",
									maxWidth: "36rem",
									mx: "auto",
								}}
							>
								Every plan includes a 14-day free trial of Pro. No credit card
								required.
							</Typography>
						</Box>

						<Grid container spacing={3} sx={{ maxWidth: "64rem", mx: "auto" }}>
							{pricingTiers.map((tier, i) => (
								<Grid size={{xs: 12, md: 4}} key={i}>
									<Box
										component={motion.div}
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ delay: i * 0.1 }}
										sx={{
											position: "relative",
											display: "flex",
											flexDirection: "column",
											borderRadius: 4,
											border: "1px solid",
											p: 3.5,
											height: "100%",
											...(tier.highlight
												? {
														borderColor: (theme) =>
															alpha(theme.palette.secondary.main, 0.5),
														background: (theme) =>
															`linear-gradient(to bottom, ${alpha(theme.palette.secondary.main, 0.1)}, ${alpha(theme.palette.background.paper, 0.8)})`,
														boxShadow: (theme) =>
															`0 24px 48px ${alpha(theme.palette.secondary.main, 0.1)}`,
													}
												: {
														borderColor: (theme) =>
															alpha(theme.palette.divider, 0.5),
														bgcolor: (theme) =>
															alpha(theme.palette.background.paper, 0.5),
													}),
										}}
									>
										{tier.badge && (
											<Box
												sx={{
													position: "absolute",
													top: -12,
													left: "50%",
													transform: "translateX(-50%)",
												}}
											>
												<Typography
													sx={{
														px: 1.5,
														py: 0.5,
														bgcolor: "secondary.main",
														color: "secondary.contrastText",
														fontSize: "0.75rem",
														fontWeight: 700,
														borderRadius: 50,
													}}
												>
													{tier.badge}
												</Typography>
											</Box>
										)}
										<Box sx={{ mb: 3 }}>
											<Typography
												variant='h6'
												fontWeight={700}
												color='text.primary'
												sx={{ mb: 0.5 }}
											>
												{tier.name}
											</Typography>
											<Box
												sx={{
													display: "flex",
													alignItems: "baseline",
													gap: 0.5,
													mb: 1,
												}}
											>
												<Typography
													variant='h3'
													fontWeight={700}
													color='text.primary'
												>
													{tier.price}
												</Typography>
												{tier.sub !== "contact us" && (
													<Typography
														sx={{
															fontSize: "0.875rem",
															color: "text.secondary",
														}}
													>
														/{tier.sub}
													</Typography>
												)}
											</Box>
											<Typography
												sx={{
													fontSize: "0.875rem",
													color: "text.secondary",
													lineHeight: 1.6,
												}}
											>
												{tier.description}
											</Typography>
										</Box>
										<Box
											component='ul'
											sx={{
												listStyle: "none",
												p: 0,
												m: 0,
												flex: 1,
												display: "flex",
												flexDirection: "column",
												gap: 1.25,
												mb: 4,
											}}
										>
											{tier.features.map((f, fi) => (
												<Box
													component='li'
													key={fi}
													sx={{
														display: "flex",
														alignItems: "flex-start",
														gap: 1.25,
													}}
												>
													<Check
														sx={{
															fontSize: 16,
															color: "secondary.main",
															mt: 0.25,
															flexShrink: 0,
														}}
													/>
													<Typography
														sx={{
															fontSize: "0.875rem",
															color: "text.secondary",
														}}
													>
														{f}
													</Typography>
												</Box>
											))}
										</Box>
										<Box
											component={Link}
											to={tier.href}
											sx={{
												width: "100%",
												py: 1.5,
												textAlign: "center",
												borderRadius: 3,
												fontWeight: 600,
												fontSize: "0.875rem",
												transition: "all 0.2s",
												textDecoration: "none",
												...(tier.highlight
													? {
															background: (theme) =>
																`linear-gradient(to right, ${theme.palette.secondary.main}, ${alpha(theme.palette.secondary.main, 0.8)})`,
															color: "secondary.contrastText",
															"&:hover": {
																boxShadow: (theme) =>
																	`0 10px 25px ${alpha(theme.palette.secondary.main, 0.25)}`,
															},
														}
													: {
															bgcolor: "rgba(255,255,255,0.05)",
															border: "1px solid",
															borderColor: (theme) =>
																alpha(theme.palette.divider, 0.5),
															color: "text.primary",
															"&:hover": {
																bgcolor: "rgba(255,255,255,0.1)",
																borderColor: "divider",
															},
														}),
											}}
										>
											{tier.cta}
										</Box>
									</Box>
								</Grid>
							))}
						</Grid>
						<Typography
							sx={{
								textAlign: "center",
								fontSize: "0.75rem",
								color: (theme) => alpha(theme.palette.text.secondary, 0.6),
								mt: 4,
							}}
						>
							All plans include unlimited API requests during trial · Cancel
							anytime · Volume discounts available
						</Typography>
					</Container>
				</Box>

				<Box
					component='section'
					sx={{
						py: 12,
						background: (theme) =>
							`linear-gradient(to bottom, transparent, ${alpha(theme.palette.background.paper, 0.2)})`,
					}}
				>
					<Container maxWidth='xl'>
						<Box sx={{ textAlign: "center", mb: 8 }}>
							<Typography
								sx={{
									fontSize: "0.75rem",
									fontWeight: 600,
									color: "secondary.main",
									textTransform: "uppercase",
									letterSpacing: "0.1em",
									mb: 1.5,
								}}
							>
								Customer Stories
							</Typography>
							<Typography
								variant='h3'
								fontWeight={700}
								color='text.primary'
								sx={{ mb: 2, letterSpacing: "-0.02em" }}
							>
								Trusted by engineering teams who ship
							</Typography>
						</Box>

						<Grid container spacing={3}>
							{testimonials.map((t, i) => (
								<Grid size={{ xs: 12, md: 4 }} key={i}>
									<Box
										component={motion.div}
										initial={{ opacity: 0, y: 20 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ delay: i * 0.1 }}
										sx={{ position: "relative", height: "100%" }}
									>
										<Box
											sx={{
												position: "relative",
												p: 3,
												bgcolor: (theme) =>
													alpha(theme.palette.background.paper, 0.6),
												border: "1px solid",
												borderColor: (theme) =>
													alpha(theme.palette.divider, 0.5),
												borderRadius: 4,
												transition: "all 0.2s",
												display: "flex",
												flexDirection: "column",
												height: "100%",
												"&:hover": { borderColor: "divider" },
											}}
										>
											<Box sx={{ display: "flex", mb: 1.5 }}>
												{Array.from({ length: t.rating }).map((_, si) => (
													<Star
														key={si}
														sx={{ fontSize: 14, color: "warning.main" }}
													/>
												))}
											</Box>
											<Typography
												sx={{
													fontSize: "0.875rem",
													color: "text.secondary",
													lineHeight: 1.6,
													flex: 1,
													mb: 2.5,
													fontStyle: "italic",
												}}
											>
												"{t.quote}"
											</Typography>
											<Box
												sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
											>
												<Box
													sx={{
														width: 36,
														height: 36,
														borderRadius: "50%",
														bgcolor: "secondary.main",
														display: "flex",
														alignItems: "center",
														justifyContent: "center",
														flexShrink: 0,
													}}
												>
													<Typography
														sx={{
															fontSize: "0.75rem",
															fontWeight: 700,
															color: "secondary.contrastText",
														}}
													>
														{t.avatar}
													</Typography>
												</Box>
												<Box>
													<Typography
														sx={{
															fontSize: "0.875rem",
															fontWeight: 600,
															color: "text.primary",
														}}
													>
														{t.author}
													</Typography>
													<Typography
														sx={{
															fontSize: "0.75rem",
															color: "text.secondary",
														}}
													>
														{t.role}
													</Typography>
													<Typography
														sx={{
															fontSize: "0.75rem",
															color: (theme) =>
																alpha(theme.palette.text.secondary, 0.6),
														}}
													>
														{t.company}
													</Typography>
												</Box>
											</Box>
										</Box>
									</Box>
								</Grid>
							))}
						</Grid>
					</Container>
				</Box>

				<Box component='section' sx={{ py: 12 }}>
					<Container maxWidth='md'>
						<Box
							sx={{
								position: "relative",
								overflow: "hidden",
								borderRadius: 6,
								border: "1px solid",
								borderColor: (theme) => alpha(theme.palette.divider, 0.5),
								background: (theme) =>
									`linear-gradient(to bottom right, ${theme.palette.background.paper}, #0D0E12)`,
								p: 6,
								textAlign: "center",
							}}
						>
							<Box
								sx={{
									position: "absolute",
									top: 0,
									left: "50%",
									transform: "translateX(-50%)",
									width: 400,
									height: 200,
									bgcolor: (theme) => alpha(theme.palette.secondary.main, 0.1),
									borderRadius: "50%",
									filter: "blur(48px)",
									pointerEvents: "none",
								}}
							/>
							<Box sx={{ position: "relative" }}>
								<Box
									sx={{
										display: "flex",
										justifyContent: "center",
										gap: 2,
										mb: 3,
									}}
								>
									{[Public, Lock, Business, Bolt].map((Icon, i) => (
										<Box
											key={i}
											sx={{
												width: 40,
												height: 40,
												bgcolor: "rgba(255,255,255,0.05)",
												border: "1px solid",
												borderColor: (theme) =>
													alpha(theme.palette.divider, 0.5),
												borderRadius: 3,
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
											}}
										>
											<Icon sx={{ fontSize: 20, color: "text.secondary" }} />
										</Box>
									))}
								</Box>
								<Typography
									variant='h3'
									fontWeight={700}
									color='text.primary'
									sx={{ mb: 2, letterSpacing: "-0.02em" }}
								>
									Ready to transform your QA practice?
								</Typography>
								<Typography
									sx={{
										fontSize: "1.125rem",
										color: "text.secondary",
										mb: 4,
										maxWidth: "36rem",
										mx: "auto",
									}}
								>
									Join 534+ teams that have reduced QA costs by an average of
									68% in their first 90 days.
								</Typography>
								<Box
									sx={{
										display: "flex",
										flexDirection: { xs: "column", sm: "row" },
										gap: 1.5,
										justifyContent: "center",
									}}
								>
									<Box
										component={Link}
										to='/register'
										sx={{
											display: "inline-flex",
											alignItems: "center",
											justifyContent: "center",
											gap: 1,
											px: 4,
											py: 1.75,
											background: (theme) =>
												`linear-gradient(to right, ${theme.palette.secondary.main}, ${alpha(theme.palette.secondary.main, 0.8)})`,
											color: "secondary.contrastText",
											borderRadius: 3,
											fontWeight: 600,
											textDecoration: "none",
											transition: "all 0.2s",
											"&:hover": {
												boxShadow: (theme) =>
													`0 10px 30px ${alpha(theme.palette.secondary.main, 0.3)}`,
												"& svg": { transform: "translateX(4px)" },
											},
										}}
									>
										Start Free Trial
										<ArrowForward
											sx={{ fontSize: 16, transition: "transform 0.2s" }}
										/>
									</Box>
									<Box
										component={Link}
										to='/dashboard'
										sx={{
											display: "inline-flex",
											alignItems: "center",
											justifyContent: "center",
											gap: 1,
											px: 4,
											py: 1.75,
											bgcolor: "rgba(255,255,255,0.05)",
											border: "1px solid",
											borderColor: (theme) => alpha(theme.palette.divider, 0.5),
											color: "text.primary",
											borderRadius: 3,
											fontWeight: 500,
											textDecoration: "none",
											transition: "all 0.2s",
											"&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
										}}
									>
										Schedule a Demo
									</Box>
								</Box>
								<Typography
									sx={{
										fontSize: "0.75rem",
										color: (theme) => alpha(theme.palette.text.secondary, 0.5),
										mt: 2,
									}}
								>
									Enterprise inquiries: enterprise@qasist.io · SOC 2 Type II
									available on request
								</Typography>
							</Box>
						</Box>
					</Container>
				</Box>
			</Box>

			<Box
				component='footer'
				sx={{
					borderTop: "1px solid",
					borderColor: (theme) => alpha(theme.palette.divider, 0.4),
					bgcolor: "#0B0C0F",
					py: 6,
				}}
			>
				<Container maxWidth='xl'>
					<Grid container spacing={4} sx={{ mb: 5 }}>
						<Grid size={{ xs: 12, md: 4 }}>
							<Box
								component={Link}
								to='/'
								sx={{
									display: "flex",
									alignItems: "center",
									gap: 1.5,
									mb: 1.5,
									textDecoration: "none",
								}}
							>
								<Timeline sx={{ fontSize: 24, color: "secondary.main" }} />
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
							<Typography
								sx={{
									fontSize: "0.875rem",
									color: "text.secondary",
									lineHeight: 1.6,
									maxWidth: "20rem",
								}}
							>
								The AI-native QA platform for engineering teams who can't afford
								to ship bugs.
							</Typography>
							<Box
								sx={{ display: "flex", alignItems: "center", gap: 1, mt: 2 }}
							>
								<Circle sx={{ fontSize: 8, color: "success.main" }} />
								<Typography
									sx={{ fontSize: "0.75rem", color: "text.secondary" }}
								>
									All systems operational
								</Typography>
							</Box>
						</Grid>
						{[
							{
								title: "Product",
								links: [
									"Features",
									"Pricing",
									"Changelog",
									"Roadmap",
									"API Docs",
								],
							},
							{
								title: "Company",
								links: ["About", "Blog", "Careers", "Press", "Legal"],
							},
							{
								title: "Resources",
								links: [
									"Documentation",
									"Guides",
									"Examples",
									"Status",
									"Support",
								],
							},
						].map((col) => (
							<Grid size={{ xs: 6, md: 2 }} key={col.title}>
								<Typography
									sx={{
										fontSize: "0.875rem",
										fontWeight: 600,
										color: "text.primary",
										mb: 1.5,
									}}
								>
									{col.title}
								</Typography>
								<Box
									component='ul'
									sx={{
										listStyle: "none",
										p: 0,
										m: 0,
										display: "flex",
										flexDirection: "column",
										gap: 1,
									}}
								>
									{col.links.map((link) => (
										<Box component='li' key={link}>
											<Typography
												component='a'
												href='#'
												sx={{
													fontSize: "0.875rem",
													color: "text.secondary",
													textDecoration: "none",
													"&:hover": { color: "text.primary" },
												}}
											>
												{link}
											</Typography>
										</Box>
									))}
								</Box>
							</Grid>
						))}
					</Grid>
					<Box
						sx={{
							display: "flex",
							flexDirection: { xs: "column", md: "row" },
							alignItems: "center",
							justifyContent: "space-between",
							pt: 4,
							borderTop: "1px solid",
							borderColor: (theme) => alpha(theme.palette.divider, 0.3),
							gap: 1.5,
						}}
					>
						<Typography
							sx={{
								fontSize: "0.75rem",
								color: (theme) => alpha(theme.palette.text.secondary, 0.6),
							}}
						>
							© 2026 QAsist Technologies, Inc. All rights reserved.
						</Typography>
						<Typography
							sx={{
								fontSize: "0.75rem",
								color: (theme) => alpha(theme.palette.text.secondary, 0.4),
							}}
						>
							SOC 2 Type II · GDPR Compliant · ISO 27001
						</Typography>
					</Box>
				</Container>
			</Box>
		</Box>
	);
};

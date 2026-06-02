import { Box, Card, IconButton, Tooltip } from "@mui/material";
import {
	VisibilityOutlined,
	EditOutlined,
	DeleteOutlineOutlined,
	CalendarToday,
	ArrowOutward,
	AutoAwesome,
} from "@mui/icons-material";
import { useMemo, useRef, useState } from "react";
import dayjs from "dayjs";
import Typography from "../components/Typography";
import { ProjectType } from "../types/Projects";

const GRADIENTS = [
	["262 83% 58%", "330 81% 60%"],
	["199 89% 48%", "189 94% 43%"],
	["24 95% 53%", "45 93% 47%"],
	["142 71% 45%", "168 76% 42%"],
	["230 80% 60%", "199 89% 48%"],
	["340 82% 56%", "24 95% 53%"],
];

const hashIndex = (str: string, mod: number) => {
	let h = 0;
	for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
	return h % mod;
};

const getInitials = (name: string) =>
	name
		.split(" ")
		.map((n) => n[0])
		.slice(0, 2)
		.join("")
		.toUpperCase();

const formatDate = (date?: string | null) =>
	date && dayjs(date).isValid() ? dayjs(date).format("MMM D, YYYY") : "—";

const getStatus = (status: number) => {
	switch (status) {
		case 1:
			return { label: "Planning", color: "#a1a1aa" };
		case 2:
			return { label: "Active", color: "#3b82f6" };
		case 3:
			return { label: "On hold", color: "#FFEB3B" };
		case 4:
			return { label: "Completed", color: "#4CAF50" };
		case 5:
			return { label: "Cancelled", color: "#ef4444" };
		default:
			return { label: "Unknown", color: "#a1a1aa" };
	}
};

const ProjectCard = ({
	project,
	onView,
	onEdit,
	onDelete,
}: {
	project: ProjectType;
	onView?: (project: ProjectType) => void;
	onEdit?: (project: ProjectType) => void;
	onDelete?: (id: string) => void;
}) => {
	const ref = useRef<HTMLDivElement>(null);
	const [hover, setHover] = useState(false);
	const [pos, setPos] = useState({ x: 50, y: 50 });

	const [c1, c2] =
		GRADIENTS[hashIndex(project.id || project.name, GRADIENTS.length)];

	const status = getStatus(Number(project.status));

	const { progress, isOngoing } = useMemo(() => {
		const start = dayjs(project.startDate);
		const end = project.endDate ? dayjs(project.endDate) : null;
		const now = dayjs();

		if (!end || !end.isValid()) return { progress: 100, isOngoing: true };

		const total = end.diff(start);
		const current = now.diff(start);

		const pct = Math.max(0, Math.min(100, (current / total) * 100));

		return { progress: pct, isOngoing: false };
	}, [project.startDate, project.endDate]);

	const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
		const rect = ref.current?.getBoundingClientRect();
		if (!rect) return;
		setPos({
			x: ((e.clientX - rect.left) / rect.width) * 100,
			y: ((e.clientY - rect.top) / rect.height) * 100,
		});
	};

	return (
		<Box
			ref={ref}
			onMouseMove={handleMove}
			onMouseEnter={() => setHover(true)}
			onMouseLeave={() => setHover(false)}
			sx={{
				position: "relative",
				borderRadius: "16px",
				p: "1px",
				overflow: "hidden",
				transition: "0.4s",
				transform: hover ? "translateY(-4px)" : "none",
				boxShadow: hover ? "0 30px 60px -20px rgba(0,0,0,0.25)" : "none",
				background: hover
					? `radial-gradient(120px at ${pos.x}% ${pos.y}%, hsl(${c1}/0.6), transparent), linear-gradient(135deg,hsl(${c1}/0.5),hsl(${c2}/0.5))`
					: "transparent",
			}}
		>
			<Card
				sx={{ borderRadius: "15px", overflow: "hidden", position: "relative" }}
			>
				<Box
					sx={{
						position: "absolute",
						inset: 0,
						opacity: hover ? 1 : 0,
						transition: "0.5s",
						background: `radial-gradient(400px at ${pos.x}% ${pos.y}%, hsl(${c1}/0.2), transparent)`,
					}}
				/>

				<Box sx={{ p: 2, display: "flex", justifyContent: "space-between" }}>
					<Box sx={{ display: "flex", gap: 1.5 }}>
						<Box sx={{ position: "relative", width: 48, height: 48 }}>
							<Box
								sx={{
									position: "absolute",
									inset: 0,
									borderRadius: "50%",
									background: isOngoing
										? `conic-gradient(hsl(${c1}),hsl(${c2}),hsl(${c1}))`
										: `conic-gradient(hsl(${c1}) ${progress * 3.6}deg,#ddd 0)`,
									animation: isOngoing ? "spin 6s linear infinite" : undefined,
								}}
							/>
							<Box
								sx={{
									position: "absolute",
									inset: 4,
									borderRadius: "50%",
									bgcolor: "#fff",
								}}
							/>
							<Box
								sx={{
									position: "absolute",
									inset: 6,
									borderRadius: "50%",
									background: `linear-gradient(135deg,hsl(${c1}),hsl(${c2}))`,
									color: "#fff",
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									fontWeight: 700,
								}}
							>
								{getInitials(project.name)}
							</Box>
						</Box>

						<Box>
							<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
								<Typography sx={{ fontWeight: 600 }}>{project.name}</Typography>
								<ArrowOutward sx={{ fontSize: 14, opacity: hover ? 1 : 0 }} />
							</Box>

							<Box sx={{ display: "flex", gap: 1, mt: 0.5 }}>
								<Box
									sx={{
										px: 1,
										py: "2px",
										borderRadius: 20,
										fontSize: 11,
										bgcolor: "#f3f4f6",
									}}
								>
									{status.label}
								</Box>

								{project.code && (
									<Box
										sx={{
											px: 1,
											py: "2px",
											borderRadius: 20,
											fontSize: 10,
											background: `linear-gradient(135deg,hsl(${c1}),hsl(${c2}))`,
											color: "#fff",
											display: "flex",
											alignItems: "center",
											gap: 0.5,
										}}
									>
										<AutoAwesome sx={{ fontSize: 12 }} />
										{project.code}
									</Box>
								)}
							</Box>
						</Box>
					</Box>
				</Box>

				{project.description && (
					<Typography sx={{ px: 2, fontSize: 13, color: "text.secondary", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
						{project.description}
					</Typography>
				)}

				<Box sx={{ px: 2, mt: 2 }}>
					<Box
						sx={{
							display: "flex",
							justifyContent: "space-between",
							fontSize: 11,
						}}
					>
						<Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
							<CalendarToday sx={{ fontSize: 12 }} />
							Timeline
						</Box>
						<Typography>{Math.round(progress)}%</Typography>
					</Box>

					<Box sx={{ height: 6, borderRadius: 3, bgcolor: "#eee", mt: 1 }}>
						<Box
							sx={{
								width: `${progress}%`,
								height: "100%",
								borderRadius: 3,
								background: `linear-gradient(90deg,hsl(${c1}),hsl(${c2}))`,
							}}
						/>
					</Box>

					<Box
						sx={{
							display: "flex",
							justifyContent: "space-between",
							fontSize: 11,
							mt: 1,
						}}
					>
						<span>{formatDate(project.startDate as string)}</span>
						<span>{formatDate(project.endDate as string)}</span>
					</Box>
				</Box>

				<Box
					sx={{
						mt: 2,
						px: 2,
						py: 1,
						display: "flex",
						justifyContent: "flex-end",
						gap: 1,
					}}
				>
					{[VisibilityOutlined, EditOutlined, DeleteOutlineOutlined].map(
						(Icon, i) => (
							<Tooltip title={["View", "Edit", "Delete"][i]} key={i}>
								<IconButton
									size='small'
									onClick={() =>
										i === 0
											? onView?.(project)
											: i === 1
												? onEdit?.(project)
												: onDelete?.(project.id)
									}
									sx={{
										opacity: hover ? 1 : 0,
										transform: hover ? "translateY(0)" : "translateY(6px)",
										transition: "0.3s",
									}}
								>
									<Icon fontSize='small' />
								</IconButton>
							</Tooltip>
						),
					)}
				</Box>
			</Card>
		</Box>
	);
};

export default ProjectCard;

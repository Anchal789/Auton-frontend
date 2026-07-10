import React, { lazy, Suspense, useState } from "react";
import { useData, useDeleteData } from "../../lib/useData";
import { ApiResponse } from "../../types/common";
import { ProjectType } from "../../types/Projects";
import {
	Grid,
	Skeleton,
	Alert,
	Dialog,
	DialogTitle,
	DialogContent,
	DialogContentText,
	DialogActions,
} from "@mui/material";
import Add from "@mui/icons-material/Add";
import FolderOff from "@mui/icons-material/FolderOff";
import Box from "../../components/Box";
import Typography from "../../components/Typography";
import Button from "../../components/Button";
import Modal from "../../components/Modal";
import ProjectCard from "../../ui/ProjectCard";
import { queryClient } from "../../main";
import { toast } from "../../components/Toast";
import Loader from "../../ui/Loader";
import { useProjectStore } from "../../store/useProjectStore";

const AddEditProject = lazy(() => import("./AddEditProject"));
const EnvironmentVariables = lazy(
	() => import("./EnvironmentSettings/EnvironmentVariablesSetting"),
);

interface ModalState {
	open: boolean;
	data: ProjectType | null;
	for?: "edit" | "add" | "view" | null;
}

interface DeleteConfirmState {
	open: boolean;
	projectId: string | null;
	projectName: string;
}

const Projects = () => {
	const { setSelectedProject } = useProjectStore();

	const { data, isLoading, isError, error, refetch } = useData<
		ApiResponse<Array<ProjectType>>
	>({
		queryKey: ["projects"],
		url: "/Projects",
	});

	const projectData = data?.success ? (data.data ?? []) : [];

	const { mutateAsync: deleteProject, isPending: isDeleting } =
		useDeleteData<ApiResponse<null>>({
			options: {
				onSuccess: (res) => {
					queryClient.invalidateQueries({ queryKey: ["projects"] });
					toast.success(res?.message || "Project deleted successfully");
				},
				onError: (err) => {
					toast.error(err instanceof Error ? err.message : "Failed to delete project");
				},
			},
		});

	const [modalState, setModalState] = useState<ModalState>({
		open: false,
		data: null,
		for: null,
	});

	const [deleteConfirm, setDeleteConfirm] = useState<DeleteConfirmState>({
		open: false,
		projectId: null,
		projectName: "",
	});

	const handleDeleteRequest = (project: ProjectType) => {
		setDeleteConfirm({
			open: true,
			projectId: project.id,
			projectName: project.name,
		});
	};

	const handleDeleteConfirm = async () => {
		if (!deleteConfirm.projectId) return;
		setDeleteConfirm((prev) => ({ ...prev, open: false }));
		await deleteProject({ url: `/Projects/${deleteConfirm.projectId}` });
	};

	const handleDeleteCancel = () => {
		setDeleteConfirm({ open: false, projectId: null, projectName: "" });
	};

	const handleEditProject = (project: ProjectType) => {
		setSelectedProject(project);
		setModalState({ open: true, data: project, for: "edit" });
	};

	const handleViewProject = (project: ProjectType) => {
		setSelectedProject(project);
		setModalState({ open: true, data: project, for: "view" });
	};

	const closeModal = () => {
		setModalState({ open: false, data: null, for: null });
	};

	return (
		<>
			{/* Delete Confirmation Dialog */}
			<Dialog
				open={deleteConfirm.open}
				onClose={handleDeleteCancel}
				PaperProps={{
					sx: {
						borderRadius: 3,
						bgcolor: "background.paper",
						backgroundImage: "none",
					},
				}}
			>
				<DialogTitle sx={{ fontWeight: 700 }}>Delete Project</DialogTitle>
				<DialogContent>
					<DialogContentText>
						Are you sure you want to delete{" "}
						<strong>{deleteConfirm.projectName}</strong>? This action cannot be
						undone.
					</DialogContentText>
				</DialogContent>
				<DialogActions sx={{ p: 2, gap: 1 }}>
					<Button onClick={handleDeleteCancel} color='inherit'>
						Cancel
					</Button>
					<Button
						onClick={handleDeleteConfirm}
						color='error'
						variant='contained'
						disabled={isDeleting}
						disableElevation
					>
						{isDeleting ? "Deleting..." : "Delete"}
					</Button>
				</DialogActions>
			</Dialog>

			{/* Add / Edit Modal */}
			<Modal
				title={
					modalState.for === "edit"
						? `Edit Project - ${modalState?.data?.name}`
						: modalState.for === "add"
							? "Add Project"
							: "Set Environment Variables"
				}
				open={modalState.open}
				onClose={closeModal}
				size={modalState.for === "view" ? "md" : undefined}
			>
				<Suspense fallback={<Loader />}>
					{modalState.for === "view" ? (
						<EnvironmentVariables project={modalState.data} />
					) : (
						<AddEditProject
							project={modalState.data}
							refetch={refetch}
							closeModal={closeModal}
						/>
					)}
				</Suspense>
			</Modal>

			<Box
				sx={{
					p: { xs: 2, md: 4 },
					maxWidth: 1400,
					mx: "auto",
					minHeight: "100vh",
				}}
			>
				{/* Header */}
				<Box
					sx={{
						display: "flex",
						flexWrap: "wrap",
						justifyContent: "space-between",
						alignItems: "center",
						mb: 5,
					}}
				>
					<Box>
						<Typography
							variant='h4'
							fontWeight={800}
							sx={{ letterSpacing: "-0.5px", color: "text.primary" }}
						>
							Projects
						</Typography>
						<Typography
							variant='body2'
							color='text.secondary'
							sx={{ mt: 0.5, fontWeight: 500 }}
						>
							{isLoading
								? "Loading projects..."
								: `${projectData.length} total projects in your workspace`}
						</Typography>
					</Box>
					<Button
						variant='contained'
						startIcon={<Add />}
						disableElevation
						onClick={() =>
							setModalState({ open: true, data: null, for: "add" })
						}
					>
						New Project
					</Button>
				</Box>

				{/* Error state */}
				{isError && (
					<Alert severity='error' sx={{ mb: 4, borderRadius: 3 }}>
						{error instanceof Error
							? error.message
							: "Failed to load projects. Please try again."}
					</Alert>
				)}

				{/* Project grid */}
				<Grid container spacing={3}>
					{/* Loading skeletons */}
					{isLoading &&
						Array.from(new Array(8).keys()).map((index) => (
							<Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
								<Skeleton variant='rounded' height={280} />
								<Skeleton variant='text' height={40} />
								<Skeleton variant='text' />
							</Grid>
						))}

					{/* Project cards */}
					{!isLoading &&
						projectData.map((project) => (
							<Grid
								size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
								key={project.id}
							>
								<ProjectCard
									project={project}
									onDelete={() => handleDeleteRequest(project)}
									onEdit={handleEditProject}
									onView={handleViewProject}
								/>
							</Grid>
						))}
				</Grid>

				{/* Empty state */}
				{!isLoading && !isError && projectData.length === 0 && (
					<Box
						sx={{
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							justifyContent: "center",
							py: 12,
							gap: 2,
							color: "text.secondary",
						}}
					>
						<FolderOff sx={{ fontSize: 64, opacity: 0.3 }} />
						<Typography variant='h6' fontWeight={600} color='text.secondary'>
							No projects yet
						</Typography>
						<Typography variant='body2' color='text.disabled'>
							Create your first project to get started
						</Typography>
						<Button
							variant='contained'
							startIcon={<Add />}
							disableElevation
							onClick={() =>
								setModalState({ open: true, data: null, for: "add" })
							}
							sx={{ mt: 1 }}
						>
							New Project
						</Button>
					</Box>
				)}
			</Box>
		</>
	);
};

export default Projects;

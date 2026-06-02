import React, { lazy, Suspense, useState } from "react";
import { useData, useDeleteData } from "../../lib/useData";
import { ApiResponse } from "../../types/common";
import { ProjectType } from "../../types/Projects";
import { Grid, Skeleton, Alert } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import Box from "../../components/Box";
import Typography from "../../components/Typography";
import Button from "../../components/Button";
import Modal from "../../components/Modal";
import ProjectCard from "../../ui/ProjectCard";
import { queryClient } from "../../main";
import { toast } from "../../components/Toast";
import Loader from "../../ui/Loader";

const AddEditProject = lazy(() => import("./AddEditProject"));
const EnvironmentVariables = lazy(() => import("./EnvironmentSettings/EnvironmentVariablesSetting"));

const Projects = () => {
	const { data, isLoading, isError, error, refetch } = useData<ApiResponse<Array<ProjectType>>>(
		{
			queryKey: ["projects"],
			url: "/projects",
		},
	);

	const projectData = data?.success ? data.data : [];

	const { mutateAsync: deleteProject } = useDeleteData<ApiResponse<null>>({
		options: {
			onSuccess: () => {
				queryClient.invalidateQueries({ queryKey: ["projects"] });
				toast.success("Project deleted successfully");
			},
			onError: (err) => {
				toast.error(err.status_message);
			},
		},
	});

	const [modalState, setModalState] = useState<{
		open: boolean;
		data: ProjectType | null;
		for?: "edit" | "add" | "view" | null;
	}>({
		open: false,
		data: null,
		for: null,
	});

	const handleDeleteProject = async (id: string) => {
		await deleteProject({
			url: `/projects/${id}`,
		});
	};

	const handleEditProject = (project: ProjectType) => {
		setModalState({
			open: true,
			data: project,
			for: "edit",
		});
	};

	const handleViewProject = (project: ProjectType) => {
		setModalState({
			open: true,
			data: project,
			for: "view",
		});
	};

	const closeModal = () => {
		setModalState({
			open: false,
			data: null,
			for: null,
		});
	}

	return (
		<>
			<Modal
				title={
					modalState.for === "edit"
						? `Edit Project - ${modalState?.data?.name}`
						: modalState.for === "add" ? "Add Project" : "Set Environment Variables"
				}
				open={modalState.open}
				onClose={() =>
					setModalState({
						open: false,
						data: null,
						for: null,
					})
				}
				size={modalState.for === "view" ? "md" : undefined}
			>
				<Suspense fallback={<Loader />}>
					{modalState.for === "view" ? <EnvironmentVariables project={modalState.data} /> : <AddEditProject project={modalState.data} refetch={refetch} closeModal={closeModal} />}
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
							{projectData.length} total projects in your workspace
						</Typography>
					</Box>
					<Button
						variant='contained'
						startIcon={<AddIcon />}
						disableElevation
						onClick={() => setModalState({ open: true, data: null })}
					>
						New Project
					</Button>
				</Box>

				{isError && (
					<Alert severity='error' sx={{ mb: 4, borderRadius: 3 }}>
						{error?.status_message}
					</Alert>
				)}

				<Grid container spacing={3}>
					{isLoading &&
						Array.from(new Array(10).keys()).map((index) => {
							return (
								<Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
									<Skeleton variant='rounded' height={280} />
									<Skeleton variant='text' height={40} />
									<Skeleton variant='text' />
								</Grid>
							);
						})}

					{projectData.map((project) => {
						return (
							<Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={project.id}>
								<ProjectCard
									key={project.id}
									project={project}
									onDelete={handleDeleteProject}
									onEdit={handleEditProject}
									onView={handleViewProject}
								/>
							</Grid>
						);
					})}
				</Grid>
			</Box>
		</>
	);
};

export default Projects;

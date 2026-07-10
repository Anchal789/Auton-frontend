import { FunctionComponent, useState } from "react";
import { ProjectType } from "../../../types/Projects";
import Box from "../../../components/Box";
import { useForm } from "react-hook-form";
import Tabs from "../../../components/Tab";
import { EnvironmentFormValues, ProjectEnvironmentVariableType } from "../../../types/EnvironmentVariables";
import {
	defaultEnvironmentVariableSettingValue,
	parseEnvString,
} from "../../../constants/environment-constants";
import BasicEnvironmentSettingTab from "./BasicEnvironmentSettingTab";
import VariableEnvironmentSettingTab from "./VariableEnvironmentSettingTab";
import AuthenticationEnvironmentSettingTab from "./AuthenticationEnvironmentSettingTab";
import Button from "../../../components/Button";
import { useData, useDeleteData, useMutateData, useUpdateData } from "../../../lib/useData";
import { toast } from "../../../components/Toast";
import Loader from "../../../ui/Loader";
import { ApiResponse } from "../../../types/common";
import { queryClient } from "../../../main";
import {
	Alert,
	Chip,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
	Divider,
	IconButton,
	Skeleton,
	Tooltip,
} from "@mui/material";
import EditOutlined from "@mui/icons-material/EditOutlined";
import DeleteOutlined from "@mui/icons-material/DeleteOutlined";
import AddCircleOutlined from "@mui/icons-material/AddCircleOutlined";
import Typography from "../../../components/Typography";

const EnvironmentVariables: FunctionComponent<{
	project: ProjectType | null;
}> = ({ project }) => {
	const projectId = project?.id;

	// ── Fetch environments for this project ────────────────────────────────
	const {
		data: envListData,
		isLoading: envListLoading,
		isError: envListError,
	} = useData<ApiResponse<ProjectEnvironmentVariableType[]>>({
		queryKey: ["environments", projectId],
		url: `/Environments/project/${projectId}`,
		options: { enabled: !!projectId },
	});

	const environments = envListData?.success ? (envListData.data ?? []) : [];

	// ── Mutations ──────────────────────────────────────────────────────────
	const { mutateAsync: createEnvironment, isPending: isCreating } =
		useMutateData<ProjectEnvironmentVariableType>();

	const { mutateAsync: updateEnvironment, isPending: isUpdating } =
		useUpdateData<ProjectEnvironmentVariableType>();

	const { mutateAsync: deleteEnvironment, isPending: isDeleting } =
		useDeleteData<ApiResponse<null>>();

	const isPending = isCreating || isUpdating;

	// ── UI state ───────────────────────────────────────────────────────────
	const [tab, setTab] = useState<string>("basic");
	const [editingId, setEditingId] = useState<string | null>(null);
	const [showForm, setShowForm] = useState(false);

	const [deleteConfirm, setDeleteConfirm] = useState<{
		open: boolean;
		id: string | null;
		name: string;
	}>({ open: false, id: null, name: "" });

	// ── Form ───────────────────────────────────────────────────────────────
	const {
		control,
		formState: { errors, isValid },
		handleSubmit,
		reset,
		watch,
	} = useForm<Partial<EnvironmentFormValues>>({
		defaultValues: defaultEnvironmentVariableSettingValue,
		mode: "all",
	});

	const tabOptions = [
		{ label: "Basic", value: "basic" },
		{ label: "Variables & Headers", value: "variables" },
		{ label: "Authentication", value: "authentication" },
	];

	const invalidateEnvs = () => {
		queryClient.invalidateQueries({ queryKey: ["environments", projectId] });
	};

	const handleReset = () => {
		reset(defaultEnvironmentVariableSettingValue);
		setTab("basic");
	};

	const handleOpenCreate = () => {
		setEditingId(null);
		reset(defaultEnvironmentVariableSettingValue);
		setTab("basic");
		setShowForm(true);
	};

	const handleOpenEdit = (env: ProjectEnvironmentVariableType) => {
		setEditingId(env.id);
		// Convert dict -> text for the textarea fields
		const toText = (dict: Record<string, string> | null | undefined) => {
			if (!dict) return null;
			return Object.entries(dict)
				.map(([k, v]) => `${k}=${v}`)
				.join("\n");
		};
		reset({
			name: env.name,
			baseUrl: env.baseUrl,
			globalHeaders: toText(env.globalHeaders),
			isProduction: env.isProduction,
			allowExecution: env.allowExecution,
			variables: toText(env.variables),
			authConfig: env.authConfig
				? {
						authType: env.authConfig.authType,
						loginEndpoint: env.authConfig.loginEndpoint,
						token: null,
						tokenPath: env.authConfig.tokenPath,
						refreshTokenPath: env.authConfig.refreshTokenPath,
						headerName: env.authConfig.headerName,
						prefix: env.authConfig.prefix,
						hasStaticToken: env.authConfig.hasStaticToken,
						hasCredentials: env.authConfig.hasCredentials,
						customHeaders: toText(env.authConfig.customHeaders),
						loginBody: null,
						loginContentType: null,
						expiryPath: null,
						username: null,
						password: null,
						headerValue: null,
						refreshEndpoint: null,
						refreshBody: null,
					}
				: defaultEnvironmentVariableSettingValue.authConfig,
		});
		setTab("basic");
		setShowForm(true);
	};

	const handleCancelForm = () => {
		setShowForm(false);
		setEditingId(null);
		reset(defaultEnvironmentVariableSettingValue);
	};

	const onSubmit = async (data: Partial<EnvironmentFormValues>) => {
		if (!isValid || !projectId) return;

		const parsedVariables = parseEnvString((data.variables || "") as string);
		const parsedGlobalHeaders = parseEnvString((data.globalHeaders || "") as string);
		const parsedCustomHeaders = parseEnvString(
			(data.authConfig?.customHeaders || "") as string,
		);

		try {
			if (editingId) {
				// Update existing environment
				const payload = {
					name: data.name?.trim(),
					baseUrl: data.baseUrl?.trim(),
					globalHeaders: parsedGlobalHeaders,
					isProduction: data.isProduction ?? false,
					allowExecution: data.allowExecution ?? true,
					variables: parsedVariables,
					authConfig: data.authConfig
						? {
								...data.authConfig,
								customHeaders: parsedCustomHeaders,
							}
						: null,
				};
				const response = await updateEnvironment({
					url: `/Environments/${editingId}`,
					payload,
				});
				toast.success(response.message || "Environment updated successfully");
			} else {
				// Create new environment
				const payload = {
					projectId,
					name: data.name?.trim(),
					baseUrl: data.baseUrl?.trim(),
					globalHeaders: parsedGlobalHeaders,
					isProduction: data.isProduction ?? false,
					variables: parsedVariables,
					authConfig: data.authConfig?.authType
						? {
								...data.authConfig,
								customHeaders: parsedCustomHeaders,
							}
						: null,
				};
				const response = await createEnvironment({
					url: `/Environments`,
					payload,
				});
				toast.success(response.message || "Environment created successfully");
			}
			invalidateEnvs();
			handleCancelForm();
		} catch (error: unknown) {
			const msg = error instanceof Error ? error.message : "Something went wrong";
			toast.error(msg);
		}
	};

	const handleDeleteRequest = (env: ProjectEnvironmentVariableType) => {
		setDeleteConfirm({ open: true, id: env.id, name: env.name });
	};

	const handleDeleteConfirm = async () => {
		if (!deleteConfirm.id) return;
		setDeleteConfirm({ open: false, id: null, name: "" });
		try {
			const response = await deleteEnvironment({
				url: `/Environments/${deleteConfirm.id}`,
			});
			toast.success((response as ApiResponse<null>)?.message || "Environment deleted successfully");
			invalidateEnvs();
		} catch (error: unknown) {
			const msg = error instanceof Error ? error.message : "Failed to delete environment";
			toast.error(msg);
		}
	};

	// ── Render ─────────────────────────────────────────────────────────────
	return (
		<>
			{(isPending || isDeleting) && <Loader />}

			{/* Delete Confirmation */}
			<Dialog
				open={deleteConfirm.open}
				onClose={() => setDeleteConfirm({ open: false, id: null, name: "" })}
				PaperProps={{
					sx: { borderRadius: 3, bgcolor: "background.paper", backgroundImage: "none" },
				}}
			>
				<DialogTitle sx={{ fontWeight: 700 }}>Delete Environment</DialogTitle>
				<DialogContent>
					<DialogContentText>
						Are you sure you want to delete the environment{" "}
						<strong>{deleteConfirm.name}</strong>? This cannot be undone.
					</DialogContentText>
				</DialogContent>
				<DialogActions sx={{ p: 2, gap: 1 }}>
					<Button
						onClick={() => setDeleteConfirm({ open: false, id: null, name: "" })}
						color='inherit'
					>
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

			<Box>
				{/* Existing Environment List */}
				{!showForm && (
					<>
						{envListLoading && (
							<Box sx={{ mb: 2 }}>
								<Skeleton variant='rounded' height={60} sx={{ mb: 1 }} />
								<Skeleton variant='rounded' height={60} />
							</Box>
						)}

						{envListError && (
							<Alert severity='error' sx={{ mb: 2, borderRadius: 2 }}>
								Failed to load environments
							</Alert>
						)}

						{!envListLoading && environments.length === 0 && (
							<Box
								sx={{
									textAlign: "center",
									py: 4,
									color: "text.secondary",
								}}
							>
								<Typography variant='body2'>
									No environments configured for this project yet.
								</Typography>
							</Box>
						)}

						{!envListLoading && environments.length > 0 && (
							<Box sx={{ mb: 2 }}>
								{environments.map((env, idx) => (
									<Box
										key={env.id}
										sx={{
											display: "flex",
											alignItems: "center",
											justifyContent: "space-between",
											px: 2,
											py: 1.5,
											borderRadius: 2,
											mb: 1,
											bgcolor: "action.hover",
											"&:hover": { bgcolor: "action.selected" },
										}}
									>
										<Box>
											<Typography sx={{ fontWeight: 600, fontSize: "0.9rem" }}>
												{env.name}
											</Typography>
											<Typography
												variant='body2'
												color='text.secondary'
												sx={{ fontSize: "0.75rem" }}
											>
												{env.baseUrl}
											</Typography>
											<Box sx={{ display: "flex", gap: 0.5, mt: 0.5 }}>
												{env.isProduction && (
													<Chip
														label='Production'
														size='small'
														color='error'
														variant='outlined'
														sx={{ fontSize: "0.65rem", height: 18 }}
													/>
												)}
												{!env.allowExecution && (
													<Chip
														label='Execution Disabled'
														size='small'
														color='warning'
														variant='outlined'
														sx={{ fontSize: "0.65rem", height: 18 }}
													/>
												)}
											</Box>
										</Box>
										<Box sx={{ display: "flex", gap: 0.5 }}>
											<Tooltip title='Edit'>
												<IconButton
													size='small'
													onClick={() => handleOpenEdit(env)}
												>
													<EditOutlined fontSize='small' />
												</IconButton>
											</Tooltip>
											<Tooltip title='Delete'>
												<IconButton
													size='small'
													color='error'
													onClick={() => handleDeleteRequest(env)}
												>
													<DeleteOutlined fontSize='small' />
												</IconButton>
											</Tooltip>
										</Box>
									</Box>
								))}
							</Box>
						)}

						<Divider sx={{ my: 2 }} />

						<Button
							variant='outlined'
							startIcon={<AddCircleOutlined />}
							onClick={handleOpenCreate}
							fullWidth
						>
							Add Environment
						</Button>
					</>
				)}

				{/* Create / Edit Form */}
				{showForm && (
					<>
						<Box
							sx={{
								display: "flex",
								justifyContent: "space-between",
								alignItems: "center",
								mb: 2,
							}}
						>
							<Typography variant='subtitle1' fontWeight={700}>
								{editingId ? "Edit Environment" : "New Environment"}
							</Typography>
							<Button
								size='small'
								color='inherit'
								onClick={handleCancelForm}
								variant='outlined'
							>
								← Back to list
							</Button>
						</Box>

						<Tabs
							value={tab}
							options={tabOptions}
							onChange={(_event, newValue) => setTab(newValue)}
							sx={{ mb: 3 }}
						/>

						<form onSubmit={handleSubmit(onSubmit)}>
							{tab === "basic" && (
								<BasicEnvironmentSettingTab control={control} errors={errors} />
							)}
							{tab === "variables" && (
								<VariableEnvironmentSettingTab control={control} errors={errors} />
							)}
							{tab === "authentication" && (
								<AuthenticationEnvironmentSettingTab
									control={control}
									errors={errors}
									watch={watch}
								/>
							)}
							<div className='flex justify-end gap-4 bottom-0 sticky mt-6'>
								<Button color='error' onClick={handleReset} type='button'>
									Reset
								</Button>
								<Button type='submit' disabled={isPending}>
									{isPending
										? editingId
											? "Saving..."
											: "Creating..."
										: editingId
											? "Save Changes"
											: "Create Environment"}
								</Button>
							</div>
						</form>
					</>
				)}
			</Box>
		</>
	);
};

export default EnvironmentVariables;

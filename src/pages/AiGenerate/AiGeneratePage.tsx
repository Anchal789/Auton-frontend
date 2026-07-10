import { useState } from "react";
import {
	Alert,
	Box,
	Chip,
	CircularProgress,
	Divider,
	Grid,
	IconButton,
	Slider,
	Tooltip,
} from "@mui/material";
import AutoAwesome from "@mui/icons-material/AutoAwesome";
import ContentCopy from "@mui/icons-material/ContentCopy";
import CheckCircleOutlined from "@mui/icons-material/CheckCircleOutlined";
import WarningAmber from "@mui/icons-material/WarningAmber";
import Button from "../../components/Button";
import TextField from "../../components/TextField";
import Typography from "../../components/Typography";
import { RequiredLabels, OptionalLabels } from "../../ui/Labels";
import { useData } from "../../lib/useData";
import { useProjectStore } from "../../store/useProjectStore";
import { ApiResponse } from "../../types/common";
import { ProjectType } from "../../types/Projects";
import {
	AiGenerateRequest,
	AiPipelineResultDto,
	ExecutableTestCaseDto,
} from "../../types/AiGenerate";
import api from "../../lib/axios";
import { toast } from "../../components/Toast";

const PRIORITY_LABEL: Record<number, { label: string; color: "error" | "warning" | "default" }> = {
	1: { label: "Critical", color: "error" },
	2: { label: "High", color: "error" },
	3: { label: "Medium", color: "warning" },
	4: { label: "Low", color: "default" },
};

const AiGeneratePage = () => {
	const { selectedProjectId } = useProjectStore();

	const { data: projectsData, isLoading: projectsLoading } = useData<
		ApiResponse<ProjectType[]>
	>({
		queryKey: ["projects"],
		url: "/Projects",
	});
	const projects = projectsData?.success ? (projectsData.data ?? []) : [];

	const [projectId, setProjectId] = useState<string>(selectedProjectId ?? "");
	const [openApiSpec, setOpenApiSpec] = useState("");
	const [businessContext, setBusinessContext] = useState("");
	const [maxTestCases, setMaxTestCases] = useState(5);
	const [runValidation, setRunValidation] = useState(true);
	const [isGenerating, setIsGenerating] = useState(false);
	const [result, setResult] = useState<AiPipelineResultDto | null>(null);
	const [genError, setGenError] = useState<string | null>(null);

	const canGenerate = !!projectId && openApiSpec.trim().length > 0 && !isGenerating;

	const handleGenerate = async () => {
		if (!canGenerate) return;
		setIsGenerating(true);
		setGenError(null);
		setResult(null);

		const payload: AiGenerateRequest = {
			projectId,
			openApiSpec: openApiSpec.trim(),
			businessContext: businessContext.trim() || undefined,
			maxTestCasesPerEndpoint: maxTestCases,
			runValidation,
		};

		try {
			// AI endpoint is /api/Ai/generate — no v1 prefix (different route from versioned controllers)
			// Derive origin by stripping /api/v1 from the configured base URL
			const baseUrl = (import.meta.env.VITE_BASE_URL as string) || "";
			const origin = baseUrl.replace(/\/api\/v\d+\/?$/, "").replace(/\/$/, "");
			const aiUrl = `${origin}/api/Ai/generate`;

			const response = await api.post<AiPipelineResultDto>(aiUrl, payload, {
				timeout: 120000,
			});
			setResult(response.data);
			toast.success(
				`Generated ${response.data.testCasesGenerated} test cases in ${(response.data.totalDurationMs / 1000).toFixed(1)}s`,
			);
		} catch (err: unknown) {
			const msg =
				err instanceof Error ? err.message : "AI generation failed. Please try again.";
			setGenError(msg);
			toast.error(msg);
		} finally {
			setIsGenerating(false);
		}
	};

	const copyToClipboard = (text: string) => {
		navigator.clipboard.writeText(text).catch(() => {
			/* ignore */
		});
		toast.success("Copied to clipboard");
	};

	return (
		<Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1400, mx: "auto", minHeight: "100vh" }}>
			<Box sx={{ mb: 4 }}>
				<Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}>
					<AutoAwesome sx={{ color: "secondary.main", fontSize: 28 }} />
					<Typography variant='h4' fontWeight={800} sx={{ letterSpacing: "-0.5px" }}>
						AI Generate Test Cases
					</Typography>
				</Box>
				<Typography variant='body2' color='text.secondary' sx={{ fontWeight: 500 }}>
					Paste an OpenAPI spec URL or JSON to generate executable test cases using AI
				</Typography>
			</Box>

			<Grid container spacing={3} alignItems='flex-start'>
				{/* Left panel — Configuration */}
				<Grid size={{ xs: 12, md: 4 }}>
					<Box
						sx={{
							borderRadius: 3,
							border: "1px solid",
							borderColor: "divider",
							p: 3,
							bgcolor: "background.paper",
						}}
					>
						<Typography variant='subtitle1' fontWeight={700} sx={{ mb: 3 }}>
							Generation Configuration
						</Typography>

						<Box sx={{ mb: 3 }}>
							<RequiredLabels title='Project' />
							{projectsLoading ? (
								<Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
									<CircularProgress size={16} />
									<Typography variant='body2' color='text.secondary'>
										Loading projects...
									</Typography>
								</Box>
							) : (
								<TextField
									select
									fullWidth
									value={projectId}
									onChange={(e) => setProjectId(e.target.value)}
									SelectProps={{ native: true }}
									size='small'
								>
									<option value=''>Select a project</option>
									{projects.map((p) => (
										<option key={p.id} value={p.id}>
											{p.name}
										</option>
									))}
								</TextField>
							)}
						</Box>

						<Box sx={{ mb: 3 }}>
							<RequiredLabels
								title='OpenAPI Spec'
								explanation='Paste a Swagger/OpenAPI URL (https://...) or raw OpenAPI JSON'
							/>
							<TextField
								fullWidth
								multiline
								rows={4}
								value={openApiSpec}
								onChange={(e) => setOpenApiSpec(e.target.value)}
								placeholder={
									"https://myapi.com/swagger/v1/swagger.json\n\nor paste raw JSON:\n{ \"openapi\": \"3.0.1\", ... }"
								}
								slotProps={{
									input: {
										sx: { fontFamily: "monospace", fontSize: "0.8rem" },
									},
								}}
							/>
						</Box>

						<Box sx={{ mb: 3 }}>
							<OptionalLabels
								title='Business Context'
								explanation='Describe business rules, constraints, or feature details for better generation'
							/>
							<TextField
								fullWidth
								multiline
								rows={3}
								value={businessContext}
								onChange={(e) => setBusinessContext(e.target.value)}
								placeholder='e.g. Users must be authenticated. Products require stock > 0 before checkout...'
							/>
						</Box>

						<Box sx={{ mb: 3 }}>
							<OptionalLabels
								title={`Max Test Cases per Endpoint: ${maxTestCases}`}
								explanation='1–20 test cases per endpoint'
							/>
							<Slider
								value={maxTestCases}
								onChange={(_e, val) => setMaxTestCases(val as number)}
								min={1}
								max={20}
								step={1}
								marks={[
									{ value: 1, label: "1" },
									{ value: 5, label: "5" },
									{ value: 10, label: "10" },
									{ value: 20, label: "20" },
								]}
								sx={{ mt: 1 }}
							/>
						</Box>

						<Box
							sx={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								mb: 3,
								p: 1.5,
								borderRadius: 2,
								bgcolor: "action.hover",
							}}
						>
							<Box>
								<Typography variant='body2' fontWeight={600}>
									Run Validation Pass
								</Typography>
								<Typography variant='caption' color='text.secondary'>
									Removes duplicates and improves assertions
								</Typography>
							</Box>
							<Button
								size='small'
								variant={runValidation ? "contained" : "outlined"}
								onClick={() => setRunValidation(!runValidation)}
								disableElevation
								sx={{ minWidth: 60 }}
							>
								{runValidation ? "On" : "Off"}
							</Button>
						</Box>

						<Divider sx={{ mb: 3 }} />

						<Button
							variant='contained'
							fullWidth
							disableElevation
							disabled={!canGenerate}
							onClick={handleGenerate}
							startIcon={
								isGenerating ? (
									<CircularProgress size={16} color='inherit' />
								) : (
									<AutoAwesome />
								)
							}
							sx={{ py: 1.5, fontWeight: 700, fontSize: "0.95rem" }}
						>
							{isGenerating ? "Generating..." : "Generate Test Cases"}
						</Button>
						{isGenerating && (
							<Typography
								variant='caption'
								color='text.secondary'
								sx={{ display: "block", textAlign: "center", mt: 1 }}
							>
								AI generation may take up to 2 minutes...
							</Typography>
						)}
					</Box>
				</Grid>

				{/* Right panel — Results */}
				<Grid size={{ xs: 12, md: 8 }}>
					{!isGenerating && !result && !genError && (
						<Box
							sx={{
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								justifyContent: "center",
								py: 16,
								color: "text.secondary",
								borderRadius: 3,
								border: "1px dashed",
								borderColor: "divider",
							}}
						>
							<AutoAwesome sx={{ fontSize: 56, opacity: 0.2, mb: 2 }} />
							<Typography variant='h6' fontWeight={600} color='text.secondary'>
								No test cases generated yet
							</Typography>
							<Typography variant='body2' color='text.disabled'>
								Configure a project and OpenAPI spec, then click Generate
							</Typography>
						</Box>
					)}

					{isGenerating && (
						<Box
							sx={{
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								justifyContent: "center",
								py: 16,
								gap: 2,
								borderRadius: 3,
								border: "1px dashed",
								borderColor: "divider",
							}}
						>
							<CircularProgress size={48} color='secondary' />
							<Typography variant='h6' fontWeight={600}>
								Generating test cases...
							</Typography>
							<Typography variant='body2' color='text.secondary'>
								AI is analyzing your OpenAPI spec
							</Typography>
						</Box>
					)}

					{genError && !isGenerating && (
						<Alert severity='error' sx={{ mb: 3, borderRadius: 3 }}>
							{genError}
						</Alert>
					)}

					{result && !isGenerating && (
						<Box>
							<Box
								sx={{
									display: "flex",
									gap: 3,
									flexWrap: "wrap",
									mb: 3,
									p: 2.5,
									borderRadius: 3,
									bgcolor: "background.paper",
									border: "1px solid",
									borderColor: "divider",
								}}
							>
								<StatChip
									label='Generated'
									value={result.testCasesGenerated}
									color='secondary.main'
								/>
								<StatChip label='Saved' value={result.testCasesSaved} color='success.main' />
								<StatChip
									label='Duration'
									value={`${(result.totalDurationMs / 1000).toFixed(1)}s`}
									color='text.secondary'
								/>
								{result.validationReport && (
									<StatChip
										label='After Validation'
										value={result.validationReport.finalCount}
										color='info.main'
									/>
								)}
							</Box>

							{result.warnings.length > 0 && (
								<Alert
									severity='warning'
									icon={<WarningAmber />}
									sx={{ mb: 2, borderRadius: 2 }}
								>
									{result.warnings.join(" • ")}
								</Alert>
							)}

							{result.uncoveredEndpoints.length > 0 && (
								<Alert severity='info' sx={{ mb: 2, borderRadius: 2 }}>
									<strong>Uncovered endpoints:</strong>{" "}
									{result.uncoveredEndpoints.join(", ")}
								</Alert>
							)}

							<Typography variant='subtitle1' fontWeight={700} sx={{ mb: 2 }}>
								Generated Test Cases ({result.executableTestCases.length})
							</Typography>

							{result.executableTestCases.length === 0 && (
								<Alert severity='info' sx={{ borderRadius: 2 }}>
									No executable test cases were generated. Try a different spec or adjust the context.
								</Alert>
							)}

							{result.executableTestCases.map((tc, idx) => (
								<TestCaseCard key={idx} tc={tc} onCopy={copyToClipboard} />
							))}
						</Box>
					)}
				</Grid>
			</Grid>
		</Box>
	);
};

const StatChip = ({
	label,
	value,
	color,
}: {
	label: string;
	value: string | number;
	color: string;
}) => (
	<Box>
		<Typography variant='caption' color='text.secondary' sx={{ display: "block" }}>
			{label}
		</Typography>
		<Typography fontWeight={700} sx={{ color }}>
			{value}
		</Typography>
	</Box>
);

const TestCaseCard = ({
	tc,
	onCopy,
}: {
	tc: ExecutableTestCaseDto;
	onCopy: (text: string) => void;
}) => {
	const [expanded, setExpanded] = useState(false);
	const priority = PRIORITY_LABEL[tc.priority] ?? { label: "Medium", color: "default" as const };

	return (
		<Box
			sx={{
				borderRadius: 2,
				border: "1px solid",
				borderColor: "divider",
				mb: 1.5,
				overflow: "hidden",
				bgcolor: "background.paper",
			}}
		>
			<Box
				sx={{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					px: 2,
					py: 1.5,
					cursor: "pointer",
					"&:hover": { bgcolor: "action.hover" },
				}}
				onClick={() => setExpanded(!expanded)}
			>
				<Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flex: 1, minWidth: 0 }}>
					<CheckCircleOutlined
						sx={{ fontSize: 18, color: "success.main", flexShrink: 0 }}
					/>
					<Typography
						sx={{
							fontWeight: 600,
							fontSize: "0.875rem",
							overflow: "hidden",
							textOverflow: "ellipsis",
							whiteSpace: "nowrap",
						}}
					>
						{tc.title}
					</Typography>
				</Box>
				<Box sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
					<Chip
						label={tc.testType}
						size='small'
						variant='outlined'
						sx={{ fontSize: "0.7rem" }}
					/>
					<Chip
						label={priority.label}
						size='small'
						color={priority.color}
						variant='outlined'
						sx={{ fontSize: "0.7rem" }}
					/>
					<Tooltip title='Copy title'>
						<IconButton
							size='small'
							onClick={(e) => {
								e.stopPropagation();
								onCopy(tc.title);
							}}
						>
							<ContentCopy sx={{ fontSize: 14 }} />
						</IconButton>
					</Tooltip>
				</Box>
			</Box>

			{expanded && tc.steps.length > 0 && (
				<Box sx={{ borderTop: "1px solid", borderColor: "divider", px: 2, py: 1.5 }}>
					<Typography variant='caption' color='text.secondary' sx={{ fontWeight: 600 }}>
						Steps ({tc.steps.length})
					</Typography>
					{tc.steps.map((step, si) => (
						<Box
							key={si}
							sx={{
								mt: 0.75,
								p: 1,
								borderRadius: 1,
								bgcolor: "action.hover",
								fontFamily: "monospace",
								fontSize: "0.78rem",
							}}
						>
							<strong>{step.method}</strong> {step.url}
							{step.assertions.length > 0 && (
								<Typography
									variant='caption'
									sx={{ display: "block", mt: 0.25 }}
									color='text.secondary'
								>
									Asserts:{" "}
									{step.assertions.map((a) => `${a.type}:${a.expected}`).join(" | ")}
								</Typography>
							)}
						</Box>
					))}
				</Box>
			)}
		</Box>
	);
};

export default AiGeneratePage;

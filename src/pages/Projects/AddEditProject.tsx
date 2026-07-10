import { FunctionComponent } from "react";
import { Controller, useForm } from "react-hook-form";
import { ProjectType, CreateProjectRequest, UpdateProjectRequest } from "../../types/Projects";
import {
	defaultValuesForProjectCreation,
	ProjectStatusConstant,
	ProjectStatusByLabel,
} from "../../constants/project-constants";
import Box from "../../components/Box";
import TextField from "../../components/TextField";
import Typography from "../../components/Typography";
import { OptionalLabels, RequiredLabels } from "../../ui/Labels";
import DatePicker from "../../components/DatePicker";
import dayjs, { Dayjs } from "dayjs";
import Button from "../../components/Button";
import { useMutateData, useUpdateData } from "../../lib/useData";
import Autocomplete from "../../components/AutoComplete";
import { toast } from "../../components/Toast";
import Loader from "../../ui/Loader";
import { QueryObserverResult, RefetchOptions } from "@tanstack/react-query";
import { ApiResponse, APIResponseError } from "../../types/common";
import { queryClient } from "../../main";

/** Form state — uses display label strings for status dropdown */
interface ProjectFormValues {
	name: string;
	description: string;
	code: string;
	status: string; // display label e.g. "Active"
	startDate: Dayjs | null;
	endDate: Dayjs | null;
}

const AddEditProject: FunctionComponent<{
	project: ProjectType | null;
	refetch: (
		options?: RefetchOptions | undefined,
	) => Promise<
		QueryObserverResult<ApiResponse<ProjectType[]>, APIResponseError>
	>;
	closeModal: () => void;
}> = ({ project, refetch, closeModal }) => {
	const isEdit = !!project;

	const { mutateAsync: createProject, isPending: isCreating } =
		useMutateData<ProjectType>();

	const { mutateAsync: updateProject, isPending: isUpdating } =
		useUpdateData<ProjectType>();

	const isPending = isCreating || isUpdating;

	const {
		control,
		formState: { errors, isValid },
		handleSubmit,
		getValues,
		reset,
	} = useForm<ProjectFormValues>({
		defaultValues: project
			? {
					name: project.name,
					description: project.description,
					code: project.code,
					status: ProjectStatusConstant[project.status] ?? ProjectStatusConstant[2],
					startDate: project.startDate ? dayjs(project.startDate as string) : null,
					endDate: project.endDate ? dayjs(project.endDate as string) : null,
				}
			: {
					...(defaultValuesForProjectCreation as ProjectFormValues),
					status: ProjectStatusConstant[2],
				},
		mode: "all",
	});

	const handleReset = () => {
		if (project) {
			reset({
				name: project.name,
				description: project.description,
				code: project.code,
				status: ProjectStatusConstant[project.status] ?? ProjectStatusConstant[2],
				startDate: project.startDate ? dayjs(project.startDate as string) : null,
				endDate: project.endDate ? dayjs(project.endDate as string) : null,
			});
		} else {
			reset({
				...(defaultValuesForProjectCreation as ProjectFormValues),
				status: ProjectStatusConstant[2],
			});
		}
	};

	const onSubmit = async (formValues: ProjectFormValues) => {
		if (!isValid) return;

		const statusInt = ProjectStatusByLabel[formValues.status] ?? 2;

		try {
			if (isEdit && project) {
				const payload: UpdateProjectRequest = {
					name: formValues.name.trim(),
					description: formValues.description?.trim() ?? "",
					status: statusInt,
					startDate: formValues.startDate
						? dayjs(formValues.startDate).toISOString()
						: null,
					endDate: formValues.endDate
						? dayjs(formValues.endDate).toISOString()
						: null,
				};
				const response = await updateProject({
					url: `/Projects/${project.id}`,
					payload,
				});
				toast.success(response.message || "Project updated successfully");
			} else {
				const payload: CreateProjectRequest = {
					name: formValues.name.trim(),
					description: formValues.description?.trim() ?? "",
					code: formValues.code?.trim() ?? "",
					status: statusInt,
					startDate: formValues.startDate
						? dayjs(formValues.startDate).toISOString()
						: null,
					endDate: formValues.endDate
						? dayjs(formValues.endDate).toISOString()
						: null,
				};
				const response = await createProject({
					url: `/Projects`,
					payload,
				});
				toast.success(response.message || "Project created successfully");
			}
			queryClient.invalidateQueries({ queryKey: ["projects"] });
			await refetch();
			closeModal();
		} catch (error: unknown) {
			const msg = error instanceof Error ? error.message : "Something went wrong";
			toast.error(msg);
		}
	};

	return (
		<>
			{isPending && <Loader />}
			<form onSubmit={handleSubmit(onSubmit)}>
				<div className='grid lg:grid-cols-2 col-span-1 gap-6'>
					<Box>
						<RequiredLabels title='Project Name' />
						<Controller
							control={control}
							name='name'
							rules={{
								required: "Project name is required",
							}}
							render={({ field }) => (
								<TextField
									{...field}
									fullWidth
									error={!!errors.name}
									helperText={errors.name?.message}
								/>
							)}
						/>
					</Box>
					<Box>
						<OptionalLabels title='Project Status' />
						<Controller
							control={control}
							name='status'
							render={({ field }) => (
								<Autocomplete
									{...field}
									options={Object.values(ProjectStatusConstant).filter(
										(label) => {
											if (!project) {
												// For new projects: hide Completed and Cancelled
												return (
													label !== ProjectStatusConstant[4] &&
													label !== ProjectStatusConstant[5]
												);
											}
											return true;
										},
									)}
									error={!!errors.status}
									helperText={errors.status?.message}
									onChange={(_e, value) => {
										field.onChange(value as string);
									}}
									disableClearable
								/>
							)}
						/>
					</Box>
					{/* Code only shown on create */}
					{!isEdit && (
						<Box>
							<RequiredLabels
								title='Project Code'
								explanation={`Unique project code \n Project short name`}
							/>
							<Controller
								control={control}
								name='code'
								rules={{
									required: "Project code is required",
									maxLength: {
										value: 10,
										message: "Project code cannot exceed 10 characters.",
									},
								}}
								render={({ field }) => (
									<TextField
										{...field}
										fullWidth
										error={!!errors.code}
										helperText={errors.code?.message}
									/>
								)}
							/>
						</Box>
					)}
					<Box>
						<OptionalLabels title='Start Date' />
						<Controller
							control={control}
							name='startDate'
							rules={{
								validate: (value) => {
									if (value) {
										const endDate = getValues("endDate");
										if (endDate && dayjs(value).isAfter(endDate)) {
											return "Start date cannot be after end date.";
										}
									}
									return true;
								},
							}}
							render={({ field }) => (
								<DatePicker
									{...field}
									error={!!errors.startDate}
									helperText={errors.startDate?.message}
								/>
							)}
						/>
					</Box>
					<Box>
						<OptionalLabels title='End Date' />
						<Controller
							control={control}
							name='endDate'
							rules={{
								validate: (value) => {
									if (value) {
										const startDate = getValues("startDate");
										if (startDate && dayjs(startDate).isAfter(value)) {
											return "End date cannot be before start date.";
										}
									}
									return true;
								},
							}}
							render={({ field }) => (
								<DatePicker
									{...field}
									error={!!errors.endDate}
									helperText={errors.endDate?.message}
									minDate={getValues("startDate")}
								/>
							)}
						/>
					</Box>
					<Box>
						<OptionalLabels title='Description' />
						<Controller
							control={control}
							name='description'
							rules={{
								maxLength: {
									value: 500,
									message: "Description cannot exceed 500 characters.",
								},
							}}
							render={({ field }) => (
								<TextField
									{...field}
									fullWidth
									multiline
									error={!!errors.description}
									helperText={
										errors.description?.message ? (
											errors.description?.message
										) : (
											<Typography variant='body2' color='secondary'>
												{getValues("description")?.length || 0}/500
											</Typography>
										)
									}
									maxRows={4}
								/>
							)}
						/>
					</Box>
				</div>
				<div className='flex justify-end gap-4 mt-6'>
					<Button color='error' onClick={handleReset} type='button'>
						Reset
					</Button>
					<Button type='submit' disabled={isPending}>
						{isPending ? (isEdit ? "Saving..." : "Creating...") : isEdit ? "Save Changes" : "Submit"}
					</Button>
				</div>
			</form>
		</>
	);
};

export default AddEditProject;

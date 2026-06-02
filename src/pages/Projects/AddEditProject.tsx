import { FunctionComponent } from "react";
import { Controller, useForm } from "react-hook-form";
import { ProjectType } from "../../types/Projects";
import {
	defaultValuesForProjectCreation,
	ProjectStatusConstant,
} from "../../constants/project-constants";
import Box from "../../components/Box";
import TextField from "../../components/TextField";
import Typography from "../../components/Typography";
import { OptionalLabels, RequiredLabels } from "../../ui/Labels";
import DatePicker from "../../components/DatePicker";
import dayjs from "dayjs";
import Button from "../../components/Button";
import { useMutateData } from "../../lib/useData";
import { useAuth } from "../../store/useStore";
import Autocomplete from "../../components/AutoComplete";
import { toast } from "../../components/Toast";
import Loader from "../../ui/Loader";
import { QueryObserverResult, RefetchOptions } from "@tanstack/react-query";
import { ApiResponse, APIResponseError } from "../../types/common";

const AddEditProject: FunctionComponent<{
	project: ProjectType | null;
	refetch: (
		options?: RefetchOptions | undefined,
	) => Promise<
		QueryObserverResult<ApiResponse<ProjectType[]>, APIResponseError>
		>;
	closeModal: () => void;
}> = ({ project, refetch, closeModal }) => {
	const { user } = useAuth();
	const { mutateAsync: createProject, isPending } =
		useMutateData<ProjectType>();

	const {
		control,
		formState: { errors, isValid },
		handleSubmit,
		getValues,
		reset,
	} = useForm<ProjectType>({
		defaultValues: project
			? {
					...project,
					startDate: project.startDate ? dayjs(project.startDate) : null,
					endDate: project.endDate ? dayjs(project.endDate) : null,
					status: ProjectStatusConstant[project.status],
				}
			: defaultValuesForProjectCreation,
		mode: "all",
	});

	const handleReset = () => {
		if (project)
			reset({
				...project,
				startDate: project.startDate ? dayjs(project.startDate) : null,
				endDate: project.endDate ? dayjs(project.endDate) : null,
				status: ProjectStatusConstant[project.status],
			});
		else {
			reset(defaultValuesForProjectCreation);
		}
	};

	const onSubmit = async (data: ProjectType) => {
		const status =
			Object.entries(ProjectStatusConstant).find(
				(item) => item[1] === data.status,
			)?.[0] || ProjectStatusConstant[2];

		if (isValid) {
			try {
				const response = await createProject({
					url: "/projects",
					payload: {
						...data,
						ownerId: user?.uuid,
						status: Number(status),
					},
				});

				toast.success(response.message || "Project created successfully");
				await refetch();
				closeModal();
			} catch (error) {
				toast.error(error.message);
			}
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
										(status) => {
											if (!project) {
												return (
													status !== ProjectStatusConstant[4] &&
													status !== ProjectStatusConstant[5]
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
					<Box>
						<OptionalLabels title='Start Date' />
						<Controller
							control={control}
							name='startDate'
							rules={{
								validate: (value) => {
									if (value) {
										const endDate = getValues("endDate");
										if (dayjs(value).isAfter(endDate)) {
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
										if (dayjs(startDate).isAfter(value)) {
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
									// disablePast={getValues("startDate")}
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
				<div className='flex justify-end gap-4'>
					<Button color='error' onClick={handleReset}>
						Reset
					</Button>
					<Button type='submit'>Submit</Button>
				</div>
			</form>
		</>
	);
};

export default AddEditProject;

import { FunctionComponent, useState } from "react";
import { ProjectType } from "../../../types/Projects";
import Box from "../../../components/Box";
import { useForm } from "react-hook-form";
import Tabs from "../../../components/Tab";
import { ProjectEnvironmentVariableType } from "../../../types/EnvironmentVariables";
import {
	defaultEnvironmentVariableSettingValue,
	parseEnvString,
} from "../../../constants/environment-constants";
import BasicEnvironmentSettingTab from "./BasicEnvironmentSettingTab";
import VariableEnvironmentSettingTab from "./VariableEnvironmentSettingTab";
import AuthenticationEnvironmentSettingTab from "./AuthenticationEnvironmentSettingTab";
import Button from "../../../components/Button";
import { useMutateData } from "../../../lib/useData";
import { toast } from "../../../components/Toast";
import Loader from "../../../ui/Loader";

const EnvironmentVariables: FunctionComponent<{
	project: ProjectType | null;
}> = ({ project }) => {
	const { mutateAsync: cerateEnvironment, isPending } =
		useMutateData<ProjectEnvironmentVariableType>();
	const [tab, setTab] = useState<string>("basic");
	const {
		control,
		formState: { errors, isValid },
		handleSubmit,
		reset,
		watch,
	} = useForm<Partial<ProjectEnvironmentVariableType>>({
		defaultValues: defaultEnvironmentVariableSettingValue,
		mode: "all",
	});

	const tabOptions = [
		{
			label: "Basic",
			value: "basic",
		},
		{
			label: "Variables & Headers",
			value: "variables",
		},
		{
			label: "Authentication",
			value: "authentication",
		},
	];

	const handleReset = () => {
		reset(defaultEnvironmentVariableSettingValue);
	};

	const onSubmit = async (data: Partial<ProjectEnvironmentVariableType>) => {
		const payload = {
			...data,
			projectId: project?.id,
			variables: parseEnvString((data.variables || "") as string),
			globalHeaders: parseEnvString((data.globalHeaders || "") as string),
			authConfig: {
				...data.authConfig,
				customHeaders: parseEnvString(
					(data.authConfig?.customHeaders || "") as string,
				),
			},
		};
		if (isValid) {
			try {
				const response = await cerateEnvironment({
					url: "/environments",
					payload: payload,
				});

				toast.success(response.message || "Environment created successfully");
			} catch (error) {
				toast.error(error.message);
			}
		}
	};
	return (
		<>
			{isPending && <Loader />}
			<Box>
				<Tabs
					value={tab}
					options={tabOptions}
					onChange={(event, newValue) => setTab(newValue)}
					sx={{ mb: 3 }}
				/>

				<form onSubmit={handleSubmit(onSubmit)}>
					{tab === "basic" && (
						<BasicEnvironmentSettingTab control={control} errors={errors} />
					)}
					{tab === "variables" && (
						<VariableEnvironmentSettingTab control={control} errors={errors} />
					)}
					{tab === "authentication" && <AuthenticationEnvironmentSettingTab control={control} errors={errors} watch={watch}/>}
					<div className='flex justify-end gap-4 bottom-0 sticky'>
						<Button color='error' onClick={handleReset}>
							Reset
						</Button>
						<Button type='submit'>Submit</Button>
					</div>
				</form>
			</Box>
		</>
	);
};

export default EnvironmentVariables;

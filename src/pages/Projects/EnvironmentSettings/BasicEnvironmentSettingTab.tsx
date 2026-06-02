import { Control, Controller, FieldErrors } from "react-hook-form";
import { OptionalLabels, RequiredLabels } from "../../../ui/Labels";
import TextField from "../../../components/TextField";
import { FunctionComponent } from "react";
import { Grid } from "@mui/material";
import Switch from "../../../components/Switch";
import { ProjectEnvironmentVariableType } from "../../../types/EnvironmentVariables";

const BasicEnvironmentSettingTab: FunctionComponent<{
	control: Control<
		Partial<ProjectEnvironmentVariableType>,
		unknown,
		Partial<ProjectEnvironmentVariableType>
	>;
	errors: FieldErrors<Partial<ProjectEnvironmentVariableType>>;
}> = ({ control, errors }) => {
	return (
		<Grid container spacing={4}>
			<Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
				<RequiredLabels title='Variable Name' />
				<Controller
					control={control}
					name='name'
					rules={{
						required: "Variable name is required",
					}}
					render={({ field }) => (
						<TextField
							{...field}
							fullWidth
							error={!!errors.name}
							helperText={errors.name?.message}
							placeholder='Staging, QA Server, Production'
						/>
					)}
				/>
			</Grid>
			<Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
				<RequiredLabels
					title='Base URL'
					explanation='The root domain for your APIs (e.g., [https://api.staging.qasist.com](https://api.staging.qasist.com)). Do not include trailing slashes.'
				/>
				<Controller
					control={control}
					name='baseUrl'
					rules={{
						required: "Base URL is required",
						validate: (value) => {
							if (!value) return "Base URL is required";
							if (!value.startsWith("http://") && !value.startsWith("https://"))
								return "Base URL must start with http:// or https://";
							return true;
						},
					}}
					render={({ field }) => (
						<TextField
							{...field}
							fullWidth
							error={!!errors.baseUrl}
							helperText={errors.baseUrl?.message}
							placeholder='https://staging.example.com'
						/>
					)}
				/>
			</Grid>
			<Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
				<OptionalLabels
					title='Mark as Production Environment'
					explanation='Enables safety warnings to prevent accidental test executions against live data.'
				/>
				<Controller
					control={control}
					name='isProduction'
					render={({ field }) => (
						<Switch
							{...field}
							onChange={(event) => field.onChange(event.target.checked)}
						/>
					)}
				/>
			</Grid>
			<Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
				<OptionalLabels
					title='Enable Test Execution'
					explanation='Turn this off to temporarily block tests from running in this environment.'
				/>
				<Controller
					control={control}
					name='isProduction'
					render={({ field }) => (
						<Switch
							{...field}
							onChange={(event) => field.onChange(event.target.checked)}
						/>
					)}
				/>
			</Grid>
		</Grid>
	);
};
	
export default BasicEnvironmentSettingTab;

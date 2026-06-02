import { FunctionComponent } from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import { ProjectEnvironmentVariableType } from "../../../types/EnvironmentVariables";
import { Grid } from "@mui/material";
import { OptionalLabels } from "../../../ui/Labels";
import TextField from "../../../components/TextField";
import Typography from "../../../components/Typography";
import { validateRawTextFormat } from "../../../constants/environment-constants";

const VariableEnvironmentSettingTab: FunctionComponent<{
	control: Control<
		Partial<ProjectEnvironmentVariableType>,
		unknown,
		Partial<ProjectEnvironmentVariableType>
	>;
	errors: FieldErrors<Partial<ProjectEnvironmentVariableType>>;
}> = ({ control, errors }) => {
	return (
		<Grid container spacing={4}>
			{/* Environment Variables */}
			<Grid size={12}>
				<OptionalLabels title='Environment Variables (.env)' />
				<Controller
					control={control}
					name='variables'
					rules={{ validate: (value)=> validateRawTextFormat(value) }}
					render={({ field }) => (
						<TextField
							{...field}
							fullWidth
							multiline
							rows={6}
							variant='outlined'
							error={!!errors.variables}
							helperText={errors.variables?.message}
							placeholder='VITE_BASE_URL=https://api.example.com&#10;API_KEY=your_key_here&#10;# Comments are supported'
							slotProps={{
								input: {
									sx: { fontFamily: "monospace", fontSize: "0.875rem" },
								},
							}}
						/>
					)}
				/>
				{!errors.variables && (
					<Typography variant='body2' sx={{ mt: 1 }} color='secondary'>
						Paste your .env contents directly here. Values are accessible in
						test configurations.
					</Typography>
				)}
			</Grid>

			{/* Global Headers */}
			<Grid size={12}>
				<OptionalLabels title='Global HTTP Headers' />
				<Controller
					control={control}
					name='globalHeaders'
					rules={{ validate: (value)=> validateRawTextFormat(value) }}
					render={({ field }) => (
						<TextField
							{...field}
							fullWidth
							multiline
							rows={6}
							variant='outlined'
							error={!!errors.globalHeaders}
							helperText={errors.globalHeaders?.message}
							placeholder='X-Tenant-ID=acme-software-inc&#10;Accept-Language=en-US,en;q=0.9'
							slotProps={{
								input: {
									sx: { fontFamily: "monospace", fontSize: "0.875rem" },
								},
							}}
						/>
					)}
				/>
				{!errors.globalHeaders && (
					<Typography variant='body2' sx={{ mt: 1 }} color='secondary'>
						Injected into every HTTP request sent to your test environment.
						Useful for tenancy, localization, or cross-cutting metadata.
					</Typography>
				)}
			</Grid>
		</Grid>
	);
};

export default VariableEnvironmentSettingTab;

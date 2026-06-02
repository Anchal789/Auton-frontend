import { FunctionComponent } from "react";
import {
	Control,
	Controller,
	FieldErrors,
	UseFormGetValues,
	UseFormWatch,
} from "react-hook-form";
import { ProjectEnvironmentVariableType } from "../../../types/EnvironmentVariables";
import { Grid } from "@mui/material";
import { OptionalLabels, RequiredLabels } from "../../../ui/Labels";
import TextField from "../../../components/TextField";
import Select from "../../../components/Select";
import {
	environmentAuthTypeOptions,
	URL_REGEX,
	validateRawTextFormat,
} from "../../../constants/environment-constants";
import Switch from "../../../components/Switch";
import Typography from "../../../components/Typography";

const AuthenticationEnvironmentSettingTab: FunctionComponent<{
	control: Control<
		Partial<ProjectEnvironmentVariableType>,
		unknown,
		Partial<ProjectEnvironmentVariableType>
	>;
	errors: FieldErrors<Partial<ProjectEnvironmentVariableType>>;
	watch: UseFormWatch<Partial<ProjectEnvironmentVariableType>>;
}> = ({ control, errors, watch }) => {
	return (
		<Grid container spacing={4}>
			<Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
				<OptionalLabels
					title='Authentication Method'
					explanation='Select how requests should be authorized (e.g., None, Bearer Token, Basic Auth)'
				/>
				<Controller
					control={control}
					name='authConfig.authType'
					render={({ field }) => (
						<Select
							{...field}
							options={environmentAuthTypeOptions}
							onChange={(event) => field.onChange(event.target.value)}
							displayEmpty
							size='small'
							sx={{ maxWidth: "50%" }}
						/>
					)}
				/>
			</Grid>
			{watch("authConfig.authType") !== 0 && (
				<>
					<Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
						<OptionalLabels
							title='Use Static Token'
							explanation='Enable if you want to paste a long-lived token manually instead of fetching one dynamically.'
						/>
						<Controller
							control={control}
							name='authConfig.hasStaticToken'
							render={({ field }) => (
								<Switch
									{...field}
									onChange={(event) => field.onChange(event.target.checked)}
								/>
							)}
						/>
					</Grid>
					{!watch("authConfig.hasStaticToken") && (
						<>
							<Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
								<RequiredLabels
									title='Login API URL'
									explanation='The endpoint system will hit to generate a fresh token before running tests.'
								/>
								<Controller
									control={control}
									name='authConfig.loginEndpoint'
									rules={{
										required: "Login API URL is required",
										validate: (value) => {
											if (value) {
												if (!URL_REGEX.test(value))
													return "Please enter a valid absolute HTTP/HTTPS URL.";
											}
											return true;
										},
									}}
									render={({ field }) => (
										<TextField
											{...field}
											fullWidth
											error={!!errors?.authConfig?.loginEndpoint}
											helperText={errors?.authConfig?.loginEndpoint?.message}
											placeholder='https://api.example.com/v1/auth/login'
										/>
									)}
								/>
							</Grid>
							<Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
								<OptionalLabels
									title='Requires Login Credentials'
									explanation='Enable if the login endpoint requires a username and password payload.'
								/>
								<Controller
									control={control}
									name='authConfig.hasCredentials'
									render={({ field }) => (
										<Switch
											{...field}
											onChange={(event) => field.onChange(event.target.checked)}
										/>
									)}
								/>
							</Grid>
							{watch("authConfig.hasCredentials") && (
								<>
									<Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
										<RequiredLabels
											title='Login username'
											explanation='The username to use when logging in.'
										/>
										<Controller
											control={control}
											name='authConfig.username'
											rules={{
												required: "Login username is required",
											}}
											render={({ field }) => (
												<TextField
													{...field}
													fullWidth
													error={!!errors?.authConfig?.username}
													helperText={
														errors?.authConfig?.username?.message
													}
													placeholder="admin"
												/>
											)}
										/>
									</Grid>
									<Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
										<RequiredLabels
											title='Login password'
											explanation='The password to use when logging in.'
										/>
										<Controller
											control={control}
											name='authConfig.password'
											rules={{
												required: "Login username is required",
											}}
											render={({ field }) => (
												<TextField
													{...field}
													fullWidth
													error={!!errors?.authConfig?.username}
													helperText={
														errors?.authConfig?.username?.message
													}
													placeholder="admin"
												/>
											)}
										/>
									</Grid>
								</>
							)}
						</>
					)}
					<Grid size={12}>
						<OptionalLabels title='Custom Auth Headers' />
						<Controller
							control={control}
							name='authConfig.customHeaders'
							rules={{ validate: (value) => validateRawTextFormat(value) }}
							render={({ field }) => (
								<TextField
									{...field}
									fullWidth
									multiline
									rows={6}
									variant='outlined'
									error={!!errors.variables}
									helperText={errors.variables?.message}
									placeholder='X-App-Version=1.0.4&#10;X-Client-Type=QAEngine&#10;Authorization=Basic dXNlcm5hbWU6cGFzc3dvcmQ==&#10;# Add one key=value pair per line'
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
								Extra headers specifically required just for the login endpoint
								request.
							</Typography>
						)}
					</Grid>
				</>
			)}
		</Grid>
	);
};

export default AuthenticationEnvironmentSettingTab;

// Authentication Settings (authConfig)
// authType

// Label: Authentication Method

// Helper Text: Select how requests should be authorized (e.g., None, Bearer Token, Basic Auth).

// loginEndpoint

// Label: Login API URL

// Helper Text: The endpoint QAsist will hit to generate a fresh token before running tests.

// tokenPath

// Label: Access Token JSON Path

// Helper Text: The path to extract the token from the login response body (e.g., data.auth.accessToken).

// refreshTokenPath

// Label: Refresh Token JSON Path

// Helper Text: The path to extract the refresh token from the login response body.

// headerName

// Label: Auth Header Name

// Helper Text: The HTTP header key used to send the token (defaults to Authorization).

// prefix

// Label: Token Prefix

// Helper Text: Text prepended to the token (e.g., Bearer ). Make sure to include any necessary spaces.

// hasStaticToken

// Label: Use Static Token (Use a Switch/Checkbox)

// Helper Text: Enable if you want to paste a long-lived token manually instead of fetching one dynamically.

// hasCredentials

// Label: Requires Login Credentials (Use a Switch/Checkbox)

// Helper Text: Enable if the login endpoint requires a username and password payload.

// ### 1. Recommended UI Ordering & Layout Strategy

// When configuring authentication, asking for all fields at once creates visual chaos. Instead, organize them chronologically based on dependencies.

// Use conditional rendering: **Only show inputs if they are required for the selected `authType`.**

// ---

// ```
// [ Step 1: Select Core Type ]
// └── 🔘 Authentication Method (authType)

// [ Step 2: Determine Strategy ]
// ├── If authType == 0 (None)  -> Show nothing else.
// └── For all other authTypes  -> Show:
//                                  ├── 🔘 Use Static Token? (hasStaticToken)
//                                  └── 🔘 Custom Auth Headers (customHeaders)

// [ Step 3: Conditional Fields based on Strategy ]

//    IF hasStaticToken is TRUE (Static Path)
//    └── ⌨️ Token Prefix (prefix) [Only if authType is Bearer, ApiKey, or Custom]
//        *(Note: Basic & OAuth2 have fixed standard formats; custom header injection handles ApiKey)*

//    IF hasStaticToken is FALSE (Dynamic Path)
//    ├── ⌨️ Login API URL (loginEndpoint)
//    ├── 🔘 Requires Login Credentials? (hasCredentials)
//    ├── ⌨️ Access Token JSON Path (tokenPath)
//    └── ⌨️ Refresh Token JSON Path (refreshTokenPath)

// [ Step 4: Advanced Defaults Override ]
// ├── ⌨️ Auth Header Name (headerName)
// └── ⌨️ Token Prefix (prefix) [If dynamic or custom]

// ```

// ---

// ### 2. Validation Rules, Placeholders, and Hardest Inputs

// Here is the comprehensive structural matrix for your validation layer. Use these properties inside your `react-hook-form` `Controller` rules or your validation schema.

// | Field Name (`authConfig.*`) | Placeholder | Validation Condition (When to validate) | Validation Rule / Error Message | Hardest Input Example |
// | --- | --- | --- | --- | --- |
// | **`authType`** | *(Select Dropdown)* | **Always Required** | Must be one of the enumerated integers (`0, 1, 3, 4, 5, 6`). | `6` (Custom) |
// | **`hasStaticToken`** | *(Boolean Switch)* | **Always Required** | Defaults to `false`. | `true` |
// | **`hasCredentials`** | *(Boolean Switch)* | Only visible if `hasStaticToken === false` | Defaults to `false`. | `true` |
// | **`loginEndpoint`** | `[https://api.example.com/v1/auth/login](https://api.example.com/v1/auth/login)` | **Required** ONLY if `authType > 0` AND `hasStaticToken === false`. | Must be a valid absolute URL syntax. *Error:* `"Please enter a valid absolute HTTP/HTTPS URL."` | `https://internal-gateway:8443/oauth/token?tenant=prod_cluster_01` |
// | **`tokenPath`** | `data.accessToken` or `token` | **Required** ONLY if `authType > 0` AND `hasStaticToken === false`. | Alphanumeric characters separated by dots. Cannot start/end with dot.*Error:* `"Invalid JSON path format (e.g., data.result.token)."` | `data.auth.session.tokens[0].value` |
// | **`refreshTokenPath`** | `data.refreshToken` | **Optional**. Only visible if `hasStaticToken === false`. | Same dot-notation format pattern as `tokenPath` if value exists. | `data.auth.session.refresh_token` |
// | **`headerName`** | `Authorization` | **Optional**. (Defaults to `Authorization` in backend). | Valid HTTP Header Token syntax (No spaces, no control characters, alphanumeric and hyphens only). *Error:* `"Invalid header name format."` | `X-QAsist-Platform-Authorization` |
// | **`prefix`** | `Bearer ` | **Optional**. | Standard string format. *Crucial rule:* Do not clear trailing white spaces dynamically if the user explicitly added a space at the end. | `Token key=` |
// | **`customHeaders`** | `X-App-Version=1.0.4&#10;X-Client-Type=QAEngine` | **Optional**. | Pass through your custom string multi-line verification rule: `validateRawTextFormat`. | `Authorization=Basic dXNlcg==`*(Ends with equal signs)* |

// ---

// ### 3. Comprehensive Regex & Custom Rules for React

// Add these validation routines directly to your validation registry or your component utilities block to secure clean frontend telemetry:

// ```typescript
// // src/utils/authValidation.ts

// // Validates standard absolute URLs
// export const URL_REGEX = /^https?:\/\/[^\s/$.?#].[^\s]*$/i;

// // Validates structured object dot-notation paths (e.g. data.auth.token)
// export const JSON_PATH_REGEX = /^[a-zA-Z_][a-zA-Z0-9_]*(\.[a-zA-Z_][a-zA-Z0-9_]*)*$/;

// // Validates compliant HTTP spec header keys
// export const HTTP_HEADER_NAME_REGEX = /^[A-Za-z0-9_-]+$/;

// /**
//  * Validates dynamic login URL rules
//  */
// export const validateLoginEndpoint = (value: string | undefined, hasStatic: boolean, type: number) => {
// 	if (type === 0 || hasStatic) return true; // Bypass validation
// 	if (!value || value.trim() === "") return "Login API URL is required for dynamic token generation.";
// 	if (!URL_REGEX.test(value)) return "Please enter a valid absolute URL (e.g., https://api.com/login).";
// 	return true;
// };

// /**
//  * Validates internal object extraction paths
//  */
// export const validateTokenPath = (value: string | undefined, hasStatic: boolean, type: number) => {
// 	if (type === 0 || hasStatic) return true; // Bypass validation
// 	if (!value || value.trim() === "") return "Access token JSON extraction path is required.";
// 	if (!JSON_PATH_REGEX.test(value)) return "Invalid path syntax. Use dot notation formatting (e.g., data.token).";
// 	return true;
// };

// ```

// ---

// ### 4. Dynamic Token Handling: How it Works Under the Hood

// When a user opts for a dynamic token generation strategy (`hasStaticToken === false`), your system needs to programmatically capture authorization credentials.

// #### **If `hasCredentials === true**`

// Your execution runner will need access keys (like a username/password or client credentials). On the UI, you should reveal a secure encrypted sub-panel containing **Username/Client ID** and **Password/Client Secret** text fields.

// When executing tests, the system performs a pre-flight authentication sweep:

// ```
//                   ┌──────────────────────────────┐
//                   │ Target Test Execution Starts │
//                   └──────────────┬───────────────┘
//                                  │
//                      [ Is hasStaticToken True? ]
//                      ─────┬─────────────────┬─────
//                           │                 │
//                   (Yes)  ─┘                 └─  (No)
//                     ▼                                 ▼
//        ┌────────────────────────┐         ┌───────────────────────────────┐
//        │ Inject Static Token to │         │ Hit configured loginEndpoint  │
//        │   HTTP Request Head    │         │ passing credentials & headers │
//        └────────────────────────┘         └───────────────┬───────────────┘
//                                                           │
//                                              [ Receives JSON Response ]
//                                                           │
//                                                           ▼
//                                           ┌───────────────────────────────┐
//                                           │ Extract dynamic token key via │
//                                           │     tokenPath expression      │
//                                           └───────────────┬───────────────┘
//                                                           │
//                                                           ▼
//                                           ┌───────────────────────────────┐
//                                           │ Map live token value into the │
//                                           │ headerName using token prefix │
//                                           └───────────────────────────────┘

// ```

// This workflow ensures your test execution layers remain fully decoupled from hardcoded authorization protocols, scaling across all chosen environments seamlessly.

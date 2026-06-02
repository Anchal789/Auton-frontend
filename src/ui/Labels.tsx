import { FunctionComponent, ReactNode } from "react";
import Typography from "../components/Typography";
import RequiredMark from "./RequiredMark";
import { Tooltip } from "@mui/material";
import { InfoOutlined } from "@mui/icons-material";

export const RequiredLabels: FunctionComponent<{
	title: string | ReactNode;
	explanation?: string | ReactNode;
}> = ({ title, explanation }) => (
	<Typography sx={{ mb: 0.5 }}>
		{title} <RequiredMark />
		{explanation && (
			<Tooltip title={explanation}>
				<InfoOutlined sx={{ fontSize: 20, ml: 0.5 }} />
			</Tooltip>
		)}
	</Typography>
);

export const OptionalLabels: FunctionComponent<{
	title: string | ReactNode;
	explanation?: string | ReactNode;
}> = ({ title, explanation }) => (
	<Typography sx={{ mb: 0.5 }}>
		{title}{" "}
		{explanation && (
			<Tooltip title={explanation}>
				<InfoOutlined sx={{ fontSize: 20, ml: 0.5 }} />
			</Tooltip>
		)}
	</Typography>
);

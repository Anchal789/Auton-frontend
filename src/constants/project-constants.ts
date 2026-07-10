import type { CreateProjectRequest } from "../types/Projects";

/** Maps backend ProjectStatus enum integer to display label */
export const ProjectStatusConstant: Record<number, string> = {
	1: "Planning",
	2: "Active",
	3: "On Hold",
	4: "Completed",
	5: "Cancelled",
};

/** Reverse lookup: display label → enum integer */
export const ProjectStatusByLabel: Record<string, number> = Object.fromEntries(
	Object.entries(ProjectStatusConstant).map(([k, v]) => [v, Number(k)]),
);

export const defaultValuesForProjectCreation: Partial<CreateProjectRequest> = {
	name: "",
	description: "",
	startDate: null,
	endDate: null,
	code: "",
	status: 2, // Active
};

import { ProjectType } from "../types/Projects";

export const ProjectStatusConstant: {
    [key: number]: string
} = {
    1: "Planning",
    2: "Active",
    3: "On hold",
    4: "Completed",
    5: "Cancelled",
}

export const defaultValuesForProjectCreation: Partial<ProjectType> = {
	name: "",
	description: "",
	startDate: null,
	endDate: null,
    code: "",
    status: ProjectStatusConstant[2],
};

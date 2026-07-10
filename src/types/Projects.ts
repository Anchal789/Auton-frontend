import type { Dayjs } from "dayjs";

/** Matches backend ProjectDto */
export interface ProjectType {
	id: string;
	name: string;
	description: string;
	code: string;
	ownerId: string;
	ownerName: string;
	status: number; // ProjectStatus enum: 1=Planning,2=Active,3=OnHold,4=Completed,5=Cancelled
	startDate: string | Dayjs | null;
	endDate: string | Dayjs | null;
	isArchived: boolean;
	createdAt: string;
	updatedAt: string | null;
}

/** Matches backend CreateProjectRequestDto — ownerId is NOT sent (server reads from JWT) */
export interface CreateProjectRequest {
	name: string;
	description: string;
	code: string;
	startDate: string | null;
	endDate: string | null;
	status: number;
}

/** Matches backend UpdateProjectRequestDto */
export interface UpdateProjectRequest {
	name: string;
	description: string;
	status: number;
	startDate: string | null;
	endDate: string | null;
}

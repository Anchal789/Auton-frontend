import type { Dayjs } from "dayjs";

export interface ProjectType {
	id: string;
	name: string;
	description: string | null;
	code: string | null;
	ownerId: string;
	startDate: string | Dayjs | null;
	endDate: string | Dayjs | null;
	status: string;
	createdAt: Dayjs;
	updatedAt: Dayjs;
}

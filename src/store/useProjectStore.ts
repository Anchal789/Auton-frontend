import { create } from "zustand";
import type { ProjectType } from "../types/Projects";

interface ProjectStoreState {
	selectedProjectId: string | null;
	selectedProject: ProjectType | null;
	setSelectedProject: (project: ProjectType | null) => void;
	clearSelectedProject: () => void;
}

const STORAGE_KEY = "qasist_project";

const loadProjectId = (): string | null => {
	try {
		return localStorage.getItem(STORAGE_KEY);
	} catch {
		return null;
	}
};

export const useProjectStore = create<ProjectStoreState>((set) => ({
	selectedProjectId: loadProjectId(),
	selectedProject: null,

	setSelectedProject: (project) => {
		try {
			if (project) {
				localStorage.setItem(STORAGE_KEY, project.id);
			} else {
				localStorage.removeItem(STORAGE_KEY);
			}
		} catch {
			// ignore storage errors
		}
		set({
			selectedProjectId: project?.id ?? null,
			selectedProject: project,
		});
	},

	clearSelectedProject: () => {
		try {
			localStorage.removeItem(STORAGE_KEY);
		} catch {
			// ignore
		}
		set({ selectedProjectId: null, selectedProject: null });
	},
}));

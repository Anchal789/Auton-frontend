import { useToastStore } from "../store/useToast";

export const toast = {
	success: (msg: string) => useToastStore.getState().show(msg, "success"),

	error: (msg: string) => useToastStore.getState().show(msg, "error"),

	warning: (msg: string) => useToastStore.getState().show(msg, "warning"),

	info: (msg: string) => useToastStore.getState().show(msg, "info"),
};

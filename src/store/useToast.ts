import { create } from "zustand";
import { ToastState } from "../types/common";

export const useToastStore = create<ToastState>((set) => ({
	open: false,
	message: "",
	type: "info",

	show: (message, type) =>
		set({
			open: true,
			message,
			type,
		}),

	close: () =>
		set({
			open: false,
		}),
}));

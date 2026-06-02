import { DialogProps } from "@mui/material";
import { ReactNode } from "react";

export interface ModalProps
	extends Omit<
		DialogProps,
		"title" | "open" | "onClose" | "TransitionComponent"
	> {
	open: boolean;
	onClose: () => void;
	title?: ReactNode;
	subtitle?: string;
	icon?: ReactNode;
	actions?: ReactNode;
	children: ReactNode;
	size?: ModalSize;
	hideCloseButton?: boolean;
	disableClose?: boolean;
	noPadding?: boolean;
	accentColor?: string;
}

export type ModalSize = "xs" | "sm" | "md" | "lg" | "xl";
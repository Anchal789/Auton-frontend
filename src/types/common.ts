import type {
	InfiniteData,
	UseInfiniteQueryOptions,
	UseMutationOptions,
	UseQueryOptions,
} from "@tanstack/react-query";
import type { DatePickerProps } from "@mui/x-date-pickers/DatePicker";
import type { ReactNode } from "react";
import type {
	SxProps,
	TextFieldProps,
	TabsProps,
	SwitchProps,
	SelectProps,
} from "@mui/material";
import { Theme } from "@mui/material/styles";

export interface UseAppQueryProps<TData> {
	queryKey: unknown[];
	url: string;
	params?: Record<string, unknown>;
	options?: Omit<
		UseQueryOptions<TData, APIResponseError, TData>,
		"queryKey" | "queryFn"
	>;
}

export type UseAppInfiniteQueryProps<T> = {
	queryKey: readonly unknown[];
	url: string;
	params?: Record<string, unknown>;
	options?: Omit<
		UseInfiniteQueryOptions<
			ApiResponse<T>,
			APIResponseError,
			InfiniteData<ApiResponse<T>>,
			readonly unknown[]
		>,
		"queryKey" | "queryFn" | "initialPageParam" | "getNextPageParam"
	>;
};

export interface MutationVariables {
	url: string;
	payload?: unknown;
	params?: Record<string, unknown>;
	baseUrl?: string;
}

export interface UseAppMutationProps<TData, TVariables = MutationVariables> {
	options?: UseMutationOptions<TData, APIResponseError, TVariables>;
}

export interface ApiResponse<T> {
	success: boolean;
	message: string;
	data: T;
	errors: Array<string>;
	correlationId: string;
	timestamp: string;
}

export interface APIResponseError {
	status_code: number;
	status_message: string;
	success: boolean;
}

export interface CustomDatePickerProps extends DatePickerProps {
	error?: boolean;
	helperText?: ReactNode;
	textFieldProps?: TextFieldProps;
	className?: string;
	sx?: SxProps<Theme>;
}

export interface SessionDataType {
	refreshToken: string;
	accessToken: string;
	expiresAt: string;
	createdAt: number;
}

export type ToastType = "success" | "error" | "warning" | "info";

export type ToastState = {
	open: boolean;
	message: string;
	type: ToastType;
	show: (message: string, type: ToastType) => void;
	close: () => void;
};

export interface TabOption {
	label: ReactNode;
	value: string | number;
	disabled?: boolean;
	count?: ReactNode;
}

export interface CustomTabsProps extends Omit<TabsProps, "children"> {
	options: TabOption[];
}

export interface MuiSwitchProps extends SwitchProps {
	label?: string;
}

export interface SelectOption {
	label: ReactNode;
	value: string | number;
	disabled?: boolean;
}

export interface CustomSelectProps extends Omit<SelectProps, "children"> {
	label?: string;
	options: SelectOption[];
	fullWidth?: boolean;
}

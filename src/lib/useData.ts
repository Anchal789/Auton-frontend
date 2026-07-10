import { useMutation, useQuery } from "@tanstack/react-query";
import type {
	ApiResponse,
	APIResponseError,
	MutationVariables,
	UseAppMutationProps,
	UseAppQueryProps,
} from "../types/common";
import { deleteData, fetchData, postData, putData } from "./apiFn";

export const useData = <T>({
	queryKey,
	url,
	params,
	options,
}: UseAppQueryProps<T>) => {
	return useQuery<T, APIResponseError>({
		queryKey,
		queryFn: async () => {
			const response = await fetchData<T>({ url, params });
			return response;
		},
		...options,
	});
};

export const useMutateData = <TData>({
	options,
}: UseAppMutationProps<ApiResponse<TData>> = {}) => {
	return useMutation<ApiResponse<TData>, APIResponseError, MutationVariables>({
		mutationFn: async ({ url, payload, params, baseUrl }) => {
			const response = await postData<ApiResponse<TData>>({ url, payload, params, baseUrl });
			return response;
		},
		...options,
	});
};

export const useUpdateData = <TData>({
	options,
}: UseAppMutationProps<ApiResponse<TData>> = {}) => {
	return useMutation<ApiResponse<TData>, APIResponseError, MutationVariables>({
		mutationFn: async ({ url, payload, params, baseUrl }) => {
			const response = await putData<ApiResponse<TData>>({ url, payload, params, baseUrl });
			return response;
		},
		...options,
	});
};

export const useDeleteData = <TData>({
	options,
}: UseAppMutationProps<TData> = {}) => {
	return useMutation<TData, APIResponseError, MutationVariables>({
		mutationFn: async ({ url, params, baseUrl }) => {
			const response = await deleteData<TData>({ url, params, baseUrl });
			return response;
		},
		...options,
	});
};

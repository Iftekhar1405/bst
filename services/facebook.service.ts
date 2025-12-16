import { useMutation, useQuery, type MutationOptions, type UseQueryResult } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { client } from "./service.client";
import type { FacebookForm } from "~/components/leads/facebook/utils";

export const useGetSavedForms = (enabled = true): UseQueryResult<FacebookForm[], AxiosError> => {
    return useQuery({
        queryKey: ["facebook", "saved", "forms"],
        queryFn: () => client.facebook<any[]>("GET", {}, "saved-forms"),
        enabled,
    });
};

export const useFormFieldMapping = (options?: MutationOptions<unknown, AxiosError, { formId: string, mappings: Record<string, string> }>) => {
    return useMutation({
        mutationFn: ({ formId, mappings }: { formId: string, mappings: Record<string, string> }) => {
            return client.facebook("POST", { data: { mappings } }, `form-field-map/${formId}`);
        },
        ...options,
    });
};

export const useFormResync = (options?: MutationOptions<unknown, AxiosError>) => {
    return useMutation({
        mutationFn: () => {
            return client.facebook("POST", {}, `forms`);
        },
        ...options,
    });
};
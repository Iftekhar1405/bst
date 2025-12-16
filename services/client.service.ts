import { useMutation, useQuery, type MutationOptions, type UseMutationResult, type UseQueryResult } from "@tanstack/react-query"
import type { AxiosError } from "axios"
import { client } from "./service.client"

export const useCreateClient = (options: MutationOptions) => {
    return useMutation<unknown, Error, any, unknown>({
        mutationFn: (data) => {
            if (data.id) {
                return client.clients("PUT", {
                    data
                }, data.id)
            } else {
                return client.clients("POST", {
                    data
                })
            }
        },
        ...options
    })
}

export const useGetClients = (payload: any, pathParams?: any, enabled = true) => {
    return useQuery<unknown, Error, any, unknown[]>({
        queryKey: ["clients", 'paginated', "all", pathParams, ...(payload ? Object.entries(payload) : [])],
        queryFn: () => {
            return client.clients("GET", {
                query: payload
            }, pathParams)
        },
        enabled,
        refetchOnMount: true

    })
}

export const getVendorClients = (query: any = {}, pathParams?: string, enabled = true) => {
    return useQuery<unknown, Error, any, unknown[]>({
        queryKey: ["clients", "vendor", pathParams],
        queryFn: () => {
            return client.clients("GET", { query }, `vendor/${pathParams}`)
        },
        enabled,
        refetchOnMount: true
    })
}

export const getAllClients = (pathParams?: string, enabled = true) => {
    return useQuery<unknown, Error, any, unknown[]>({
        queryKey: ["clients", "all", pathParams],
        queryFn: () => {
            return client.clients("GET", {}, 'all')
        },
        enabled,
        refetchOnMount: true
    })
}


type DashboardCount = {
    count: number
}
export const useGetClientDashboardCount = (
): UseQueryResult<DashboardCount, AxiosError> => {
    return useQuery({
        queryKey: ["get total client"],
        queryFn: async () => {
            return client.clients<DashboardCount>("GET", {}, 'dashboard-count');
        },
    });
};

export const useGetVendorsClientDashboardCount = (
    query: { vendorId?: string, salesPerson?: string }
): UseQueryResult<DashboardCount, AxiosError> => {
    return useQuery({
        queryKey: ["get total vendor client"],
        queryFn: async () => {
            return client.clients<DashboardCount>("GET", { query }, 'vendor-dashboard-count');
        },
    });
};

export const useAssignSalesPersonToClient = (config: MutationOptions<any, Error, any>,): UseMutationResult<any, Error, any> => {
    return useMutation({
        ...config,
        mutationFn: (data): any => {
            return client.clients("PUT", {
                data
            }, 'assign-salesperson')
        },
    })
}

import { useMutation, useQuery, useQueryClient, type MutationOptions } from "@tanstack/react-query";
import { client } from "./service.client";


export const useAuthMutation = (config: MutationOptions<unknown, Error, any, unknown>) => {
    return useMutation({
        mutationFn: async (payload) => {
            const activeAccount = localStorage.getItem('activeAccount')
            return await client.auth("POST", {
                data: {...payload, activeAccount},
            })            
        },
        ...config
    })
}

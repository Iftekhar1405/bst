import { useMutation, useQuery, type MutationOptions, type UseQueryResult } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { client } from "./service.client";
import type { ActivityType } from "~/components/leads/activity-dialog";

export interface Lead {
    _id: string;
    name: string;
    phoneNumber: string;
    email?: string;
    status: 'new' | 'contacted' | 'converted' | 'lost';
    firstSource: 'website' | 'facebook' | 'indiaMart' | 'myOperator';
    latestSources: string[];
    currentStage: string;
    leadQuality?: 'veryWeak' | 'weak' | 'medium' | 'strong' | 'veryStrong';
    priority?: 'verLow' | 'low' | 'medium' | 'high' | 'verHigh';
    assignedTo?: any;
    description?: string;
    address?: any;
    createdAt: string;
    updatedAt: string;
    leadType: string
    monthlyBill?: number;
}

export interface Activity {
    _id: string;
    leadId: string;
    activityType: ActivityType;
    subject: string;
    description?: string;
    prevStage?: string;
    newStage?: string;
    performedBy?: any;
    createdAt: string;
}

export interface Followup {
    _id: string;
    leadId: string;
    type: 'call' | 'email' | 'meeting';
    dueDate: string;
    priority: 'low' | 'medium' | 'high';
    notes?: string;
    isCompleted: boolean;
    completedAt?: string;
    createdAt: string;
}

export interface Note {
    _id: string;
    leadId: string;
    category: string;
    content: string;
    createdBy?: any;
    createdAt: string;
}

export interface DashboardStats {
    totalLeads: number;
    activeLeads: number;
    convertedLeads: number;
    conversionRate: number;
}

export interface FollowUpAlerts {
    dueToday: number;
    overdue: number;
}

// Get all leads with filters and pagination
export const useGetAllLeads = (query: {
    search?: string;
    status?: string;
    source?: string;
    assignedTo?: string;
    stage?: string;
    leadType?: string;
    createdAtFrom?: string;
    createdAtTo?: string;
    lastUpdatedFrom?: string;
    lastUpdatedTo?: string;
    pendingFollowup?: boolean;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}, enabled = true): UseQueryResult<{
    leads: Lead[];
    total: number;
    page: number;
    totalPages: number;
}, AxiosError> => {
    return useQuery({
        queryKey: ["leads", "all", query],
        queryFn: () => client.leads<{
            leads: Lead[];
            total: number;
            page: number;
            totalPages: number;
        }>("GET", { query }, "all"),
        enabled,
        refetchOnMount: true,
    });
};

// Get single lead by ID
export const useGetLeadById = (id: string, enabled = true): UseQueryResult<Lead & {
    activities: Activity[];
    followups: Followup[];
    notes: Note[];
    sourceDetails: any;
}, AxiosError> => {
    return useQuery({
        queryKey: ["leads", id],
        queryFn: () => client.leads<Lead & {
            activities: Activity[];
            followups: Followup[];
            notes: Note[];
            sourceDetails: any;
        }>("GET", {}, id),
        enabled: enabled && !!id,
        refetchOnMount: true,
    });
};

// Create or update lead
export const useCreateLead = (options?: MutationOptions<unknown, AxiosError, any>) => {
    return useMutation({
        mutationFn: (data: any) => {
            if (data._id) {
                return client.leads("PUT", { data }, data._id);
            } else {
                return client.leads("POST", { data });
            }
        },
        ...options,
    });
};

// Update lead
export const useUpdateLead = (options?: MutationOptions<unknown, AxiosError, { id: string; data: any }>) => {
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: any }) => {
            return client.leads("PUT", { data }, id);
        },
        ...options,
    });
};

// Soft delete lead
export const useDeleteLead = (options?: MutationOptions<unknown, AxiosError, string>) => {
    return useMutation({
        mutationFn: (id: string) => {
            return client.leads("DELETE", {}, id);
        },
        ...options,
    });
};

// Check duplicate
export const useCheckDuplicate = (phoneNumber?: string, email?: string, enabled = false): UseQueryResult<Lead[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", "duplicate", phoneNumber, email],
        queryFn: () => client.leads<Lead[]>("GET", { query: { phoneNumber, email } }, "duplicate"),
        enabled: enabled && (!!phoneNumber || !!email),
    });
};

// Update lead stage
export const useUpdateLeadStage = (options?: MutationOptions<unknown, AxiosError, { id: string; stage: string; notes?: string }>) => {
    return useMutation({
        mutationFn: ({ id, stage, notes }: { id: string; stage: string; notes?: string }) => {
            return client.leads("PUT", { data: { stage, notes } }, `${id}/stage`);
        },
        ...options,
    });
};

// Activities
export const useGetLeadActivities = (leadId: string, enabled = true): UseQueryResult<Activity[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", leadId, "activities"],
        queryFn: () => client.leads<Activity[]>("GET", {}, `${leadId}/activities`),
        enabled: enabled && !!leadId,
    });
};

export const useCreateActivity = (options?: MutationOptions<unknown, AxiosError, { leadId: string; data: any }>) => {
    return useMutation({
        mutationFn: ({ leadId, data }: { leadId: string; data: any }) => {
            return client.leads("POST", { data }, `${leadId}/activities`);
        },
        ...options,
    });
};

export const useUpdateActivity = (options?: MutationOptions<unknown, AxiosError, { id: string; data: any }>) => {
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: any }) => {
            return client.leads("PUT", { data }, `activities/${id}`);
        },
        ...options,
    });
};

export const useDeleteActivity = (options?: MutationOptions<unknown, AxiosError, string>) => {
    return useMutation({
        mutationFn: (id: string) => {
            return client.leads("DELETE", {}, `activities/${id}`);
        },
        ...options,
    });
};

// Followups
export const useGetLeadFollowups = (leadId: string, enabled = true): UseQueryResult<Followup[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", leadId, "followups"],
        queryFn: () => client.leads<Followup[]>("GET", {}, `${leadId}/followups`),
        enabled: enabled && !!leadId,
    });
};

export const useCreateFollowup = (options?: MutationOptions<unknown, AxiosError, { leadId: string; data: any }>) => {
    return useMutation({
        mutationFn: ({ leadId, data }: { leadId: string; data: any }) => {
            return client.leads("POST", { data }, `${leadId}/followups`);
        },
        ...options,
    });
};

export const useUpdateFollowup = (options?: MutationOptions<unknown, AxiosError, { id: string; data: any }>) => {
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: any }) => {
            return client.leads("PUT", { data }, `followups/${id}`);
        },
        ...options,
    });
};

export const useDeleteFollowup = (options?: MutationOptions<unknown, AxiosError, string>) => {
    return useMutation({
        mutationFn: (id: string) => {
            return client.leads("DELETE", {}, `followups/${id}`);
        },
        ...options,
    });
};

export const useGetDueFollowups = (userId?: string, enabled = true): UseQueryResult<Followup[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", "followups", "due", userId],
        queryFn: () => client.leads<Followup[]>("GET", { query: { userId } }, "followups/due"),
        enabled: enabled,
    });
};

export const useGetOverdueFollowups = (userId?: string, enabled = true): UseQueryResult<Followup[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", "followups", "overdue", userId],
        queryFn: () => client.leads<Followup[]>("GET", { query: { userId } }, "followups/overdue"),
        enabled: enabled,
    });
};

// Notes
export const useGetLeadNotes = (leadId: string, enabled = true): UseQueryResult<Note[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", leadId, "notes"],
        queryFn: () => client.leads<Note[]>("GET", {}, `${leadId}/notes`),
        enabled: enabled && !!leadId,
    });
};

export const useCreateNote = (options?: MutationOptions<unknown, AxiosError, { leadId: string; data: any }>) => {
    return useMutation({
        mutationFn: ({ leadId, data }: { leadId: string; data: any }) => {
            return client.leads("POST", { data }, `${leadId}/notes`);
        },
        ...options,
    });
};

export const useUpdateNote = (options?: MutationOptions<unknown, AxiosError, { id: string; data: any }>) => {
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: any }) => {
            return client.leads("PUT", { data }, `notes/${id}`);
        },
        ...options,
    });
};

export const useDeleteNote = (options?: MutationOptions<unknown, AxiosError, string>) => {
    return useMutation({
        mutationFn: (id: string) => {
            return client.leads("DELETE", {}, `notes/${id}`);
        },
        ...options,
    });
};

// Dashboard
export const useGetDashboardStats = (enabled = true): UseQueryResult<DashboardStats, AxiosError> => {
    return useQuery({
        queryKey: ["leads", "dashboard", "stats"],
        queryFn: () => client.leads<DashboardStats>("GET", {}, "dashboard/stats"),
        enabled,
        refetchInterval: 30000, // Auto refresh every 30 seconds
    });
};

export const useGetRecentActivity = (enabled = true): UseQueryResult<Activity[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", "dashboard", "recent-activity"],
        queryFn: () => client.leads<Activity[]>("GET", {}, "dashboard/recent-activity"),
        enabled,
        refetchInterval: 30000,
    });
};

export const useGetFollowUpAlerts = (userId?: string, enabled = true): UseQueryResult<FollowUpAlerts, AxiosError> => {
    return useQuery({
        queryKey: ["leads", "dashboard", "followup-alerts", userId],
        queryFn: () => client.leads<FollowUpAlerts>("GET", { query: { userId } }, "dashboard/follow-up-alerts"),
        enabled: enabled,
        refetchInterval: 30000,
    });
};

export const useGetLeadsByStage = (enabled = true): UseQueryResult<any[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", "dashboard", "by-stage"],
        queryFn: () => client.leads<any[]>("GET", {}, "dashboard/leads-by-stage"),
        enabled,
    });
};

export const useGetLeadsBySource = (enabled = true): UseQueryResult<any[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", "dashboard", "by-source"],
        queryFn: () => client.leads<any[]>("GET", {}, "dashboard/leads-by-source"),
        enabled,
    });
};

// Convert lead
export const useConvertLead = (options?: MutationOptions<unknown, AxiosError, { id: string; data: { convertTo: 'client' | 'vendor' } }>) => {
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: { convertTo: 'client' | 'vendor' } }) => {
            return client.leads("POST", { data }, `${id}/convert`);
        },
        ...options,
    });
};

// Bulk import
export const useBulkImportLeads = (options?: MutationOptions<unknown, AxiosError, FormData>) => {
    return useMutation({
        mutationFn: (formData: FormData) => {
            return client.leads("POST", {
                data: formData,
                config: {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            }, "bulk-import");
        },
        ...options,
    });
};

// Export leads
export const useExportLeads = (options?: MutationOptions<unknown, AxiosError, any>) => {
    return useMutation({
        mutationFn: (filters: any) => {
            return client.leads("GET", {
                query: filters,
                config: {
                    responseType: 'blob'
                }
            }, "export");
        },
        ...options,
    });
};

export const useCompleteFollowup = (options?: MutationOptions<unknown, AxiosError, { _id: string; data: any }>) => {
    return useMutation({
        mutationFn: ({ _id, data }: { _id: string; data: any }) => {
            return client.leads("PUT", { data }, `followups/complete/${_id}`);
        },
        ...options,
    });
};

// Team Performance
export const useGetTeamPerformance = (enabled = true): UseQueryResult<any[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", "dashboard", "team-performance"],
        queryFn: () => client.leads<any[]>("GET", {}, "dashboard/team-performance"),
        enabled,
    });
};

// Followup Statistics
export const useGetFollowupStatistics = (enabled = true): UseQueryResult<{ completed: number; pending: number; missed: number }, AxiosError> => {
    return useQuery({
        queryKey: ["leads", "dashboard", "followup-statistics"],
        queryFn: () => client.leads<{ completed: number; pending: number; missed: number }>("GET", {}, "dashboard/followup-statistics"),
        enabled,
    });
};

// Source Conversion Stats
export const useGetSourceConversionStats = (enabled = true): UseQueryResult<any[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", "dashboard", "source-conversion"],
        queryFn: () => client.leads<any[]>("GET", {}, "dashboard/source-conversion"),
        enabled,
    });
};

// Lead Assignment Configuration
export const useGetLeadAssignments = (enabled = true): UseQueryResult<any[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", "assignments"],
        queryFn: () => client.leads<any[]>("GET", {}, "assignments"),
        enabled,
    });
};

export const useCreateOrUpdateLeadAssignment = (options?: MutationOptions<unknown, AxiosError, any>) => {
    return useMutation({
        mutationFn: (data: any) => {
            return client.leads("POST", { data }, "assignments");
        },
        ...options,
    });
};

export const useDeleteLeadAssignment = (options?: MutationOptions<unknown, AxiosError, string>) => {
    return useMutation({
        mutationFn: (source: string) => {
            return client.leads("DELETE", {}, `assignments/${source}`);
        },
        ...options,
    });
};

// Get salespeople for assignment
export const useGetSalespeople = (enabled = true): UseQueryResult<any[], AxiosError> => {
    return useQuery({
        queryKey: ["leads", "salespeople"],
        queryFn: () => client.leads<any[]>("GET", {}, "salespeople"),
        enabled,
    });
};



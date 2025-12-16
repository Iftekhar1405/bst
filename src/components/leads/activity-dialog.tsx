import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCreateActivity } from 'services/lead.service';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '~/components/ui/dialog';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Textarea } from '~/components/ui/textarea';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '~/components/ui/form';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '~/components/ui/select';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';

export enum LeadStage {
    NEW = "New",
    CONTACTED = "Contacted",
    QUALIFIED = "Qualified",
    PROPOSAL_SENT = "Proposal Sent",
    NEGOTIATION = "Negotiation",
    CONVERTED = "Converted",
    LOST = "Lost",
    NOT_QUALIFIED = "Not Qualified",
    UNREACHABLE = "Unreachable",
    REOPENED = "Reopened",
    DORMANT = "Dormant"
}

export enum ActivityType {
    CALL_MADE = 'call_made',
    CALL_RECEIVED = 'call_received',
    WHATSAPP_MESSAGE = 'whatsapp_message',
    EMAIL_SENT = 'email_sent',
    MEETING_SCHEDULED = 'meeting_scheduled',
    MEETING_DONE = 'meeting_done',
    PROPOSAL_SENT = 'proposal_sent',
    FEEDBACK_RECEIVED = 'feedback_received',
    NEGOTIATION_DISCUSSION = 'negotiation_discussion',
    SAMPLE_SHARED = 'sample_shared',
    FOLLOW_UP_CREATED = 'follow_up_created',
    FOLLOW_UP_COMPLETED = 'follow_up_completed',
    FOLLOW_UP_MISSED = 'follow_up_missed',
    LEAD_CAPTURE = 'lead_capture',
    AUTO_LEAD_CAPTURE = 'auto_lead_capture',
    LEAD_REOPENED = 'lead_reopened',
    STAGE_CHANGED = 'stage_changed',
    LEAD_CONVERTED = 'lead_converted',
    LEAD_LOST = 'lead_lost',
    DOCUMENT_UPLOADED = 'document_uploaded',
    QUOTATION_APPROVED = 'quotation_approved',
    INVOICE_SENT = 'invoice_sent',
    FACEBOOK_LEAD_IMPORTED = 'facebook_lead_imported',
    INDIAMART_LEAD_IMPORTED = 'indiamart_lead_imported',
    GOOGLE_AD_LEAD_IMPORTED = 'google_ad_lead_imported',
    IVR_CALL_LOG = 'ivr_call_log',
    REFERRAL_LEAD_CREATED = 'referral_lead_created',
}


const activitySchema = z.object({
    activityType: z.enum(Object.values(ActivityType) as [string, ...string[]]),
    subject: z.string().min(1, 'Subject is required'),
    description: z.string().optional(),
    newStage: z.string().optional(),
});

type ActivityFormValues = z.infer<typeof activitySchema>;

interface ActivityDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    leadId: string;
}

export function ActivityDialog({ open, onOpenChange, leadId }: ActivityDialogProps) {
    const queryClient = useQueryClient();

    const form = useForm<ActivityFormValues>({
        resolver: zodResolver(activitySchema),
        defaultValues: {
            activityType: ActivityType.CALL_MADE,
            subject: '',
            description: '',
            newStage: '',
        },
    });

    const createMutation = useCreateActivity({
        onSuccess: () => {
            toast.success('Activity added successfully');
            queryClient.invalidateQueries({ queryKey: ['leads', leadId] });
            form.reset();
            onOpenChange(false);
        },
        onError: (error: any) => {
            toast.error(error?.message || 'Failed to add activity');
        },
    });

    const onSubmit = (data: ActivityFormValues) => {
        createMutation.mutate({ leadId, data });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Add Activity</DialogTitle>
                    <DialogDescription>
                        Record a new activity for this lead
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="activityType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Activity Type *</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {Object.entries(ActivityType).map(([key, value]) => <SelectItem value={value}>{key}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="subject"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Subject *</FormLabel>
                                    <FormControl>
                                        <Input {...field} placeholder="Enter activity subject" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="newStage"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Change Stage</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select new stage (optional)" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {Object.entries(LeadStage).map(([key, value]) => <SelectItem value={value}>{key}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Notes</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            {...field}
                                            placeholder="Enter activity details"
                                            rows={4}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="flex gap-2 justify-end">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={createMutation.isPending}>
                                {createMutation.isPending ? 'Adding...' : 'Add Activity'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}

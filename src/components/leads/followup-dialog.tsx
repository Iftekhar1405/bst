import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCreateFollowup } from 'services/lead.service';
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
import { Checkbox } from '~/components/ui/checkbox';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    FormDescription,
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

const followupSchema = z.object({
    type: z.enum(['call', 'email', 'meeting', 'whatsapp', 'proposal']),
    dueDate: z.string().min(1, 'Due date is required'),
    dueTime: z.string().optional(),
    priority: z.enum(['low', 'medium', 'high']),
    notes: z.string().optional(),
    sendReminder: z.boolean().optional(),
});

type FollowupFormValues = z.infer<typeof followupSchema>;

interface FollowupDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    leadId: string;
}

export function FollowupDialog({ open, onOpenChange, leadId }: FollowupDialogProps) {
    const queryClient = useQueryClient();

    const form = useForm<FollowupFormValues>({
        resolver: zodResolver(followupSchema),
        defaultValues: {
            type: 'call',
            dueDate: '',
            dueTime: '',
            priority: 'medium',
            notes: '',
            sendReminder: false,
        },
    });

    const createMutation = useCreateFollowup({
        onSuccess: () => {
            toast.success('Follow-up scheduled successfully');
            queryClient.invalidateQueries({ queryKey: ['leads', leadId] });
            form.reset();
            onOpenChange(false);
        },
        onError: (error: any) => {
            toast.error(error?.message || 'Failed to schedule follow-up');
        },
    });

    const onSubmit = (data: FollowupFormValues) => {
        createMutation.mutate({ leadId, data });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Schedule Follow-up</DialogTitle>
                    <DialogDescription>
                        Set a reminder to follow up with this lead
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Follow-up Type *</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="call">Call</SelectItem>
                                            <SelectItem value="whatsapp">WhatsApp</SelectItem>
                                            <SelectItem value="email">Email</SelectItem>
                                            <SelectItem value="meeting">Meeting</SelectItem>
                                            <SelectItem value="proposal">Proposal</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="dueDate"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Due Date *</FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            type="date"
                                            placeholder="Select date"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="dueTime"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Due Time (Optional)</FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            type="time"
                                            placeholder="Select time"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="priority"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Priority *</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select priority" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="low">Low</SelectItem>
                                            <SelectItem value="medium">Medium</SelectItem>
                                            <SelectItem value="high">High</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="notes"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Notes</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            {...field}
                                            placeholder="Enter follow-up notes"
                                            rows={3}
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
                                {createMutation.isPending ? 'Scheduling...' : 'Schedule Follow-up'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}

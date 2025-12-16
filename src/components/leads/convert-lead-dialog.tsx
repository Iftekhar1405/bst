import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useConvertLead } from 'services/lead.service';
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
import { useNavigate } from '@tanstack/react-router';

const convertSchema = z.object({
    convertTo: z.enum(['client', 'vendor']),
    createOrder: z.boolean().optional(),
    orderType: z.string().optional(),
    orderValue: z.string().optional(),
    conversionNotes: z.string().optional(),
});

type ConvertFormValues = z.infer<typeof convertSchema>;

interface ConvertLeadDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    leadId: string;
    leadName: string;
}

export function ConvertLeadDialog({ open, onOpenChange, leadId, leadName }: ConvertLeadDialogProps) {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const form = useForm<ConvertFormValues>({
        resolver: zodResolver(convertSchema),
        defaultValues: {
            convertTo: 'client',
            conversionNotes: '',
        },
    });

    const convertTo = form.watch('convertTo');

    const convertMutation = useConvertLead({
        onSuccess: () => {
            toast.success(`Lead converted to ${convertTo} successfully`);
            queryClient.invalidateQueries({ queryKey: ['leads'] });
            form.reset();
            onOpenChange(false);
            navigate({ to: '/leads' });
        },
        onError: (error: any) => {
            toast.error(error?.message || 'Failed to convert lead');
        },
    });

    const onSubmit = (data: ConvertFormValues) => {
        convertMutation.mutate({
            id: leadId,
            data: { convertTo: data.convertTo }
        });
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Convert Lead</DialogTitle>
                    <DialogDescription>
                        Convert {leadName} to a client or vendor
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="convertTo"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Convert To *</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="client">Client</SelectItem>
                                            <SelectItem value="vendor">Vendor</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="conversionNotes"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Conversion Notes</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            {...field}
                                            placeholder="Enter any notes about this conversion"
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
                            <Button type="submit" disabled={convertMutation.isPending}>
                                {convertMutation.isPending ? 'Converting...' : 'Convert Lead'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}

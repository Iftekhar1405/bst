import { useState, useRef, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useBulkImportLeads } from 'services/lead.service';
import forEach from 'lodash/forEach';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '~/components/ui/dialog';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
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
import { Upload, FileSpreadsheet, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { Alert, AlertDescription } from '~/components/ui/alert';
import { Progress } from '~/components/ui/progress';
import { Badge } from '~/components/ui/badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '~/components/ui/table';

const bulkImportSchema = z.object({
    file: z.any().refine((file) => file?.length > 0, 'File is required'),
    defaultSource: z.enum(['myOperator', 'website', 'facebook', 'indiaMart']),
    defaultAssignedTo: z.string().optional(),
});

type BulkImportFormValues = z.infer<typeof bulkImportSchema>;

interface BulkImportDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

interface ParsedLead {
    name: string;
    phoneNumber: string;
    alternateNo?: string;
    whatsappNo?: string;
    email?: string;
    description?: string;
    isDuplicate?: boolean;
}

export function BulkImportDialog({ open, onOpenChange }: BulkImportDialogProps) {
    const queryClient = useQueryClient();
    const [step, setStep] = useState<'upload' | 'preview' | 'importing' | 'complete'>('upload');
    const [parsedLeads, setParsedLeads] = useState<ParsedLead[]>([]);
    const [importResult, setImportResult] = useState<{ success: number; failed: number; errors: any[] } | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);

    const form = useForm<BulkImportFormValues>({
        resolver: zodResolver(bulkImportSchema),
        defaultValues: {
            defaultSource: 'myOperator',
            defaultAssignedTo: '',
        },
    });

    const importMutation = useBulkImportLeads({
        onSuccess: (data: any) => {
            setImportResult(data);
            setStep('complete');
            toast.success(`Successfully imported ${data.success} leads`);
            queryClient.invalidateQueries({ queryKey: ['leads'] });
        },
        onError: (error: any) => {
            toast.error(error?.message || 'Failed to import leads');
            setStep('upload');
        },
    });

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Parse CSV/Excel file
        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const text = event.target?.result as string;
                const lines = text.split('\n');
                const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
                
                const leads: ParsedLead[] = [];
                for (let i = 1; i < lines.length; i++) {
                    if (!lines[i].trim()) continue;
                    
                    const values = lines[i].split(',');
                    const lead: ParsedLead = {
                        name: values[headers.indexOf('name')]?.trim() || '',
                        phoneNumber: values[headers.indexOf('phone') || headers.indexOf('phonenumber')]?.trim() || '',
                        alternateNo: values[headers.indexOf('alternateno') || headers.indexOf('alternate')]?.trim(),
                        whatsappNo: values[headers.indexOf('whatsappno') || headers.indexOf('whatsapp')]?.trim(),
                        email: values[headers.indexOf('email')]?.trim(),
                        description: values[headers.indexOf('description') || headers.indexOf('notes')]?.trim(),
                    };
                    
                    if (lead.name && lead.phoneNumber) {
                        leads.push(lead);
                    }
                }
                
                setParsedLeads(leads);
                setStep('preview');
            } catch (error) {
                toast.error('Failed to parse file. Please ensure it\'s a valid CSV file.');
            }
        };
        reader.readAsText(file);
    };

    const handleImport = async () => {
        setStep('importing');
        setUploadProgress(0);

        const formData = new FormData();
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        if (fileInput?.files?.[0]) {
            formData.append('file', fileInput.files[0]);
        }
        formData.append('defaultSource', form.getValues('defaultSource'));
        if (form.getValues('defaultAssignedTo')) {
            formData.append('defaultAssignedTo', form.getValues('defaultAssignedTo')!);
        }

        // Simulate progress
        const interval = setInterval(() => {
            setUploadProgress(prev => Math.min(prev + 10, 90));
        }, 200);

        await importMutation.mutateAsync(formData);
        clearInterval(interval);
        setUploadProgress(100);
    };

    const handleClose = () => {
        setStep('upload');
        setParsedLeads([]);
        setImportResult(null);
        setUploadProgress(0);
        form.reset();
        onOpenChange(false);
    };

    const downloadTemplate = () => {
        const template = 'name,phone,alternateNo,whatsappNo,email,description\nJohn Doe,9876543210,9876543211,9876543210,john@example.com,Sample lead';
        const blob = new Blob([template], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'lead_import_template.csv';
        a.click();
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Bulk Import Leads</DialogTitle>
                    <DialogDescription>
                        Upload a CSV file to import multiple leads at once
                    </DialogDescription>
                </DialogHeader>

                {step === 'upload' && (
                    <Form {...form}>
                        <form className="space-y-4">
                            <Alert>
                                <FileSpreadsheet className="h-4 w-4" />
                                <AlertDescription>
                                    Download the{' '}
                                    <button
                                        type="button"
                                        onClick={downloadTemplate}
                                        className="underline font-medium"
                                    >
                                        CSV template
                                    </button>{' '}
                                    to ensure your file has the correct format.
                                </AlertDescription>
                            </Alert>

                            <FormField
                                control={form.control}
                                name="file"
                                render={({ field: { onChange, value, ...field } }) => (
                                    <FormItem>
                                        <FormLabel>Upload CSV File *</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                type="file"
                                                accept=".csv,.xlsx,.xls"
                                                onChange={(e) => {
                                                    onChange(e.target.files);
                                                    handleFileChange(e);
                                                }}
                                            />
                                        </FormControl>
                                        <FormDescription>
                                            Supported formats: CSV, Excel (.xlsx, .xls)
                                        </FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="defaultSource"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Default Source *</FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select default source" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="facebook">Facebook</SelectItem>
                                                <SelectItem value="indiaMart">IndiaMART</SelectItem>
                                                <SelectItem value="website">Website</SelectItem>
                                                <SelectItem value="myOperator">Direct Call</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="flex gap-2 justify-end">
                                <Button type="button" variant="outline" onClick={handleClose}>
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </Form>
                )}

                {step === 'preview' && (
                    <div className="space-y-4">
                        <Alert>
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>
                                Found <strong>{parsedLeads.length}</strong> leads in the file. Review and confirm to import.
                            </AlertDescription>
                        </Alert>

                        <div className="border rounded-md max-h-[400px] overflow-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Phone</TableHead>
                                        <TableHead>WhatsApp</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {parsedLeads.slice(0, 50).map((lead, index) => (
                                        <TableRow key={index}>
                                            <TableCell>{lead.name}</TableCell>
                                            <TableCell>{lead.phoneNumber}</TableCell>
                                            <TableCell>{lead.whatsappNo || '-'}</TableCell>
                                            <TableCell>{lead.email || '-'}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className="text-xs">
                                                    Ready
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>

                        {parsedLeads.length > 50 && (
                            <p className="text-sm text-muted-foreground">
                                Showing first 50 of {parsedLeads.length} leads
                            </p>
                        )}

                        <div className="flex gap-2 justify-end">
                            <Button type="button" variant="outline" onClick={() => setStep('upload')}>
                                Back
                            </Button>
                            <Button type="button" onClick={handleImport}>
                                <Upload className="w-4 h-4 mr-2" />
                                Import {parsedLeads.length} Leads
                            </Button>
                        </div>
                    </div>
                )}

                {step === 'importing' && (
                    <div className="space-y-4 py-8">
                        <div className="text-center">
                            <Upload className="w-12 h-12 mx-auto mb-4 animate-pulse text-primary" />
                            <h3 className="text-lg font-semibold mb-2">Importing Leads...</h3>
                            <p className="text-sm text-muted-foreground mb-4">
                                Please wait while we import your leads
                            </p>
                            <Progress value={uploadProgress} className="w-full" />
                            <p className="text-sm text-muted-foreground mt-2">{uploadProgress}%</p>
                        </div>
                    </div>
                )}

                {step === 'complete' && importResult && (
                    <div className="space-y-4">
                        <Alert className="border-green-500 bg-green-50">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <AlertDescription className="text-green-800">
                                Import completed! <strong>{importResult.success}</strong> leads imported successfully.
                                {importResult.failed > 0 && (
                                    <span className="block mt-1">
                                        <strong>{importResult.failed}</strong> leads failed to import.
                                    </span>
                                )}
                            </AlertDescription>
                        </Alert>

                        {importResult.errors && importResult.errors.length > 0 && (
                            <div className="border rounded-md p-4 max-h-[300px] overflow-auto">
                                <h4 className="font-semibold mb-2 flex items-center gap-2">
                                    <XCircle className="h-4 w-4 text-red-600" />
                                    Failed Imports
                                </h4>
                                <div className="space-y-2">
                                    {importResult.errors.map((error, index) => (
                                        <div key={index} className="text-sm border-b pb-2">
                                            <p className="font-medium">{error.lead?.name || 'Unknown'}</p>
                                            <p className="text-red-600">{error.error}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="flex gap-2 justify-end">
                            <Button type="button" onClick={handleClose}>
                                Done
                            </Button>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}

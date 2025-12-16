import { useState, useRef, useMemo } from 'react';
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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '~/components/ui/select';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { Upload, FileSpreadsheet, AlertCircle, CheckCircle, XCircle, Check, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '~/components/ui/alert';
import { Progress } from '~/components/ui/progress';
import { Badge } from '~/components/ui/badge';
import { Label } from '~/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs';
import { ScrollArea } from '~/components/ui/scroll-area';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '~/components/ui/table';

interface BulkImportDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

// Define lead fields that can be imported
const LEAD_FIELDS = [
    { name: 'name', required: true },
    { name: 'phoneNumber', required: true },
    { name: 'alternateNo', required: false },
    { name: 'whatsappNo', required: false },
    { name: 'email', required: false },
    { name: 'description', required: false },
];

export function BulkImportDialogV2({ open, onOpenChange }: BulkImportDialogProps) {
    const queryClient = useQueryClient();
    const [step, setStep] = useState<'upload' | 'mapping' | 'preview' | 'importing' | 'complete'>('upload');
    const [excelFile, setExcelFile] = useState<File>();
    const [fileColumns, setFileColumns] = useState<string[]>([]);
    const [fileData, setFileData] = useState<any[]>([]);
    const [fieldMapping, setFieldMapping] = useState<Record<string, string>>({});
    const [defaultSource, setDefaultSource] = useState<string>('myOperator');
    const [importResult, setImportResult] = useState<{ success: number; failed: number; errors: any[] } | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [processing, setProcessing] = useState(false);
    const [activeTab, setActiveTab] = useState('noError');
    const workerRef = useRef<Worker | null>(null);

    const importMutation = useBulkImportLeads({
        onSuccess: (data: any) => {
            setImportResult(data);
            setStep('complete');
            setUploadProgress(100);
            toast.success(`Successfully imported ${data.success} leads`);
            queryClient.invalidateQueries({ queryKey: ['leads'] });
        },
        onError: (error: any) => {
            toast.error(error?.message || 'Failed to import leads');
            setStep('mapping');
            setUploadProgress(0);
        },
    });

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setProcessing(true);

        // Read file as binary string
        const reader = new FileReader();
        reader.readAsBinaryString(file);

        reader.onload = (e) => {
            const binaryString = e.target?.result as string;

            // Initialize Web Worker
            if (!workerRef.current) {
                workerRef.current = new Worker(new URL('../../features/leads/worker.js', import.meta.url), { type: 'module' });
            }

            // Send file data to Web Worker
            workerRef.current.postMessage({
                binary: binaryString,
                name: file.name,
            });

            // Handle the response from the Web Worker
            workerRef.current.onmessage = (e) => {
                const { success, sheetData, columns, error } = e.data;

                if (success) {
                    setFileColumns(columns);
                    setFileData(sheetData);
                    setExcelFile(file);
                    setStep('mapping');
                    
                    // Auto-map fields with matching names
                    const autoMapping: Record<string, string> = {};
                    LEAD_FIELDS.forEach(field => {
                        const matchingColumn = columns.find((col: string) => 
                            col.toLowerCase() === field.name.toLowerCase() ||
                            col.toLowerCase().replace(/[_\s]/g, '') === field.name.toLowerCase().replace(/[_\s]/g, '')
                        );
                        if (matchingColumn) {
                            autoMapping[field.name] = matchingColumn;
                        }
                    });
                    setFieldMapping(autoMapping);
                } else {
                    toast.error(error || 'An error occurred while processing the file.');
                }
                setProcessing(false);

                // Clean up the worker
                workerRef.current?.terminate();
                workerRef.current = null;
            };
        };
    };

    const handleFieldMapping = (field: string, column: string) => {
        setFieldMapping(prev => ({
            ...prev,
            [field]: column === '.' ? '' : column,
        }));
    };

    const filteredData = useMemo(() => {
        const newData: any[] = [];
        const missingData: any[] = [];

        if (fileData && fieldMapping) {
            const requiredFields: Record<string, boolean> = {};
            LEAD_FIELDS.forEach(field => {
                requiredFields[field.name] = field.required;
            });

            fileData.forEach(row => {
                const newRow: any = {};
                let isValid = true;

                LEAD_FIELDS.forEach(field => {
                    const mappedColumn = fieldMapping[field.name];
                    const value = mappedColumn ? row[mappedColumn] : '';
                    
                    if (requiredFields[field.name] && (!value || value.toString().trim() === '')) {
                        isValid = false;
                        newRow[field.name] = 'missing';
                    } else {
                        newRow[field.name] = value || '';
                    }
                });

                if (isValid) {
                    newData.push(newRow);
                } else {
                    missingData.push(newRow);
                }
            });
        }

        return { newData, missingData };
    }, [fileData, fieldMapping]);

    const handleImport = async () => {
        // Validate mapping
        const requiredFields = LEAD_FIELDS.filter(f => f.required);
        const missingRequired = requiredFields.filter(f => !fieldMapping[f.name]);
        
        if (missingRequired.length > 0) {
            toast.error(`Please map required fields: ${missingRequired.map(f => f.name).join(', ')}`);
            return;
        }

        if (filteredData.newData.length === 0) {
            toast.error('No valid data to import');
            return;
        }

        setStep('importing');
        setUploadProgress(0);

        const formData = new FormData();
        if (excelFile) {
            formData.append('file', excelFile);
        }
        formData.append('defaultSource', defaultSource);

        // Simulate progress
        const interval = setInterval(() => {
            setUploadProgress(prev => Math.min(prev + 10, 90));
        }, 200);

        await importMutation.mutateAsync(formData);
        clearInterval(interval);
    };

    const handleClose = () => {
        setStep('upload');
        setExcelFile(undefined);
        setFileColumns([]);
        setFileData([]);
        setFieldMapping({});
        setImportResult(null);
        setUploadProgress(0);
        setDefaultSource('myOperator');
        onOpenChange(false);
    };

    const downloadTemplate = () => {
        const template = 'name,phoneNumber,alternateNo,whatsappNo,email,description\nJohn Doe,9876543210,9876543211,9876543210,john@example.com,Sample lead description';
        const blob = new Blob([template], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'lead_import_template.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Bulk Import Leads</DialogTitle>
                    <DialogDescription>
                        Upload a CSV/Excel file to import multiple leads at once
                    </DialogDescription>
                </DialogHeader>

                {/* Step 1: Upload */}
                {step === 'upload' && (
                    <Card className="w-full">
                        <CardHeader>
                            <CardTitle>Upload File</CardTitle>
                            <CardDescription>
                                Upload the Excel or CSV file containing lead data
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Alert>
                                <FileSpreadsheet className="h-4 w-4" />
                                <AlertDescription>
                                    Download the{' '}
                                    <button
                                        type="button"
                                        onClick={downloadTemplate}
                                        className="underline font-medium text-primary"
                                    >
                                        CSV template
                                    </button>{' '}
                                    to ensure your file has the correct format.
                                </AlertDescription>
                            </Alert>

                            <div className="space-y-2">
                                <Label>Default Source *</Label>
                                <Select value={defaultSource} onValueChange={setDefaultSource}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select default source" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="facebook">Facebook</SelectItem>
                                        <SelectItem value="indiaMart">IndiaMART</SelectItem>
                                        <SelectItem value="website">Website</SelectItem>
                                        <SelectItem value="myOperator">Direct Call</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            {processing ? (
                                <div className="flex items-center justify-center py-8">
                                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                    <span className="ml-2">Processing file...</span>
                                </div>
                            ) : (
                                <div
                                    className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-gray-400 transition-colors"
                                    onClick={() => document?.getElementById('file-upload')?.click()}
                                >
                                    <FileSpreadsheet className="mx-auto h-12 w-12 text-gray-400" />
                                    <div className="mt-4">
                                        <p className="text-sm font-medium">
                                            Click to upload your Excel or CSV file
                                        </p>
                                        <p className="mt-1 text-xs text-gray-500">
                                            XLSX, XLS, CSV files up to 10MB
                                        </p>
                                    </div>
                                    <Input
                                        id="file-upload"
                                        type="file"
                                        accept=".xlsx,.xls,.csv"
                                        className="hidden"
                                        onChange={handleFileUpload}
                                    />
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}

                {/* Step 2: Column Mapping */}
                {step === 'mapping' && (
                    <div className="space-y-4">
                        {excelFile && (
                            <Alert className="bg-green-50 border-green-200">
                                <Check className="h-4 w-4 text-green-600" />
                                <AlertTitle className="text-green-800">File loaded successfully</AlertTitle>
                                <AlertDescription className="text-green-700">
                                    {excelFile.name} - {fileData.length} records ready to be mapped
                                </AlertDescription>
                            </Alert>
                        )}

                        <Card>
                            <CardHeader>
                                <CardTitle>Map Columns</CardTitle>
                                <CardDescription>
                                    Map your Excel columns to lead fields
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-1/3">Lead Field</TableHead>
                                            <TableHead className="w-1/3">Excel Column</TableHead>
                                            <TableHead className="w-1/3">Sample Data</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {LEAD_FIELDS.map((field) => (
                                            <TableRow key={field.name}>
                                                <TableCell className="font-medium capitalize">
                                                    {field.name}
                                                    {field.required && <span className="text-red-500 ml-1">*</span>}
                                                </TableCell>
                                                <TableCell>
                                                    <Select
                                                        value={fieldMapping[field.name] || ''}
                                                        onValueChange={(value) => handleFieldMapping(field.name, value)}
                                                    >
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select column" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value=".">-- Skip --</SelectItem>
                                                            {fileColumns.map((header) => (
                                                                <SelectItem key={header} value={header}>
                                                                    {header}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                </TableCell>
                                                <TableCell className="text-sm text-gray-600">
                                                    {fieldMapping[field.name] && fileData.length > 0 ? (
                                                        fileData[0][fieldMapping[field.name]] || <span className="text-gray-400">Empty</span>
                                                    ) : (
                                                        <span className="text-gray-400">No mapping</span>
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>

                        <div className="flex gap-2 justify-between">
                            <Button variant="outline" onClick={() => setStep('upload')}>
                                <ChevronLeft className="w-4 h-4 mr-2" />
                                Back
                            </Button>
                            <Button onClick={() => setStep('preview')}>
                                Preview Data
                                <ChevronRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                )}

                {/* Step 3: Preview */}
                {step === 'preview' && (
                    <div className="space-y-4">
                        <Alert>
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>
                                Found <strong>{filteredData.newData.length}</strong> valid records and{' '}
                                <strong className="text-red-600">{filteredData.missingData.length}</strong> records with errors.
                            </AlertDescription>
                        </Alert>

                        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                            <TabsList className="grid grid-cols-2 w-full">
                                <TabsTrigger value="noError">
                                    Valid Data <Badge className="ml-2">{filteredData.newData.length}</Badge>
                                </TabsTrigger>
                                <TabsTrigger value="error" className="text-red-500">
                                    Data with Errors <Badge variant="destructive" className="ml-2">{filteredData.missingData.length}</Badge>
                                </TabsTrigger>
                            </TabsList>
                            <TabsContent value="noError">
                                <DataPreviewTable data={filteredData.newData} fields={LEAD_FIELDS} fieldMapping={fieldMapping} />
                            </TabsContent>
                            <TabsContent value="error">
                                <DataPreviewTable data={filteredData.missingData} fields={LEAD_FIELDS} fieldMapping={fieldMapping} showErrors />
                            </TabsContent>
                        </Tabs>

                        <div className="flex gap-2 justify-between">
                            <Button variant="outline" onClick={() => setStep('mapping')}>
                                <ChevronLeft className="w-4 h-4 mr-2" />
                                Back to Mapping
                            </Button>
                            <Button 
                                onClick={handleImport} 
                                disabled={filteredData.newData.length === 0}
                                className="bg-green-600 hover:bg-green-700"
                            >
                                <Upload className="w-4 h-4 mr-2" />
                                Import {filteredData.newData.length} Leads
                            </Button>
                        </div>
                    </div>
                )}

                {/* Step 4: Importing */}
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

                {/* Step 5: Complete */}
                {step === 'complete' && importResult && (
                    <div className="space-y-4">
                        <Alert className="border-green-500 bg-green-50">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <AlertTitle className="text-green-800">Import Completed!</AlertTitle>
                            <AlertDescription className="text-green-700">
                                <strong>{importResult.success}</strong> leads imported successfully.
                                {importResult.failed > 0 && (
                                    <span className="block mt-1 text-red-600">
                                        <strong>{importResult.failed}</strong> leads failed to import.
                                    </span>
                                )}
                            </AlertDescription>
                        </Alert>

                        {importResult.errors && importResult.errors.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-red-600">
                                        <XCircle className="h-5 w-5" />
                                        Failed Imports
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ScrollArea className="h-[300px]">
                                        <div className="space-y-2">
                                            {importResult.errors.map((error, index) => (
                                                <div key={index} className="text-sm border-b pb-2">
                                                    <p className="font-medium">{error.lead?.name || 'Unknown'} - {error.lead?.phoneNumber}</p>
                                                    <p className="text-red-600">{error.error}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </ScrollArea>
                                </CardContent>
                            </Card>
                        )}

                        <div className="flex gap-2 justify-end">
                            <Button onClick={handleClose}>
                                Done
                            </Button>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}

// Data Preview Table Component
function DataPreviewTable({ 
    data, 
    fields, 
    fieldMapping, 
    showErrors = false 
}: { 
    data: any[]; 
    fields: typeof LEAD_FIELDS; 
    fieldMapping: Record<string, string>; 
    showErrors?: boolean;
}) {
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage] = useState(10);

    const totalPages = Math.ceil(data.length / rowsPerPage);
    const indexOfLastRow = currentPage * rowsPerPage;
    const indexOfFirstRow = indexOfLastRow - rowsPerPage;
    const currentRows = data.slice(indexOfFirstRow, indexOfLastRow);

    const goToNextPage = () => setCurrentPage(page => Math.min(page + 1, totalPages));
    const goToPreviousPage = () => setCurrentPage(page => Math.max(page - 1, 1));

    return (
        <div className="space-y-4">
            <ScrollArea className="h-[400px] border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-12">S.No.</TableHead>
                            {fields.map((field) => (
                                <TableHead key={field.name} className="capitalize">
                                    {field.name}
                                    {fieldMapping[field.name] && (
                                        <Badge variant="outline" className="ml-1 text-xs">
                                            {fieldMapping[field.name]}
                                        </Badge>
                                    )}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {currentRows.map((row, index) => (
                            <TableRow key={index}>
                                <TableCell>{indexOfFirstRow + index + 1}</TableCell>
                                {fields.map((field) => (
                                    <TableCell
                                        key={field.name}
                                        className={
                                            showErrors && row[field.name] === 'missing'
                                                ? 'text-red-500 font-semibold'
                                                : ''
                                        }
                                    >
                                        {row[field.name] === 'missing' ? 'MISSING' : row[field.name] || 'N/A'}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                        {data.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={fields.length + 1} className="text-center py-8 text-muted-foreground">
                                    No data to display
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </ScrollArea>

            {data.length > 0 && (
                <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-700">
                        Showing {indexOfFirstRow + 1}-{Math.min(indexOfLastRow, data.length)} of {data.length}
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={goToPreviousPage}
                            disabled={currentPage === 1}
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="text-sm">
                            Page {currentPage} of {totalPages}
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={goToNextPage}
                            disabled={currentPage === totalPages}
                        >
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}

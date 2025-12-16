import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Badge } from '~/components/ui/badge';
import { Button } from '~/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '~/components/ui/select';
import { ArrowRight, Facebook, CheckCircle2, AlertCircle, MapPin, ChevronRight, Settings, Calendar, Users } from 'lucide-react';
import type { FacebookForm, SchemaField } from './utils';



interface LeadFormsListProps {
    forms: FacebookForm[];
    onSelectForm: (form: FacebookForm) => void;
}

export const FacebookLeadFormsList: React.FC<LeadFormsListProps> = ({ forms, onSelectForm }) => {

    const activeForms = forms?.filter((f) => f.status === "ACTIVE").length;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="py-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Total Forms</p>
                                <p className="text-3xl font-bold text-gray-900">{forms.length}</p>
                            </div>
                            <div className="p-3 bg-blue-100 rounded-lg">
                                <Facebook className="h-6 w-6 text-blue-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="py-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Active Forms</p>
                                <p className="text-3xl font-bold text-green-600">{activeForms}</p>
                            </div>
                            <div className="p-3 bg-green-100 rounded-lg">
                                <CheckCircle2 className="h-6 w-6 text-green-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="py-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Page Connections</p>
                                <p className="text-3xl font-bold text-purple-600">
                                    {new Set(forms?.map((f) => f.pageId)).size}
                                </p>
                            </div>
                            <div className="p-3 bg-purple-100 rounded-lg">
                                <Users className="h-6 w-6 text-purple-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-xl">Lead Forms</CardTitle>
                    <CardDescription>Select a form to view or configure</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {forms?.map((form) => (
                            <div
                                key={form.formId}
                                className="p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer group"
                                onClick={() => onSelectForm(form)}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                                                {form.name || "Unnamed Form"}
                                            </h3>
                                            <Badge
                                                variant={
                                                    form.status === "ACTIVE" ? "default" : "secondary"
                                                }
                                                className={
                                                    form.status === "ACTIVE"
                                                        ? "bg-green-100 text-green-700 hover:bg-green-100"
                                                        : "bg-gray-100 text-gray-700"
                                                }
                                            >
                                                {form.status}
                                            </Badge>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                                            <div className="flex items-center gap-1">
                                                <Settings className="h-4 w-4" />
                                                <span>Page ID:</span>
                                                <span className="font-medium text-gray-900">
                                                    {form.pageId}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Calendar className="h-4 w-4" />
                                                <span>Form ID:</span>
                                                <span className="font-medium text-gray-900">
                                                    {form.formId}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-purple-600 transition-colors flex-shrink-0 ml-4" />
                                </div>
                            </div>
                        ))}

                        {forms.length === 0 && (
                            <p className="text-gray-500 text-sm text-center py-4">
                                No forms found.
                            </p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};



interface FieldMapperProps {
    form: FacebookForm;
    schemaFields: SchemaField[];
    onBack: () => void;
    onSave: (formId: string, mappings: any) => Promise<void> | void;
}

export const FacebookLeadFormFieldMapper: React.FC<FieldMapperProps> = ({
    form,
    schemaFields,
    onBack,
    onSave,
}) => {
    const [mappings, setMappings] = useState<Record<string, string>>({});

    useEffect(() => {
        if (form?.fieldMappings?.length) {
            const initial = form.fieldMappings.reduce(
                (acc, f) => ({
                    ...acc,
                    [f.facebookFieldName]: f.ourFieldKey || "skip",
                }),
                {}
            );
            setMappings(initial);
        }
    }, [form]);

    const handleMappingChange = (fbFieldName: string, schemaValue: string) => {
        setMappings((prev) => ({
            ...prev,
            [fbFieldName]: schemaValue,
        }));
    };

    const handleSaveMappings = async () => {
        const payload = {
            formId: form._id,
            fieldMappings: form.fieldMappings.map((f: any) => ({
                facebookFieldName: f.facebookFieldName || '',
                facebookFieldLabel: f.facebookFieldLabel || '',
                ourFieldKey:
                    mappings[f.facebookFieldName] === "skip"
                        ? ''
                        : mappings[f.facebookFieldName] || '',
            })),
        };

        onSave(payload.formId || '', payload.fieldMappings);
    };

    const getMappedCount = () =>
        Object.values(mappings)?.filter((v) => v && v !== "skip").length;

    const getUnmappedCount = () =>
        form.fieldMappings?.filter(
            (f) => !mappings[f.facebookFieldName] || mappings[f.facebookFieldName] === "skip"
        ).length;

    return (
        <div className="space-y-6 overflow-auto scrollbar-white p-4">
            {/* Form Info Header */}
            <Card>
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <Facebook className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <CardTitle className="text-xl">{form.name || "Unnamed Form"}</CardTitle>
                                <CardDescription>Form ID: {form.formId}</CardDescription>
                            </div>
                        </div>
                        <Button variant="outline" onClick={onBack}>
                            ← Back to Forms
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 pb-4">
                        <div className="flex items-center gap-1">
                            <Settings className="h-4 w-4" />
                            <span className="font-medium text-gray-900">
                                {form.fieldMappings?.length || 0}
                            </span>{" "}
                            fields
                        </div>
                        <Badge
                            variant={form.status === "ACTIVE" ? "default" : "secondary"}
                            className={
                                form.status === "ACTIVE"
                                    ? "bg-green-100 text-green-700 hover:bg-green-100"
                                    : ""
                            }
                        >
                            {form.status}
                        </Badge>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between pb-4">
                        <div>
                            <CardTitle className="text-xl flex items-center gap-2">
                                <MapPin className="h-5 w-5 text-purple-600" />
                                Field Mapping Configuration
                            </CardTitle>
                            <CardDescription>
                                Map Facebook form fields to your CRM schema
                            </CardDescription>
                        </div>
                        <div className="flex gap-2">
                            <Badge variant="outline" className="bg-blue-50 text-blue-700">
                                {getMappedCount()} mapped
                            </Badge>
                            {getUnmappedCount() > 0 && (
                                <Badge variant="outline" className="bg-amber-50 text-amber-700">
                                    {getUnmappedCount()} unmapped
                                </Badge>
                            )}
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <div className="space-y-3">
                        {form?.fieldMappings?.map((fbField: any, idx: number) => (
                            <div
                                key={idx}
                                className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:border-purple-300 transition-colors"
                            >
                                {/* Facebook Field Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="font-semibold text-sm text-gray-900">
                                            {fbField.facebookFieldLabel}
                                        </span>
                                    </div>
                                    <div className="text-xs text-gray-500 flex items-center gap-2">
                                        <Badge variant="secondary" className="text-xs">
                                            {fbField.dataType || "string"}
                                        </Badge>
                                        Facebook Field
                                    </div>
                                </div>

                                <ArrowRight className="h-5 w-5 text-gray-400 flex-shrink-0" />

                                {/* Our Field Selector */}
                                <div className="flex-1 min-w-0">
                                    <Select
                                        value={mappings[fbField.facebookFieldName] || ""}
                                        onValueChange={(value) =>
                                            handleMappingChange(fbField.facebookFieldName, value)
                                        }
                                    >
                                        <SelectTrigger
                                            className={`w-full ${mappings[fbField.facebookFieldName] &&
                                                mappings[fbField.facebookFieldName] !== "skip"
                                                ? "border-green-300 bg-green-50"
                                                : ""
                                                }`}
                                        >
                                            <SelectValue placeholder="Select CRM field..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="skip" className="text-gray-500 italic">
                                                — Don't Import —
                                            </SelectItem>
                                            {schemaFields
                                                ?.filter((sf) => sf.value !== "skip")
                                                ?.map((field) => (
                                                    <SelectItem key={field.value} value={field.value}>
                                                        <div className="flex items-center gap-2">
                                                            <span>{field.label}</span>
                                                            <span className="text-xs text-gray-400">
                                                                ({field.type})
                                                            </span>
                                                        </div>
                                                    </SelectItem>
                                                ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 flex items-center justify-end pt-4 border-t pb-4">
                        <Button onClick={handleSaveMappings}>
                            Save Field Mappings
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};


export interface FacebookField {
    facebookFieldName: string;
    facebookFieldLabel: string;
    ourFieldKey?: string;
    ourFieldLabel?: string;
    dataType?: string;
}

export interface FacebookForm {
    _id?: string;
    formId: string;
    pageId: string;
    name: string;
    status: string;
    fieldMappings: FacebookField[];
}

export interface SchemaField {
    value: string;
    label: string;
    type?: string;
}

export interface FacebookForm {
    _id?: string;
    formId: string;
    pageId: string;
    name: string;
    status: string;
}

export const leadFieldMappings: SchemaField[] = [
    { value: 'name', label: 'Name', type: 'string' },
    { value: 'phoneNumber', label: 'Phone Number', type: 'string' },
    { value: 'alternateNo', label: 'Alternate Number', type: 'string' },
    { value: 'whatsappNo', label: 'WhatsApp Number', type: 'string' },
    { value: 'email', label: 'Email', type: 'string' },
    { value: 'address', label: 'Address', type: 'object' },
    { value: 'description', label: 'Description', type: 'string' },
    { value: 'productInterest', label: 'Product Interest', type: 'array' },
];

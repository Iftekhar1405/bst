import { useState } from 'react';
import { BulkImportDialogV2 } from '~/components/leads/bulk-import-dialog-v2';
import { useGetAllLeads, useDeleteLead, type Lead, } from 'services/lead.service';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Badge } from '~/components/ui/badge';
import { Checkbox } from '~/components/ui/checkbox';
import { Label } from '~/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '~/components/ui/select';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '~/components/ui/popover';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '~/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '~/components/ui/dropdown-menu';
import { Skeleton } from '~/components/ui/skeleton';
import { toast } from 'sonner';
import {
    Plus,
    Search,
    MoreVertical,
    Eye,
    Edit,
    Trash2,
    Download,
    Upload,
    Facebook,
    Globe,
    Phone as PhoneIcon,
    Filter,
    Calendar
} from 'lucide-react';
import { formatDate, formatDistanceToNow } from 'date-fns';
import { useQueryClient } from '@tanstack/react-query';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { PageContainer } from '~/components/page-container';
import { useQueryState } from 'nuqs';

import { LeadStage } from '~/components/leads/activity-dialog';

export const Route = createFileRoute('/_app/leads/')({
    component: LeadsListComponent,
});

const sourceIcons = {
    facebook: Facebook,
    website: Globe,
    indiaMart: Globe,
    myOperator: PhoneIcon,
};

const statusColors = {
    new: 'bg-blue-100 text-blue-800',
    contacted: 'bg-yellow-100 text-yellow-800',
    converted: 'bg-green-100 text-green-800',
    lost: 'bg-red-100 text-red-800',
};

function LeadsListComponent() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [search, setSearch] = useQueryState('search');
    const [status, setStatus] = useQueryState('status');
    const [source, setSource] = useQueryState('source');
    const [stage, setStage] = useQueryState('stage');
    const [leadType, setLeadType] = useQueryState('leadType');
    const [assignedTo, setAssignedTo] = useQueryState('assignedTo');
    const [createdAtFrom, setCreatedAtFrom] = useQueryState('createdAtFrom');
    const [createdAtTo, setCreatedAtTo] = useQueryState('createdAtTo');
    const [pendingFollowup, setPendingFollowup] = useQueryState('pendingFollowup');
    const [page, setPage] = useQueryState('page');
    const [bulkImportOpen, setBulkImportOpen] = useState(false);
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
    const limit = 20;


    const { data, isLoading } = useGetAllLeads({
        search: search || '',
        status: status || '',
        source: source || '',
        stage: stage || '',
        leadType: leadType || '',
        assignedTo: assignedTo || '',
        createdAtFrom: createdAtFrom || '',
        createdAtTo: createdAtTo || '',
        pendingFollowup: pendingFollowup === 'true',
        page: +(page || 1),
        limit,
    });

    const deleteMutation = useDeleteLead({
        onSuccess: () => {
            toast.success('Lead deleted successfully');
            queryClient.invalidateQueries({ queryKey: ['leads'] });
        },
        onError: (error: any) => {
            toast.error(error?.message || 'Failed to delete lead');
        },
    });

    const handleDelete = (id: string) => {
        deleteMutation.mutate(id);
    };

    const handleRowClick = (leadId: string) => {
        navigate({ to: `/leads/${leadId}` });
    };

    const handleStatusFilterChange = (v: string) => {
        if (v == 'all') {
            setStatus('')
        } else {
            setStatus(v)
        }

    }

    const handleSourceFilterChange = (v: string) => {
        if (v == 'all') {
            setSource('')
        } else {
            setSource(v)
        }

    }

    return (
        <PageContainer title='All Leads' breadcrumbs={[{ title: 'Leads' }]} rightContent={
            <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={() => setBulkImportOpen(true)} className="hidden md:flex">
                    <Upload className="w-4 h-4 md:mr-2" />
                    <span className="hidden md:inline">Bulk Import</span>
                </Button>
                <Button variant="outline" size="sm" className="hidden md:flex">
                    <Download className="w-4 h-4 md:mr-2" />
                    <span className="hidden md:inline">Export</span>
                </Button>
                <Link to="/leads/new">
                    <Button size="sm">
                        <Plus className="w-4 h-4 md:mr-2" />
                        <span className="hidden sm:inline">New Lead</span>
                    </Button>
                </Link>
            </div>
        }
        >
            <BulkImportDialogV2 open={bulkImportOpen} onOpenChange={setBulkImportOpen} />
            {/* Filters */}
            <Card className='mb-4'>
                <CardContent className="p-4">
                    <div className="space-y-4">
                        {/* Basic Filters */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search by name, phone, email..."
                                    value={search || ''}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                            <Select value={status || ''} onValueChange={handleStatusFilterChange}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Filter by status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Status</SelectItem>
                                    <SelectItem value="Open">Open</SelectItem>
                                    <SelectItem value="Closed Won">Closed Won</SelectItem>
                                    <SelectItem value="Closed Lost">Closed Lost</SelectItem>
                                    <SelectItem value="Reopened">Reopened</SelectItem>
                                    <SelectItem value="Dormant">Dormant</SelectItem>
                                </SelectContent>
                            </Select>
                            <Select value={source || ''} onValueChange={handleSourceFilterChange}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Filter by source" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Sources</SelectItem>
                                    <SelectItem value="facebook">Facebook</SelectItem>
                                    <SelectItem value="website">Website</SelectItem>
                                    <SelectItem value="indiaMart">IndiaMART</SelectItem>
                                    <SelectItem value="myOperator">MyOperator</SelectItem>
                                </SelectContent>
                            </Select>
                            <Button
                                variant="outline"
                                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                            >
                                <Filter className="w-4 h-4 mr-2" />
                                {showAdvancedFilters ? 'Hide' : 'Show'} Advanced Filters
                            </Button>
                        </div>

                        {/* Advanced Filters */}
                        {showAdvancedFilters && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t">
                                <Select value={stage || ''} onValueChange={(v) => v === 'all' ? setStage('') : setStage(v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Filter by stage" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Object.entries(LeadStage).map(([key, value]) => (
                                            <SelectItem value={value}>{key}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                <Select value={leadType || ''} onValueChange={(v) => v === 'all' ? setLeadType('') : setLeadType(v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Filter by type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Types</SelectItem>
                                        <SelectItem value="normal">Normal</SelectItem>
                                        <SelectItem value="vendor">Vendor</SelectItem>
                                        <SelectItem value="vendor_client">Vendor Client</SelectItem>
                                    </SelectContent>
                                </Select>

                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="pendingFollowup"
                                        checked={pendingFollowup === 'true'}
                                        onCheckedChange={(checked) => setPendingFollowup(checked ? 'true' : '')}
                                    />
                                    <Label htmlFor="pendingFollowup" className="text-sm font-medium cursor-pointer">
                                        Pending Follow-ups Only
                                    </Label>
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-sm">Created From</Label>
                                    <Input
                                        type="date"
                                        value={createdAtFrom || ''}
                                        onChange={(e) => setCreatedAtFrom(e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label className="text-sm">Created To</Label>
                                    <Input
                                        type="date"
                                        value={createdAtTo || ''}
                                        onChange={(e) => setCreatedAtTo(e.target.value)}
                                    />
                                </div>

                                <div className="col-span-2 flex gap-2">
                                    <Button
                                        variant="outline"
                                        onClick={() => {
                                            setSearch('');
                                            setStatus('');
                                            setSource('');
                                            setStage('');
                                            setLeadType('');
                                            setAssignedTo('');
                                            setCreatedAtFrom('');
                                            setCreatedAtTo('');
                                            setPendingFollowup('');
                                            setPage('1');
                                        }}
                                        className="flex-1"
                                    >
                                        Clear All Filters
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Table */}
            <Card className='pb-4'>
                <CardHeader>
                    <CardTitle>
                        <Badge>
                            {data?.total || 0} Lead{data?.total !== 1 ? 's' : ''}
                        </Badge>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="min-w-[150px]">Name</TableHead>
                                    <TableHead className="min-w-[150px]">Contact Info</TableHead>
                                    <TableHead className="min-w-[120px]">Source</TableHead>
                                    <TableHead className="min-w-[100px]">Stage</TableHead>
                                    <TableHead className="min-w-[100px]">Status</TableHead>
                                    <TableHead className="min-w-[120px]">Assigned To</TableHead>
                                    <TableHead className="min-w-[100px]">Created At</TableHead>
                                    <TableHead className="min-w-[150px]">Last Activity</TableHead>
                                    <TableHead className="text-right min-w-[80px]">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {isLoading ? (
                                    [...Array(5)].map((_, i) => (
                                        <TableRow key={i}>
                                            {[...Array(8)].map((_, j) => (
                                                <TableCell key={j}>
                                                    <Skeleton className="h-4 w-full" />
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    ))
                                ) : data?.leads && data.leads.length > 0 ? (
                                    data.leads.map((lead: Lead) => {
                                        const SourceIcon = sourceIcons[lead.firstSource as keyof typeof sourceIcons] || Globe;
                                        return (
                                            <TableRow
                                                key={lead._id}
                                                className="cursor-pointer hover:bg-muted/50"
                                                onClick={() => handleRowClick(lead._id)}
                                            >
                                                <TableCell className="font-medium"><div className='flex flex-col'>{lead.name}
                                                    <Badge variant={'secondary'} className='text-[8px]'>{lead.leadType}</Badge></div></TableCell>
                                                <TableCell>
                                                    <div className="text-sm">
                                                        <div>{lead.phoneNumber}</div>
                                                        {lead.email && (
                                                            <div className="text-muted-foreground">{lead.email}</div>
                                                        )}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <SourceIcon className="h-4 w-4 text-muted-foreground" />
                                                        <span className="capitalize">{lead.firstSource}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{lead.currentStage}</Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        className={statusColors[lead.status as keyof typeof statusColors]}
                                                    >
                                                        {lead.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {lead.assignedTo?.name || '-'}
                                                </TableCell>
                                                <TableCell className="text-sm text-muted-foreground">
                                                    {formatDate(lead.createdAt, "dd MMM yyyy hh:mm a")}
                                                </TableCell>
                                                <TableCell className="text-sm text-muted-foreground">
                                                    {formatDistanceToNow(new Date(lead.updatedAt), { addSuffix: true })}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                                            <Button variant="ghost" size="icon">
                                                                <MoreVertical className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuItem onClick={(e) => {
                                                                e.stopPropagation();
                                                                navigate({ to: `/leads/${lead._id}` });
                                                            }}>
                                                                <Eye className="h-4 w-4 mr-2" />
                                                                View Details
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem onClick={(e) => {
                                                                e.stopPropagation();
                                                                navigate({ to: `/leads/${lead._id}/edit` });
                                                            }}>
                                                                <Edit className="h-4 w-4 mr-2" />
                                                                Edit
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                className="text-red-600"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleDelete(lead._id);
                                                                }}
                                                                disabled
                                                            >
                                                                <Trash2 className="h-4 w-4 mr-2" />
                                                                Delete
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                                            No leads found
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Pagination */}
                    {data && data.totalPages > 1 && (
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
                            <p className="text-sm text-muted-foreground">
                                Page {data.page} of {data.totalPages}
                            </p>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage(p => Math.max(1, +(p || 1) - 1) + '')}
                                    disabled={page == '1'}
                                >
                                    Previous
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setPage(p => +(p || 1) + 1 + '')}
                                    disabled={+(page || 1) >= data.totalPages}
                                >
                                    Next
                                </Button>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </PageContainer>
    );
}

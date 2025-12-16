import { useState, useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
    useGetLeadAssignments,
    useCreateOrUpdateLeadAssignment,
    useGetSalespeople
} from 'services/lead.service'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '~/components/ui/dialog'
import { Button } from '~/components/ui/button'
import { Label } from '~/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '~/components/ui/select'
import { Loader } from '~/components/loader'

interface LeadSourceAssignmentDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

const LEAD_SOURCES = [
    { value: 'facebook', label: 'Facebook' },
    { value: 'indiaMart', label: 'IndiaMart' },
    { value: 'website', label: 'Website' },
    { value: 'myOperator', label: 'MyOperator' },
]

export function LeadTypeAssignmentDialog({ open, onOpenChange }: LeadSourceAssignmentDialogProps) {
    const queryClient = useQueryClient()
    const [assignments, setAssignments] = useState<Record<string, string>>({})

    const { data: existingAssignments, isLoading: assignmentsLoading } = useGetLeadAssignments(open)
    const { data: salespeople, isLoading: salespeopleLoading }: any = useGetSalespeople(open)

    const { mutate: saveAssignment, isPending: isSaving } = useCreateOrUpdateLeadAssignment({
        onSuccess: () => {
            toast.success('Lead source assignments saved successfully')
            queryClient.invalidateQueries({ queryKey: ['leads', 'assignments'] })
        },
        onError: (error: any) => {
            toast.error('Failed to save assignments', {
                description: error.response?.data?.message || error.message
            })
        }
    })

    // Load existing assignments when data is available
    useEffect(() => {
        if (existingAssignments) {
            const assignmentMap: Record<string, string> = {}
            existingAssignments.forEach((assignment: any) => {
                if (assignment.assignedSalespeople && assignment.assignedSalespeople.length > 0) {
                    assignmentMap[assignment.source] = assignment.assignedSalespeople[0]._id
                }
            })
            setAssignments(assignmentMap)
        }
    }, [existingAssignments])

    const handleAssignmentChange = (source: string, staffId: string) => {
        setAssignments(prev => ({
            ...prev,
            [source]: staffId
        }))
    }

    const handleSave = () => {
        // Save each assignment
        Object.entries(assignments).forEach(([source, staffId]) => {
            if (staffId) {
                saveAssignment({
                    source,
                    assignedSalespeople: [staffId],
                    autoAssign: true,
                    assignmentStrategy: 'round-robin'
                })
            }
        })
    }

    const isLoading = assignmentsLoading || salespeopleLoading

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Lead Source Assignment</DialogTitle>
                    <DialogDescription>
                        Assign staff members to automatically handle leads from different sources.
                    </DialogDescription>
                </DialogHeader>

                {isLoading ? (
                    <Loader />
                ) : (
                    <div className="space-y-4">
                        {LEAD_SOURCES.map((source) => (
                            <div key={source.value} className="flex items-center gap-4">
                                <Label className="w-32 font-medium">{source.label}</Label>
                                <Select
                                    value={assignments[source.value] || ''}
                                    onValueChange={(value) => handleAssignmentChange(source.value, value)}
                                >
                                    <SelectTrigger className="flex-1">
                                        <SelectValue placeholder="Select staff member" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">None</SelectItem>
                                        {salespeople && salespeople.map((person: any) => (
                                            <SelectItem key={person._id} value={person._id}>
                                                {person.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        ))}

                        <div className="flex justify-end gap-2 pt-4">
                            <Button variant="outline" onClick={() => onOpenChange(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handleSave} disabled={isSaving}>
                                {isSaving ? 'Saving...' : 'Save Assignments'}
                            </Button>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    )
}

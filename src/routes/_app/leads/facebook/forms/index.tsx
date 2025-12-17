import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { useFormFieldMapping, useFormResync, useGetSavedForms } from 'services/facebook.service'
import { toast } from 'sonner'
import { FacebookLeadFormFieldMapper, FacebookLeadFormsList } from '~/components/leads/facebook/forms'
import { type FacebookForm, leadFieldMappings } from '~/components/leads/facebook/utils'
import { Loader } from '~/components/loader'
import { NoData } from '~/components/no-data'
import { PageContainer } from '~/components/page-container'
import { Button } from '~/components/ui/button'
import { Drawer, DrawerContent } from '~/components/ui/drawer'
import { LeadTypeAssignmentDialog } from '~/components/leads/lead-type-assignment-dialog'

export const Route = createFileRoute('/_app/leads/facebook/forms/')({
    component: RouteComponent,
})

function RouteComponent() {
    return <div><Page /></div>
}

const Page = () => {

    const [selectedForm, setSelectedFOrm] = useState<FacebookForm | null>(null)
    const [open, setOpen] = useState(false)
    const [assignmentDialogOpen, setAssignmentDialogOpen] = useState(false)

    const { data, isLoading } = useGetSavedForms()
    const { mutate } = useFormFieldMapping({
        onSuccess: () => {
            toast('Field mapping updated successfully')
            setOpen(false)
        },
        onError: (err) => {
            toast("Couldn't update", { description: err.message })
        }
    })

    const { mutate: resync, isPending: resyncPending } = useFormResync({

    })

    const onSelectForm = (form: FacebookForm) => {
        setOpen(true)
        setSelectedFOrm(form)
    }

    const handleClose = () => {
        setOpen(false)
    }

    const saveFormFieldMap = (formId: string, mappings: any) => {
        mutate({ formId, mappings })
    }

    const _resync = () => {
        resync()
    }

    if (isLoading) return <Loader />

    return (
        <PageContainer breadcrumbs={[{ title: 'Forms' }]} title='Facebook Forms' rightContent={
            <div className='flex gap-4'>
                <Button variant={'outline'} onClick={() => setAssignmentDialogOpen(true)}>Lead Assignment</Button>
                <Button variant={'outline'} isLoading={resyncPending} onClick={_resync}>Resync</Button>
            </div>
        }>
            {data && data.length > 0 ?
                <FacebookLeadFormsList forms={data} onSelectForm={onSelectForm} /> : <NoData />}
            {selectedForm && open ? <Drawer open={open} onOpenChange={setOpen} >
                <DrawerContent className='h-[100vh]'>
                    <FacebookLeadFormFieldMapper form={selectedForm} schemaFields={leadFieldMappings} onBack={handleClose} onSave={saveFormFieldMap} />
                </DrawerContent>
            </Drawer> : null}
            <LeadTypeAssignmentDialog open={assignmentDialogOpen} onOpenChange={setAssignmentDialogOpen} />
        </PageContainer>
    )
}

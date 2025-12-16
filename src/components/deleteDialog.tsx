import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "~/components/ui/dialog"
import { Button } from "~/components/ui/button"
import { Trash2 } from "lucide-react"
import type { ReactNode } from "react"

interface DeleteDialogProps {
    isOpen: boolean
    setIsOpen: (open: boolean) => void
    title?: string
    description?: string
    onDelete: () => void
    isDeleting?: boolean
    trigger?: ReactNode
}

export function DeleteDialog({
    isOpen,
    setIsOpen,
    title = "Delete Item",
    description = "Are you sure you want to delete this item? This action cannot be undone.",
    onDelete,
    isDeleting = false,
    trigger,
}: DeleteDialogProps) {
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                {trigger ?? (
                    <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4" />
                    </Button>
                )}
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsOpen(false)}>
                        Cancel
                    </Button>
                    <Button
                        variant="destructive"
                        onClick={onDelete}
                        disabled={isDeleting}
                        isLoading ={isDeleting}
                    >
                        {"Delete"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
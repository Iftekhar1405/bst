"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "~/components/ui/select";
import { LeadStage } from "./activity-dialog";
import { useCompleteFollowup } from "services/lead.service";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

export function CompleteFollowupDialog({ followup, open, setOpen }: { followup: any, open: boolean, setOpen: (v: boolean) => void }) {
    const [form, setForm] = useState({
        subject: "",
        description: "",
        newStage: "",
        callDetails: { direction: "outgoing", duration: 0, url: "" },
        emailDetails: { subject: "", body: "", replied: false },
        meetingDetails: { location: "", attendees: [] },
    });

    const queryClient = useQueryClient();

    const { mutate, isPending } = useCompleteFollowup({
        onSuccess: () => {
            toast.success('Followup completed succesfully');
            queryClient.invalidateQueries({ queryKey: ['leads', followup.leadId] });
            setOpen(false);
        },
        onError: (error: any) => {
            toast.error(error?.message || 'Failed to complete followup');
        },
    });


    const handleChange = (key: string, value: string | number) => setForm({ ...form, [key]: value });

    const handleSubmit = () => {
        mutate({ _id: followup._id, data: form })
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Complete Follow-up</DialogTitle>
                </DialogHeader>

                <div className="space-y-3">
                    <Input
                        placeholder="Subject"
                        value={form.subject}
                        onChange={(e) => handleChange("subject", e.target.value)}
                    />
                    <Textarea
                        placeholder="Description"
                        value={form.description}
                        onChange={(e) => handleChange("description", e.target.value)}
                    />

                    <Select onValueChange={(v) => handleChange("newStage", v)} value={form.newStage}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select new stage" />
                        </SelectTrigger>
                        <SelectContent>
                            {Object.entries(LeadStage).map(([key, value]) => <SelectItem value={value}>{key}</SelectItem>)}
                        </SelectContent>
                    </Select>

                    {/* Conditionally render fields */}
                    {followup.type === "call" && (
                        <div className="space-y-2">
                            <Select
                                onValueChange={(v) =>
                                    setForm({ ...form, callDetails: { ...form.callDetails, direction: v } })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Call Direction" defaultValue={'outgoing'} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="incoming">Incoming</SelectItem>
                                    <SelectItem value="outgoing">Outgoing</SelectItem>
                                </SelectContent>
                            </Select>
                            <Input
                                placeholder="Duration (minutes)"
                                type="number"
                                onChange={(e) =>
                                    setForm({ ...form, callDetails: { ...form.callDetails, duration: +e.target.value } })
                                }
                            />
                            <Input
                                placeholder="Recording URL"
                                onChange={(e) =>
                                    setForm({ ...form, callDetails: { ...form.callDetails, url: e.target.value } })
                                }
                            />
                        </div>
                    )}
                </div>

                <DialogFooter>
                    <Button onClick={handleSubmit} isLoading={isPending}>Mark as Completed</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

import { createFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { useGetLeadById, useUpdateLead } from 'services/lead.service';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Badge } from '~/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs';
import { Skeleton } from '~/components/ui/skeleton';
import {
  Mail,
  Phone,
  Calendar,
  User,
  Globe,
  Facebook,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  MessageSquare,
  PhoneCall,
  PhoneIncoming,
  MessageCircle,
  CalendarCheck,
  FileText,
  Handshake,
  Package,
  ClipboardPlus,
  ClipboardCheck,
  ClipboardX,
  Zap,
  RefreshCcw,
  Shuffle,
  CheckCircle,
  XCircle,
  Upload,
  FileCheck,
  FileSpreadsheet,
  Users,
  MapPin,
  Smartphone,
  Tag,
  TrendingUp,
  AlertTriangle,
  Repeat,
  Link2,
} from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { ActivityDialog } from '~/components/leads/activity-dialog';
import { FollowupDialog } from '~/components/leads/followup-dialog';
import { NoteDialog } from '~/components/leads/note-dialog';
import { ConvertLeadDialog } from '~/components/leads/convert-lead-dialog';
import { PageContainer } from '~/components/page-container';
import { useQueryState } from 'nuqs';
import { CompleteFollowupDialog } from '~/components/leads/complete-follow-up';
import { TSelect } from '~/components/tselect';

import { toast } from 'sonner';
import { useAuth } from '~/context/auth/context';
import { AccountRoles, AccountType } from '~/utills';
import { Loader } from '~/components/loader';

export const Route = createFileRoute('/_app/leads/$id/')({
  component: LeadProfileComponent,
});

const sourceIcons = {
  facebook: Facebook,
  website: Globe,
  indiaMart: Globe,
  myOperator: Phone,
};

const statusColors = {
  new: 'bg-blue-100 text-blue-800',
  contacted: 'bg-yellow-100 text-yellow-800',
  converted: 'bg-green-100 text-green-800',
  lost: 'bg-red-100 text-red-800',
};

export const activityIcons = {
  call: PhoneCall,
  email: Mail,
  meeting: CalendarCheck,
  call_made: PhoneCall,
  call_received: PhoneIncoming,
  whatsapp_message: MessageCircle,
  email_sent: Mail,
  meeting_scheduled: Calendar,
  meeting_done: CalendarCheck,
  proposal_sent: FileText,
  feedback_received: MessageSquare,
  negotiation_discussion: Handshake,
  sample_shared: Package,
  follow_up_created: ClipboardPlus,
  follow_up_completed: ClipboardCheck,
  follow_up_missed: ClipboardX,
  auto_lead_capture: Zap,
  lead_reopened: RefreshCcw,
  stage_changed: Shuffle,
  lead_converted: CheckCircle,
  lead_lost: XCircle,
  document_uploaded: Upload,
  quotation_approved: FileCheck,
  invoice_sent: FileSpreadsheet,
  facebook_lead_imported: Facebook,
  indiamart_lead_imported: Globe,
  google_ad_lead_imported: Globe,
  ivr_call_log: Phone,
  referral_lead_created: Users,
};

const priorityColors = {
  low: 'bg-gray-100 text-gray-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800',
};

function LeadProfileComponent() {
  const { id } = Route.useParams();
  const { data: lead, isLoading, refetch } = useGetLeadById(id);
  const { accountType, accountUser } = useAuth()

  const [activityDialogOpen, setActivityDialogOpen] = useState(false);
  const [followupDialogOpen, setFollowupDialogOpen] = useState(false);
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [convertDialogOpen, setConvertDialogOpen] = useState(false);
  const [tab, setTab] = useQueryState('tab', { defaultValue: 'activities' })
  const [open, setOpen] = useState(false)
  const [followup, setFollowup] = useState<any>()




  const { mutate } = useUpdateLead({
    onSuccess: () => {
      refetch()
      toast('Assigned succesfully')
    },
    onError: (err) => {
      toast('Unable to assign', { description: err.message })
    }
  })




  const handleOpenFollowupCompletionDialog = (newfollowup: any) => {

    setFollowup(newfollowup)
    setOpen(true)

  }

  const isBstAdmin = accountType == AccountType.BST && accountUser.role == AccountRoles.BST_ADMIN;

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="p-6">
        <p className="text-center text-muted-foreground">Lead not found</p>
      </div>
    );
  }

  const SourceIcon = sourceIcons[lead.firstSource as keyof typeof sourceIcons] || Globe;

  return (
    <PageContainer
      title={lead.name || ''}
      breadcrumbs={[{ title: 'Leads', href: '/leads' }, { title: 'Profile' }]}
      rightContent={
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={() => setActivityDialogOpen(true)}>
            <Plus className="w-4 h-4 md:mr-2" />
            <span className="hidden md:inline">Add Activity</span>
          </Button>
          <Button size="sm" variant="outline" onClick={() => setFollowupDialogOpen(true)}>
            <Calendar className="w-4 h-4 md:mr-2" />
            <span className="hidden md:inline">Schedule Followup</span>
          </Button>
          <Button size="sm" variant="outline" onClick={() => setNoteDialogOpen(true)} className="sm:flex">
            <MessageSquare className="w-4 h-4 md:mr-2" />
            <span className="hidden md:inline">Add Note</span>
          </Button>
          {isBstAdmin ? <Button size="sm" variant="outline" onClick={() => setConvertDialogOpen(true)} className="lg:flex">
            <span className="">Convert Lead</span>
          </Button> : null}
        </div>
      }
    >
      <div className='flex flex-col gap-6'>
        {/* Lead Type & Quality Badges */}
        <div className="flex gap-2 flex-wrap">
          {(lead as any).leadType && (
            <Badge variant="outline" className="text-sm">
              <Tag className="h-3 w-3 mr-1" />
              Type: {(lead as any).leadType}
            </Badge>
          )}
          {(lead as any).leadQuality && (
            <Badge variant="outline" className="text-sm">
              <TrendingUp className="h-3 w-3 mr-1" />
              Quality: {(lead as any).leadQuality}
            </Badge>
          )}
          {(lead as any).priority && (
            <Badge variant="outline" className={priorityColors[(lead as any).priority as keyof typeof priorityColors]}>
              <AlertTriangle className="h-3 w-3 mr-1" />
              Priority: {(lead as any).priority}
            </Badge>
          )}
          {(lead as any).isRepeatLead && (
            <Badge className="bg-orange-100 text-orange-800">
              <Repeat className="h-3 w-3 mr-1" />
              Repeat Lead
            </Badge>
          )}
          {(lead as any).linkedLead && (
            <Badge variant="outline">
              <Link2 className="h-3 w-3 mr-1" />
              Linked Lead
            </Badge>
          )}
        </div>

        {/* Main Lead Information */}
        <Card>
          <CardHeader>
            <CardTitle>Lead Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 pb-4">
              {/* Contact Information */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>Primary Phone</span>
                </div>
                <p className="font-medium">{lead.phoneNumber}</p>
              </div>

              {(lead as any).alternateNo && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>Alternate Phone</span>
                  </div>
                  <p className="font-medium">{(lead as any).alternateNo}</p>
                </div>
              )}

              {(lead as any).whatsappNo && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </div>
                  <p className="font-medium">{(lead as any).whatsappNo}</p>
                </div>
              )}

              {lead.email && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>Email</span>
                  </div>
                  <p className="font-medium">{lead.email}</p>
                </div>
              )}

              {/* Source & Status */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <SourceIcon className="h-4 w-4" />
                  <span>First Source</span>
                </div>
                <p className="font-medium capitalize">{lead.firstSource}</p>
              </div>

              {(lead as any).latestSources && (lead as any).latestSources.length > 0 && (
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground">Latest Sources</div>
                  <div className="flex gap-1 flex-wrap">
                    {(lead as any).latestSources.map((source: string, idx: number) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {source}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <div className="text-sm text-muted-foreground">Stage</div>
                <Badge variant="outline" className="text-sm">
                  {lead.currentStage}
                </Badge>
              </div>

              <div className="space-y-1">
                <div className="text-sm text-muted-foreground">Status</div>
                <Badge className={statusColors[lead.status as keyof typeof statusColors]}>
                  {lead.status}
                </Badge>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span>Assigned To</span>
                </div>
                <p className="font-medium">{lead?.assignedTo?.name || '-'}</p>
              </div>

              {/* Dates */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Created</span>
                </div>
                <p className="font-medium">
                  {format(new Date(lead.createdAt), 'MMM dd, yyyy HH:mm')}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Last Updated</span>
                </div>
                <p className="font-medium">
                  {format(new Date(lead.updatedAt), 'MMM dd, yyyy HH:mm')}
                </p>
              </div>

              {(lead as any).lastContactDate && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Last Contact</span>
                  </div>
                  <p className="font-medium">
                    {format(new Date((lead as any).lastContactDate), 'MMM dd, yyyy')}
                  </p>
                </div>
              )}

              {(lead as any).nextFollowUpDate && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Next Follow-up</span>
                  </div>
                  <p className="font-medium">
                    {format(new Date((lead as any).nextFollowUpDate), 'MMM dd, yyyy')}
                  </p>
                </div>
              )}

              {/* Address */}
              {(lead as any).address && (
                <div className="space-y-1 sm:col-span-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>Address</span>
                  </div>
                  <p className="font-medium">
                    {(lead as any).address.city && `${(lead as any).address.city}, `}
                    {(lead as any).address.state && `${(lead as any).address.state}, `}
                    {(lead as any).address.country}
                  </p>
                </div>
              )}

              {/* Product Interest */}
              {(lead as any).monthlyBill && (lead as any).monthlyBill > 0 && (
                <div className="space-y-1 sm:col-span-2 lg:col-span-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Package className="h-4 w-4" />
                    <span>Monthly Bill</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="outline">
                      {lead.monthlyBill}/- Rs.
                    </Badge>
                  </div>
                </div>
              )}

              {/* Conversion Info */}
              {(lead as any).isConverted && (
                <>
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Converted To</div>
                    <Badge className="bg-green-100 text-green-800">
                      {(lead as any).convertedTo}
                    </Badge>
                  </div>
                  {(lead as any).conversionDate && (
                    <div className="space-y-1">
                      <div className="text-sm text-muted-foreground">Conversion Date</div>
                      <p className="font-medium">
                        {format(new Date((lead as any).conversionDate), 'MMM dd, yyyy')}
                      </p>
                    </div>
                  )}
                </>
              )}

              {/* Description */}
              {lead.description && (
                <div className="space-y-1 sm:col-span-2 lg:col-span-3">
                  <div className="text-sm text-muted-foreground">Description</div>
                  <p className="text-sm">{lead.description}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Facebook Metadata */}
        {(lead as any).facebookMetadata && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Facebook className="h-5 w-5" />
                Facebook Campaign Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {(lead as any).facebookMetadata.campaignName && (
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Campaign</div>
                    <p className="font-medium">{(lead as any).facebookMetadata.campaignName}</p>
                    {(lead as any).facebookMetadata.campaignId && (
                      <p className="text-xs text-muted-foreground">ID: {(lead as any).facebookMetadata.campaignId}</p>
                    )}
                  </div>
                )}

                {(lead as any).facebookMetadata.adsetName && (
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Ad Set</div>
                    <p className="font-medium">{(lead as any).facebookMetadata.adsetName}</p>
                    {(lead as any).facebookMetadata.adsetId && (
                      <p className="text-xs text-muted-foreground">ID: {(lead as any).facebookMetadata.adsetId}</p>
                    )}
                  </div>
                )}

                {(lead as any).facebookMetadata.adName && (
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Ad</div>
                    <p className="font-medium">{(lead as any).facebookMetadata.adName}</p>
                    {(lead as any).facebookMetadata.adId && (
                      <p className="text-xs text-muted-foreground">ID: {(lead as any).facebookMetadata.adId}</p>
                    )}
                  </div>
                )}

                {(lead as any).facebookMetadata.formName && (
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Form</div>
                    <p className="font-medium">{(lead as any).facebookMetadata.formName}</p>
                    {(lead as any).facebookMetadata.formId && (
                      <p className="text-xs text-muted-foreground">ID: {(lead as any).facebookMetadata.formId}</p>
                    )}
                  </div>
                )}

                {(lead as any).facebookMetadata.pageId && (
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Page ID</div>
                    <p className="font-medium">{(lead as any).facebookMetadata.pageId}</p>
                  </div>
                )}

                {(lead as any).facebookMetadata.leadgenId && (
                  <div className="space-y-1">
                    <div className="text-sm text-muted-foreground">Leadgen ID</div>
                    <p className="font-medium">{(lead as any).facebookMetadata.leadgenId}</p>
                  </div>
                )}

                {/* UTM Parameters */}
                {((lead as any).facebookMetadata.utmSource ||
                  (lead as any).facebookMetadata.utmMedium ||
                  (lead as any).facebookMetadata.utmCampaign) && (
                    <div className="space-y-1 sm:col-span-2 lg:col-span-3">
                      <div className="text-sm text-muted-foreground font-semibold">UTM Parameters</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-2">
                        {(lead as any).facebookMetadata.utmSource && (
                          <div>
                            <span className="text-xs text-muted-foreground">Source: </span>
                            <span className="text-sm font-medium">{(lead as any).facebookMetadata.utmSource}</span>
                          </div>
                        )}
                        {(lead as any).facebookMetadata.utmMedium && (
                          <div>
                            <span className="text-xs text-muted-foreground">Medium: </span>
                            <span className="text-sm font-medium">{(lead as any).facebookMetadata.utmMedium}</span>
                          </div>
                        )}
                        {(lead as any).facebookMetadata.utmCampaign && (
                          <div>
                            <span className="text-xs text-muted-foreground">Campaign: </span>
                            <span className="text-sm font-medium">{(lead as any).facebookMetadata.utmCampaign}</span>
                          </div>
                        )}
                        {(lead as any).facebookMetadata.utmTerm && (
                          <div>
                            <span className="text-xs text-muted-foreground">Term: </span>
                            <span className="text-sm font-medium">{(lead as any).facebookMetadata.utmTerm}</span>
                          </div>
                        )}
                        {(lead as any).facebookMetadata.utmContent && (
                          <div>
                            <span className="text-xs text-muted-foreground">Content: </span>
                            <span className="text-sm font-medium">{(lead as any).facebookMetadata.utmContent}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Source Details */}
        {lead.sourceDetails && (
          <Card>
            <CardHeader>
              <CardTitle>Raw Source Data</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pb-4">
                {Object.entries(lead.sourceDetails).map(([key, value]) => {
                  if (key === '_id' || key === '__v' || !value) return null;
                  return (
                    <div key={key} className="space-y-1">
                      <div className="text-muted-foreground capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                      <div className="font-medium">
                        {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tabs for Activities, Followups, Notes */}
        <Tabs className="space-y-4" value={tab} onValueChange={setTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="activities">
              Activities ({lead.activities?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="followups">
              Follow-ups ({lead.followups?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="notes">
              Notes ({lead.notes?.length || 0})
            </TabsTrigger>

          </TabsList>

          {/* Activities Tab */}
          <TabsContent value="activities">
            <Card>
              <CardHeader>
                <CardTitle>Activity Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                {lead.activities && lead.activities.length > 0 ? (
                  <div className="space-y-4">
                    {lead.activities.map((activity: any) => {
                      const Icon = activityIcons[activity.activityType as keyof typeof activityIcons] || Calendar;
                      return (
                        <div key={activity._id} className="flex gap-4 pb-4 border-b last:border-0">
                          <div className="bg-primary/10 p-2 rounded-full h-fit">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{activity.subject}</p>
                              <Badge variant="outline" className="text-xs">
                                {activity.activityType}
                              </Badge>
                            </div>
                            {activity.description && (
                              <p className="text-sm text-muted-foreground mt-1">
                                {activity.description}
                              </p>
                            )}
                            {(activity.prevStage || activity.newStage) && (
                              <p className="text-sm text-muted-foreground mt-1">
                                Stage: {activity.prevStage} → {activity.newStage}
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground mt-2">
                              {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                              {activity.performedBy?.name && ` by ${activity.performedBy.name}`}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    No activities yet
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Followups Tab */}
          <TabsContent value="followups">
            <Card>
              <CardHeader>
                <CardTitle>Scheduled Follow-ups</CardTitle>
              </CardHeader>
              <CardContent>
                {lead.followups && lead.followups.length > 0 ? (
                  <div className="space-y-4">
                    {lead.followups.map((followup: any) => {
                      const isOverdue = new Date(followup.dueDate) < new Date() && !followup.isCompleted;
                      const StatusIcon = followup.isCompleted ? CheckCircle2 : isOverdue ? AlertCircle : Clock;
                      return (
                        <div key={followup._id} className="flex gap-4 pb-4 border-b last:border-0">
                          <div className={`p-2 rounded-full h-fit ${followup.isCompleted ? 'bg-green-100' : isOverdue ? 'bg-red-100' : 'bg-yellow-100'
                            }`}>
                            <StatusIcon className={`h-5 w-5 ${followup.isCompleted ? 'text-green-600' : isOverdue ? 'text-red-600' : 'text-yellow-600'
                              }`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs capitalize">
                                {followup.type}
                              </Badge>
                              <Badge className={priorityColors[followup.priority as keyof typeof priorityColors]}>
                                {followup.priority}
                              </Badge>
                              {followup.isCompleted && (
                                <Badge className="bg-green-100 text-green-800">Completed</Badge>
                              )}
                              {isOverdue && (
                                <Badge className="bg-red-100 text-red-800">Overdue</Badge>
                              )}
                            </div>
                            {followup.notes && (
                              <p className="text-sm text-muted-foreground mt-1">
                                {followup.notes}
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground mt-2">
                              Due: {format(new Date(followup.dueDate), 'MMM dd, yyyy HH:mm')}
                            </p>
                            {followup.completedAt && (
                              <p className="text-xs text-muted-foreground">
                                Completed: {format(new Date(followup.completedAt), 'MMM dd, yyyy HH:mm')}
                              </p>
                            )}
                          </div>
                          {!followup.isCompleted ?
                            <Button variant={'ghost'} onClick={() => handleOpenFollowupCompletionDialog(followup)}><CheckCircle2 /> Mark Done</Button>
                            : null}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    No follow-ups scheduled
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notes Tab */}
          <TabsContent value="notes">
            <Card>
              <CardHeader>
                <CardTitle>Notes</CardTitle>
              </CardHeader>
              <CardContent>
                {lead.notes && lead.notes.length > 0 ? (
                  <div className="space-y-4 pb-4">
                    {lead.notes.map((note: any) => (
                      <div key={note._id} className={`pb-4 border-b last:border-0 ${(note.isImportant ? 'font-bold' : '')}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">{note.category}</Badge>
                          <span className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(note.createdAt), { addSuffix: true })}
                            {note.createdBy?.name && ` by ${note.createdBy.name}`}
                          </span>
                        </div>
                        <p className="text-sm">{note.content}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">
                    No notes added
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>

        {/* Dialogs */}
        <ActivityDialog
          open={activityDialogOpen}
          onOpenChange={setActivityDialogOpen}
          leadId={id}
        />
        <FollowupDialog
          open={followupDialogOpen}
          onOpenChange={setFollowupDialogOpen}
          leadId={id}
        />
        <NoteDialog
          open={noteDialogOpen}
          onOpenChange={setNoteDialogOpen}
          leadId={id}
        />
        <ConvertLeadDialog
          open={convertDialogOpen}
          onOpenChange={setConvertDialogOpen}
          leadId={id}
          leadName={lead.name}
        />
        {open && followup ?
          <CompleteFollowupDialog
            followup={followup}
            open={open}
            setOpen={setOpen}
          /> : null}
      </div>
    </PageContainer>
  );
}

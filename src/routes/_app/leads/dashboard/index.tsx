import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Alert, AlertDescription } from '~/components/ui/alert';
import { Button } from '~/components/ui/button';
import { Badge } from '~/components/ui/badge';
import { Skeleton } from '~/components/ui/skeleton';
import {
  useGetDashboardStats,
  useGetRecentActivity,
  useGetFollowUpAlerts,
  useGetDueFollowups,
  useGetOverdueFollowups,
  type Followup
} from 'services/lead.service';
import {
  Users,
  UserCheck,
  TrendingUp,
  Percent,
  Plus,
  Upload,
  FileText,
  Phone,
  Mail,
  Calendar,
  AlertCircle,
  Clock,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { PageContainer } from '~/components/page-container';
import { activityIcons } from '../$id';
import { useAuth } from '~/context/auth/context';

export const Route = createFileRoute('/_app/leads/dashboard/')({
  component: DashboardComponent,
});

function DashboardComponent() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: recentActivity, isLoading: activityLoading } = useGetRecentActivity();
  const { data: followupAlerts } = useGetFollowUpAlerts();
  const { data: dueFollowups, isLoading: dueLoading } = useGetDueFollowups();
  const { data: overdueFollowups, isLoading: overdueLoading } = useGetOverdueFollowups();
  
  const [showAllOverdue, setShowAllOverdue] = useState(false);
  const [showAllDue, setShowAllDue] = useState(false);
  
  const INITIAL_DISPLAY_COUNT = 10;

  return (
    <PageContainer title='Lead Management Dashboard' breadcrumbs={[{ title: 'Lead Dashboard' }]} rightContent={
      <div className="flex flex-wrap gap-2">
        <Link to="/leads/new">
          <Button size="sm">
            <Plus className="w-4 h-4 md:mr-2" />
            <span className="hidden sm:inline">Add Lead</span>
          </Button>
        </Link>
        <Button size="sm" variant="outline" className="hidden md:flex">
          <Upload className="w-4 h-4 md:mr-2" />
          <span className="hidden md:inline">Bulk Import</span>
        </Button>
        <Link to="/leads/reports">
          <Button size="sm" variant="outline" className="hidden lg:flex">
            <FileText className="w-4 h-4 md:mr-2" />
            <span className="hidden md:inline">View Reports</span>
          </Button>
        </Link>
      </div>
    }>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Card className='pb-4'>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <>
                <div className="text-2xl font-bold">{stats?.totalLeads || 0}</div>
                <p className="text-xs text-muted-foreground">All time leads</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Leads</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <>
                <div className="text-2xl font-bold">{stats?.activeLeads || 0}</div>
                <p className="text-xs text-muted-foreground">Currently active</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Converted</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <>
                <div className="text-2xl font-bold">{stats?.convertedLeads || 0}</div>
                <p className="text-xs text-muted-foreground">Successfully converted</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <Skeleton className="h-8 w-20" />
            ) : (
              <>
                <div className="text-2xl font-bold">
                  {stats?.conversionRate?.toFixed(1) || 0}%
                </div>
                <p className="text-xs text-muted-foreground">Overall conversion</p>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Followup Alerts */}
      {followupAlerts && (followupAlerts.dueToday > 0 || followupAlerts.overdue > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {followupAlerts.dueToday > 0 && (
            <Alert className="border-yellow-500 bg-yellow-50">
              <Clock className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                <strong>{followupAlerts.dueToday}</strong> follow-up{followupAlerts.dueToday > 1 ? 's' : ''} due today
              </AlertDescription>
            </Alert>
          )}
          {followupAlerts.overdue > 0 && (
            <Alert className="border-red-500 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                <strong>{followupAlerts.overdue}</strong> overdue follow-up{followupAlerts.overdue > 1 ? 's' : ''}
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}

      {/* Follow-ups Due (Today / Overdue) */}
      {((dueFollowups && dueFollowups.length > 0) || (overdueFollowups && overdueFollowups.length > 0)) && (
        <Card className='mb-4'>
          <CardHeader>
            <CardTitle>Follow-ups Due</CardTitle>
            <CardDescription>Today and overdue follow-ups</CardDescription>
          </CardHeader>
          <CardContent>
            {overdueLoading || dueLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {overdueFollowups && overdueFollowups.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-red-600">Overdue ({overdueFollowups.length})</h4>
                      {overdueFollowups.length > INITIAL_DISPLAY_COUNT && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowAllOverdue(!showAllOverdue)}
                          className="text-xs h-7"
                        >
                          {showAllOverdue ? (
                            <>
                              <ChevronUp className="h-3 w-3 mr-1" />
                              Show Less
                            </>
                          ) : (
                            <>
                              <ChevronDown className="h-3 w-3 mr-1" />
                              Show All ({overdueFollowups.length})
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                    {(showAllOverdue ? overdueFollowups : overdueFollowups.slice(0, INITIAL_DISPLAY_COUNT)).map((followup: Followup) => (
                      <Link key={followup._id} to={`/leads/$id`} params={{ id: followup.leadId }} search={{ tab: 'followups' }}>
                        <div className="flex items-start gap-4 pb-3 mb-3 border-b last:border-0 hover:bg-muted/50 p-2 rounded">
                          <div className="bg-red-100 p-2 rounded-full">
                            <AlertCircle className="h-5 w-5 text-red-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium">{followup.type}</p>
                              <Badge variant="outline" className="text-xs bg-red-50">
                                {new Date(followup.dueDate).toLocaleDateString()}
                              </Badge>
                            </div>
                            {followup.notes && (
                              <p className="text-sm text-muted-foreground mt-1">
                                {followup.notes}
                              </p>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
                {dueFollowups && dueFollowups.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold text-yellow-600">Due Today ({dueFollowups.length})</h4>
                      {dueFollowups.length > INITIAL_DISPLAY_COUNT && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowAllDue(!showAllDue)}
                          className="text-xs h-7"
                        >
                          {showAllDue ? (
                            <>
                              <ChevronUp className="h-3 w-3 mr-1" />
                              Show Less
                            </>
                          ) : (
                            <>
                              <ChevronDown className="h-3 w-3 mr-1" />
                              Show All ({dueFollowups.length})
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                    {(showAllDue ? dueFollowups : dueFollowups.slice(0, INITIAL_DISPLAY_COUNT)).map((followup: Followup) => (
                      <Link key={followup._id} to={`/leads/$id`} params={{ id: followup.leadId }} search={{ tab: 'followups' }}>
                        <div className="flex items-start gap-4 pb-3 mb-3 border-b last:border-0 hover:bg-muted/50 p-2 rounded">
                          <div className="bg-yellow-100 p-2 rounded-full">
                            <Clock className="h-5 w-5 text-yellow-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium capitalize">{followup.type}</p>
                              <Badge variant="outline" className="text-xs bg-yellow-50">
                                {new Date(followup.dueDate).toLocaleDateString()}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {followup.priority}
                              </Badge>
                            </div>
                            {followup.notes && (
                              <p className="text-sm text-muted-foreground mt-1">
                                {followup.notes}
                              </p>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Recent Activity */}
      <Card className='mb-4 pb-4'>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Last 10 activities across all leads</CardDescription>
        </CardHeader>
        <CardContent>
          {activityLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-start gap-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : recentActivity && recentActivity.length > 0 ? (
            <div className="space-y-4">
              {recentActivity.map((activity: any) => {
                const Icon = activityIcons[activity.activityType as keyof typeof activityIcons] || Calendar;
                return (
                  <Link to={`/leads/$id`} params={{ id: activity.leadId }}>
                    <div key={activity._id} className="flex items-start gap-4 pb-4 border-b last:border-0">
                      <div className="bg-primary/10 p-2 rounded-full">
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
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                          {activity.performedBy?.name && ` by ${activity.performedBy.name}`}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No recent activity</p>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pb-8">
            <Link to="/leads">
              <Button variant="outline" className="w-full justify-start">
                <Users className="w-4 h-4 mr-2" />
                View All Leads
              </Button>
            </Link>
            <Link to="/leads/new">
              <Button variant="outline" className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Add New Lead
              </Button>
            </Link>
            <Link to="/leads/reports">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                View Reports
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  );
}

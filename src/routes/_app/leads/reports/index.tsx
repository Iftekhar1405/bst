import { createFileRoute } from '@tanstack/react-router';
import { useGetLeadsByStage, useGetSourceConversionStats, useGetTeamPerformance, useGetFollowupStatistics } from 'services/lead.service';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '~/components/ui/card';
import { Skeleton } from '~/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '~/components/ui/table';
import { TrendingUp, Target, Award } from 'lucide-react';
import { Progress } from '~/components/ui/progress';
import { PageContainer } from '~/components/page-container';
import { LeadStage } from '~/components/leads/activity-dialog';

export const Route = createFileRoute('/_app/leads/reports/')({
  component: Page,
});


function Page() {
  return (
    <PageContainer breadcrumbs={[{ title: 'Dashboard', href: '/leads/dashboard' }, { title: 'Reports' }]} title='Lead Reports'>
      <ReportsComponent />
    </PageContainer>
  )
}

function ReportsComponent() {

  const { data: leadsByStage, isLoading: stageLoading } = useGetLeadsByStage();
  const { data: sourceConversionStats, isLoading: sourceLoading } = useGetSourceConversionStats();
  const { data: teamPerformance, isLoading: teamLoading } = useGetTeamPerformance();
  const { data: followupStats, isLoading: followupLoading } = useGetFollowupStatistics();

  const calculateFunnel = () => {
    if (!leadsByStage) return [];

    const stageOrder = Object.values(LeadStage);
    const stageMap = new Map(leadsByStage.map((s: any) => [s._id, s.count]));

    return stageOrder.map(stage => ({
      stage,
      count: stageMap.get(stage) || 0,
    }));
  };

  const funnelData = calculateFunnel();
  const sum = funnelData.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="p-6 space-y-6">

      {/* Conversion Funnel */}
      <Card>
        <CardHeader>
          <CardTitle>Conversion Funnel</CardTitle>
          <CardDescription>Lead progression through stages</CardDescription>
        </CardHeader>
        <CardContent>
          {stageLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : (
            <div className="space-y-4 pb-4">
              {funnelData.map((item, index) => {
                const percentage = (item.count / sum) * 100;

                return (
                  <div key={item.stage} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{item.stage}</span>
                        <span className="text-sm text-muted-foreground">
                          ({item.count} leads)
                        </span>
                      </div>
                    </div>
                    <Progress value={percentage} className="h-8" />
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Source Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Source Performance</CardTitle>
          <CardDescription>Lead generation by source</CardDescription>
        </CardHeader>
        <CardContent>
          {sourceLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
          ) : sourceConversionStats && sourceConversionStats.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pb-4">
              {sourceConversionStats.map((source: any) => {
                return (
                  <Card key={source._id}>
                    <CardHeader className="py-3">
                      <CardTitle className="text-sm font-medium capitalize">
                        {source._id}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 pb-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Captured</span>
                          <span className="font-semibold">{source.total}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Converted</span>
                          <span className="font-semibold">{source.converted}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Rate</span>
                          <span className="font-semibold text-green-600">
                            {source.conversionRate.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No data available</p>
          )}
        </CardContent>
      </Card>

      {/* Team Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Team Performance</CardTitle>
          <CardDescription>Sales team lead conversion statistics</CardDescription>
        </CardHeader>
        <CardContent>
          {teamLoading ? (
            <Skeleton className="h-64 w-full" />
          ) : teamPerformance && teamPerformance.length > 0 ? (
            <div className="rounded-md border mb-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sales Person</TableHead>
                    <TableHead className="text-right">Assigned</TableHead>
                    <TableHead className="text-right">Converted</TableHead>
                    <TableHead className="text-right">Conversion Rate</TableHead>
                    <TableHead className="text-right">Pending Follow-ups</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teamPerformance.map((person: any) => (
                    <TableRow key={person._id}>
                      <TableCell className="font-medium">{person.name}</TableCell>
                      <TableCell className="text-right">{person.assigned}</TableCell>
                      <TableCell className="text-right">{person.converted}</TableCell>
                      <TableCell className="text-right">
                        <span className={`font-semibold ${person.conversionRate > 30 ? 'text-green-600' :
                          person.conversionRate > 20 ? 'text-yellow-600' :
                            'text-red-600'
                          }`}>
                          {person.conversionRate.toFixed(1)}%
                        </span>
                      </TableCell>
                      <TableCell className="text-right">{person.pending}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No team data available</p>
          )}
        </CardContent>
      </Card>

      {/* Follow-up Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Follow-ups</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {followupLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <>
                <div className="text-2xl font-bold">{followupStats?.completed || 0}</div>
                <p className="text-xs text-muted-foreground pb-4">This month</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Follow-ups</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {followupLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <>
                <div className="text-2xl font-bold">{followupStats?.pending || 0}</div>
                <p className="text-xs text-muted-foreground">Scheduled</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Missed Follow-ups</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {followupLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <>
                <div className="text-2xl font-bold">{followupStats?.missed || 0}</div>
                <p className="text-xs text-muted-foreground text-red-600">Needs attention</p>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

'use client';

import { useQuery } from '@tanstack/react-query';
import { LineChart } from 'lucide-react';
import { analyticsApi } from '@/lib/services';
import { PageHeader } from '@/components/dashboard/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaTrend, LineTrend, SkillRadar } from '@/components/charts';
import { EmptyState } from '@/components/empty-state';
import { Skeleton } from '@/components/ui/skeleton';

export default function AnalyticsPage() {
  const { data, isLoading } = useQuery({ queryKey: ['analytics'], queryFn: analyticsApi.overview });

  if (isLoading || !data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid gap-6 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-72" />
          ))}
        </div>
      </div>
    );
  }

  const hasData =
    data.resumeScoreHistory.length ||
    data.interviewScores.length ||
    data.dsaProgress.length ||
    data.learningProgress.length;

  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="Track your preparation progress over time." />

      {!hasData ? (
        <Card>
          <CardContent className="p-6">
            <EmptyState
              icon={LineChart}
              title="No analytics yet"
              description="Use the modules — analyze resumes, run interviews and solve problems — to populate your analytics."
            />
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Resume Score History</CardTitle>
            </CardHeader>
            <CardContent>
              {data.resumeScoreHistory.length ? (
                <AreaTrend data={data.resumeScoreHistory} xKey="date" yKey="score" />
              ) : (
                <EmptyChart />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Interview Scores</CardTitle>
            </CardHeader>
            <CardContent>
              {data.interviewScores.length ? (
                <LineTrend data={data.interviewScores} xKey="date" yKey="score" />
              ) : (
                <EmptyChart />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>DSA Progress</CardTitle>
            </CardHeader>
            <CardContent>
              {data.dsaProgress.length ? (
                <AreaTrend data={data.dsaProgress} xKey="date" yKey="solved" />
              ) : (
                <EmptyChart />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Learning Progress</CardTitle>
            </CardHeader>
            <CardContent>
              {data.learningProgress.length ? (
                <SkillRadar data={data.learningProgress} />
              ) : (
                <EmptyChart />
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function EmptyChart() {
  return (
    <p className="flex h-[260px] items-center justify-center text-sm text-muted-foreground">
      Not enough data yet
    </p>
  );
}

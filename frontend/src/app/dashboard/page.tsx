'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  Activity,
  Brain,
  Building2,
  FileText,
  Flame,
  Mic,
  Sparkles,
  Target,
} from 'lucide-react';
import { analyticsApi } from '@/lib/services';
import { StatCard } from '@/components/dashboard/stat-card';
import { BarTrend } from '@/components/charts';
import { ScoreRing } from '@/components/score-ring';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/empty-state';
import { formatDate } from '@/lib/utils';

export default function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: analyticsApi.dashboard,
  });

  if (isLoading || !data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-24 w-full" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  const { dsaProgress, interviewProgress, mlPrediction, recentActivities } = data;

  return (
    <div className="space-y-6">
      {/* Welcome card */}
      <Card className="overflow-hidden border-0 bg-brand-gradient text-white">
        <CardContent className="flex flex-col gap-4 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-white/80">Welcome back,</p>
            <h2 className="text-3xl font-bold">{data.welcome.name} 👋</h2>
            <p className="mt-2 max-w-md text-white/80">
              Here&apos;s your placement preparation overview. Keep the momentum going!
            </p>
          </div>
          <Button className="bg-white text-primary hover:bg-white/90" asChild>
            <Link href="/dashboard/resume">
              <Sparkles className="h-4 w-4" /> Analyze resume
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Resume Strength"
          value={`${data.resumeScore}%`}
          icon={FileText}
          hint="Latest analysis"
        />
        <StatCard label="ATS Score" value={`${data.atsScore}%`} icon={Target} hint="Latest resume" />
        <StatCard
          label="DSA Solved"
          value={dsaProgress.total}
          icon={Activity}
          hint={`${dsaProgress.streak} day streak`}
        />
        <StatCard
          label="Mock Interviews"
          value={interviewProgress.completed}
          icon={Mic}
          hint={`Avg ${interviewProgress.averageScore}%`}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Weekly activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly DSA Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <BarTrend data={data.weekly} xKey="day" yKey="count" />
          </CardContent>
        </Card>

        {/* ML prediction */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-primary" /> ML Resume Score
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-3">
            {mlPrediction ? (
              <>
                <ScoreRing value={mlPrediction.score} label="score" />
                <Badge variant={mlPrediction.label === 'Strong' ? 'success' : mlPrediction.label === 'Average' ? 'warning' : 'destructive'}>
                  {mlPrediction.label}
                </Badge>
                <p className="text-center text-xs text-muted-foreground">
                  Predicted by {mlPrediction.model} ({Math.round(mlPrediction.confidence * 100)}% confidence)
                </p>
              </>
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Analyze a resume to see your ML prediction.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* DSA breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>DSA Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: 'Easy', value: dsaProgress.easy, color: 'bg-emerald-500' },
              { label: 'Medium', value: dsaProgress.medium, color: 'bg-amber-500' },
              { label: 'Hard', value: dsaProgress.hard, color: 'bg-rose-500' },
            ].map((d) => (
              <div key={d.label} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${d.color}`} /> {d.label}
                </span>
                <span className="font-semibold">{d.value}</span>
              </div>
            ))}
            <div className="flex items-center gap-2 rounded-lg bg-accent p-3 text-sm">
              <Flame className="h-4 w-4 text-orange-500" />
              <span className="font-medium">{dsaProgress.streak} day streak</span>
            </div>
          </CardContent>
        </Card>

        {/* Target companies */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-primary" /> Target Companies
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.targetCompanies.length ? (
              <div className="flex flex-wrap gap-2">
                {data.targetCompanies.map((c) => (
                  <Badge key={c} variant="secondary">
                    {c}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Set your target companies in your{' '}
                <Link href="/dashboard/profile" className="text-primary hover:underline">
                  profile
                </Link>
                .
              </p>
            )}
          </CardContent>
        </Card>

        {/* Recent activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {recentActivities.length ? (
              <ul className="space-y-3">
                {recentActivities.slice(0, 5).map((a) => (
                  <li key={a.id} className="flex items-start gap-3 text-sm">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-gradient" />
                    <div>
                      <p className="font-medium">{a.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {a.detail ? `${a.detail} · ` : ''}
                        {formatDate(a.at)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState icon={Activity} title="No activity yet" description="Start a module to see your activity here." />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

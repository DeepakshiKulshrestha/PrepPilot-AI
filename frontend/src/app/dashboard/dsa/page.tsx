'use client';

import * as React from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Flame, ListChecks, Loader2, Plus, Trash2 } from 'lucide-react';
import { dsaApi } from '@/lib/services';
import { getErrorMessage } from '@/lib/api';
import { PageHeader } from '@/components/dashboard/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BarTrend, DonutChart } from '@/components/charts';
import { EmptyState } from '@/components/empty-state';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate } from '@/lib/utils';

const TOPICS = [
  'Arrays', 'Strings', 'Linked List', 'Stacks & Queues', 'Trees', 'Graphs',
  'Dynamic Programming', 'Greedy', 'Backtracking', 'Binary Search', 'Heaps', 'Tries',
];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'] as const;

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  topic: z.string().min(1),
  difficulty: z.enum(DIFFICULTIES),
  url: z.string().url('Enter a valid URL').optional().or(z.literal('')),
});
type FormValues = z.infer<typeof schema>;

export default function DsaPage() {
  const queryClient = useQueryClient();
  const [open, setOpen] = React.useState(false);

  const { data: stats } = useQuery({ queryKey: ['dsa-stats'], queryFn: dsaApi.stats });
  const { data: problems, isLoading } = useQuery({ queryKey: ['dsa-list'], queryFn: dsaApi.list });

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } =
    useForm<FormValues>({
      resolver: zodResolver(schema),
      defaultValues: { topic: 'Arrays', difficulty: 'Medium' },
    });

  const add = useMutation({
    mutationFn: (values: FormValues) =>
      dsaApi.add({ ...values, url: values.url || undefined }),
    onSuccess: () => {
      toast.success('Problem added!');
      setOpen(false);
      reset({ title: '', topic: 'Arrays', difficulty: 'Medium', url: '' });
      void queryClient.invalidateQueries({ queryKey: ['dsa-stats'] });
      void queryClient.invalidateQueries({ queryKey: ['dsa-list'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const remove = useMutation({
    mutationFn: (id: string) => dsaApi.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['dsa-stats'] });
      void queryClient.invalidateQueries({ queryKey: ['dsa-list'] });
    },
  });

  const donutData = stats
    ? [
        { name: 'Easy', value: stats.easy },
        { name: 'Medium', value: stats.medium },
        { name: 'Hard', value: stats.hard },
      ].filter((d) => d.value > 0)
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="DSA Tracker"
        description="Track your problem-solving progress and build a streak."
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="gradient">
                <Plus className="h-4 w-4" /> Add problem
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add solved problem</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit((v) => add.mutate(v))} className="space-y-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input placeholder="Two Sum" {...register('title')} />
                  {errors.title && <p className="text-xs text-destructive">{errors.title.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Topic</Label>
                    <Select value={watch('topic')} onValueChange={(v) => setValue('topic', v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {TOPICS.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Difficulty</Label>
                    <Select
                      value={watch('difficulty')}
                      onValueChange={(v) => setValue('difficulty', v as FormValues['difficulty'])}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {DIFFICULTIES.map((d) => (
                          <SelectItem key={d} value={d}>
                            {d}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>URL (optional)</Label>
                  <Input placeholder="https://leetcode.com/problems/..." {...register('url')} />
                  {errors.url && <p className="text-xs text-destructive">{errors.url.message}</p>}
                </div>
                <Button type="submit" variant="gradient" className="w-full" disabled={add.isPending}>
                  {add.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                  Add problem
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Solved" value={stats?.total ?? 0} icon={ListChecks} />
        <StatCard label="Current Streak" value={`${stats?.streak ?? 0}d`} icon={Flame} accent="text-orange-500" />
        <StatCard label="Medium" value={stats?.medium ?? 0} icon={ListChecks} accent="text-amber-500" />
        <StatCard label="Hard" value={stats?.hard ?? 0} icon={ListChecks} accent="text-rose-500" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Progress</CardTitle>
          </CardHeader>
          <CardContent>
            {stats && <BarTrend data={stats.weekly} xKey="day" yKey="count" />}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>By Difficulty</CardTitle>
          </CardHeader>
          <CardContent>
            {donutData.length ? (
              <DonutChart data={donutData} />
            ) : (
              <p className="py-12 text-center text-sm text-muted-foreground">No data yet</p>
            )}
          </CardContent>
        </Card>
      </div>

      {stats && stats.byTopic.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Topic-wise Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <BarTrend data={stats.byTopic} xKey="topic" yKey="count" />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Solved Problems</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <Skeleton className="h-40 w-full" />
          ) : problems && problems.length > 0 ? (
            <div className="divide-y">
              {problems.map((p) => (
                <div key={p.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium">{p.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {p.topic} · {formatDate(p.solvedAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={
                        p.difficulty === 'Easy'
                          ? 'success'
                          : p.difficulty === 'Medium'
                            ? 'warning'
                            : 'destructive'
                      }
                    >
                      {p.difficulty}
                    </Badge>
                    <Button variant="ghost" size="icon" onClick={() => remove.mutate(p.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={ListChecks}
              title="No problems tracked yet"
              description="Add your first solved problem to start building your streak."
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

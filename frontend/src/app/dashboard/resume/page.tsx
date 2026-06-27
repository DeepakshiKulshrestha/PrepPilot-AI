'use client';

import * as React from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { FileText, Loader2, Sparkles, UploadCloud, Trash2 } from 'lucide-react';
import { resumeApi } from '@/lib/services';
import { getErrorMessage } from '@/lib/api';
import { PageHeader } from '@/components/dashboard/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScoreRing } from '@/components/score-ring';
import { EmptyState } from '@/components/empty-state';
import { Skeleton } from '@/components/ui/skeleton';
import type { ResumeAnalysis } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export default function ResumePage() {
  const queryClient = useQueryClient();
  const fileInput = React.useRef<HTMLInputElement>(null);
  const [selected, setSelected] = React.useState<ResumeAnalysis | null>(null);

  const { data: resumes, isLoading } = useQuery({ queryKey: ['resumes'], queryFn: resumeApi.list });

  const analyze = useMutation({
    mutationFn: (file: File) => resumeApi.analyze(file),
    onSuccess: (result) => {
      toast.success('Resume analyzed!');
      setSelected(result);
      void queryClient.invalidateQueries({ queryKey: ['resumes'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const remove = useMutation({
    mutationFn: (id: string) => resumeApi.remove(id),
    onSuccess: () => {
      toast.success('Resume deleted');
      setSelected(null);
      void queryClient.invalidateQueries({ queryKey: ['resumes'] });
    },
  });

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) analyze.mutate(file);
  };

  const active = selected ?? resumes?.[0] ?? null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Resume Analyzer"
        description="Upload your resume for instant ATS analysis and improvement suggestions."
        action={
          <Button variant="gradient" onClick={() => fileInput.current?.click()} disabled={analyze.isPending}>
            {analyze.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4" />}
            Upload resume
          </Button>
        }
      />
      <input ref={fileInput} type="file" accept="application/pdf" className="hidden" onChange={onFile} />

      {isLoading ? (
        <Skeleton className="h-96 w-full" />
      ) : !active ? (
        <Card>
          <CardContent className="p-6">
            <EmptyState
              icon={FileText}
              title="No resume analyzed yet"
              description="Upload a PDF resume to get your ATS score, strengths and tailored suggestions."
              action={
                <Button variant="gradient" onClick={() => fileInput.current?.click()}>
                  <UploadCloud className="h-4 w-4" /> Upload your first resume
                </Button>
              }
            />
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Scores */}
          <Card>
            <CardHeader>
              <CardTitle>Scores</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6">
              <div className="flex gap-8">
                <ScoreRing value={active.atsScore} label="ATS" />
                <ScoreRing value={active.strengthScore} label="Strength" />
              </div>
              {active.mlPrediction && (
                <div className="w-full rounded-xl bg-accent p-4 text-center">
                  <p className="text-xs uppercase text-muted-foreground">ML Prediction</p>
                  <p className="mt-1 text-2xl font-bold">{active.mlPrediction.score}</p>
                  <Badge
                    variant={
                      active.mlPrediction.label === 'Strong'
                        ? 'success'
                        : active.mlPrediction.label === 'Average'
                          ? 'warning'
                          : 'destructive'
                    }
                  >
                    {active.mlPrediction.label}
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Summary & suggestions */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" /> Summary & Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <p className="text-sm text-muted-foreground">{active.summary}</p>

              <div>
                <h4 className="mb-2 text-sm font-semibold">Detected skills</h4>
                <div className="flex flex-wrap gap-2">
                  {active.parsed.skills.length ? (
                    active.parsed.skills.map((s) => (
                      <Badge key={s} variant="secondary">
                        {s}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-sm text-muted-foreground">None detected</span>
                  )}
                </div>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-semibold">Missing keywords</h4>
                <div className="flex flex-wrap gap-2">
                  {active.missingKeywords.map((k) => (
                    <Badge key={k} variant="warning">
                      {k}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-semibold">Improvement suggestions</h4>
                <ul className="space-y-2">
                  {active.suggestions.map((s, i) => (
                    <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2 text-sm font-semibold">Recommended skills to add</h4>
                <div className="flex flex-wrap gap-2">
                  {active.recommendedSkills.map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* History */}
      {resumes && resumes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>History</CardTitle>
          </CardHeader>
          <CardContent className="divide-y">
            {resumes.map((r) => (
              <div key={r.id} className="flex items-center justify-between py-3">
                <button className="flex items-center gap-3 text-left" onClick={() => setSelected(r)}>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">{r.fileName}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</p>
                  </div>
                </button>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">ATS {r.atsScore}</Badge>
                  <Button variant="ghost" size="icon" onClick={() => remove.mutate(r.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

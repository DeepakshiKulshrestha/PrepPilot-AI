'use client';

import * as React from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Loader2, Mic, RefreshCw } from 'lucide-react';
import { companyApi, interviewApi } from '@/lib/services';
import { getErrorMessage } from '@/lib/api';
import { PageHeader } from '@/components/dashboard/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScoreRing } from '@/components/score-ring';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { InterviewSession } from '@/lib/types';

const ROLES = [
  'Software Engineer',
  'Frontend Engineer',
  'Backend Engineer',
  'Full Stack Engineer',
  'Data Scientist',
  'ML Engineer',
];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export default function InterviewPage() {
  const { data: companies } = useQuery({ queryKey: ['companies'], queryFn: companyApi.list });

  const [company, setCompany] = React.useState('Google');
  const [role, setRole] = React.useState('Software Engineer');
  const [difficulty, setDifficulty] = React.useState('Medium');
  const [session, setSession] = React.useState<InterviewSession | null>(null);
  const [answers, setAnswers] = React.useState<Record<number, string>>({});

  const start = useMutation({
    mutationFn: () => interviewApi.start({ company, role, difficulty }),
    onSuccess: (result) => {
      setSession(result);
      setAnswers({});
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const submit = useMutation({
    mutationFn: () => {
      if (!session) throw new Error('No active session');
      const payload = session.questions.map((_, index) => ({
        questionIndex: index,
        answer: answers[index]?.trim() || 'No answer provided.',
      }));
      return interviewApi.submit(session.id, payload);
    },
    onSuccess: (result) => {
      setSession(result);
      toast.success('Interview evaluated!');
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const reset = () => {
    setSession(null);
    setAnswers({});
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Mock Interview"
        description="Practice real interview rounds and get AI-scored feedback."
        action={
          session ? (
            <Button variant="outline" onClick={reset}>
              <RefreshCw className="h-4 w-4" /> New interview
            </Button>
          ) : null
        }
      />

      {!session && (
        <Card>
          <CardHeader>
            <CardTitle>Configure your interview</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Company</Label>
              <Select value={company} onValueChange={setCompany}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(companies ?? ['Google']).map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Difficulty</Label>
              <Select value={difficulty} onValueChange={setDifficulty}>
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
            <div className="sm:col-span-3">
              <Button variant="gradient" onClick={() => start.mutate()} disabled={start.isPending}>
                {start.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mic className="h-4 w-4" />}
                Start interview
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {session && session.evaluation && (
        <Card>
          <CardHeader>
            <CardTitle>Evaluation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap justify-center gap-6">
              <ScoreRing value={session.evaluation.overallScore} label="Overall" />
              <ScoreRing value={session.evaluation.technicalScore} label="Technical" />
              <ScoreRing value={session.evaluation.communicationScore} label="Comm." />
              <ScoreRing value={session.evaluation.confidenceScore} label="Confidence" />
            </div>
            <div>
              <h4 className="mb-2 text-sm font-semibold">Suggestions for improvement</h4>
              <ul className="space-y-2">
                {session.evaluation.suggestions.map((s, i) => (
                  <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      {session && (
        <div className="space-y-4">
          {session.questions.map((q, index) => (
            <Card key={q.id}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      q.category === 'Technical'
                        ? 'default'
                        : q.category === 'HR'
                          ? 'secondary'
                          : 'warning'
                    }
                  >
                    {q.category}
                  </Badge>
                  <CardTitle className="text-base">Question {index + 1}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm">{q.question}</p>
                {session.evaluation ? (
                  <div className="rounded-lg bg-accent p-3 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Your answer: </span>
                    {q.answer}
                  </div>
                ) : (
                  <Textarea
                    placeholder="Type your answer..."
                    value={answers[index] ?? ''}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [index]: e.target.value }))}
                    rows={4}
                  />
                )}
              </CardContent>
            </Card>
          ))}

          {!session.evaluation && (
            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              onClick={() => submit.mutate()}
              disabled={submit.isPending}
            >
              {submit.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Submit for evaluation
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

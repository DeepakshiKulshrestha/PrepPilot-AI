'use client';

import * as React from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { FileText, Loader2, Send, Trash2, UploadCloud } from 'lucide-react';
import { ragApi } from '@/lib/services';
import { getErrorMessage } from '@/lib/api';
import { PageHeader } from '@/components/dashboard/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/empty-state';
import { formatDate } from '@/lib/utils';
import type { RagAnswer } from '@/lib/types';

export default function StudyPage() {
  const queryClient = useQueryClient();
  const fileInput = React.useRef<HTMLInputElement>(null);
  const [question, setQuestion] = React.useState('');
  const [answer, setAnswer] = React.useState<RagAnswer | null>(null);

  const { data: docs } = useQuery({ queryKey: ['study-docs'], queryFn: ragApi.list });

  const ingest = useMutation({
    mutationFn: (file: File) => ragApi.ingest(file),
    onSuccess: () => {
      toast.success('Document ingested!');
      void queryClient.invalidateQueries({ queryKey: ['study-docs'] });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const ask = useMutation({
    mutationFn: (q: string) => ragApi.query(q),
    onSuccess: (result) => setAnswer(result),
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const remove = useMutation({
    mutationFn: (id: string) => ragApi.remove(id),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['study-docs'] }),
  });

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) ingest.mutate(file);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="RAG Study Assistant"
        description="Upload your notes and ask grounded questions with source citations."
        action={
          <Button variant="gradient" onClick={() => fileInput.current?.click()} disabled={ingest.isPending}>
            {ingest.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4" />}
            Upload document
          </Button>
        }
      />
      <input
        ref={fileInput}
        type="file"
        accept="application/pdf,text/plain,.ppt,.pptx"
        className="hidden"
        onChange={onFile}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Q&A */}
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Ask your documents</CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (question.trim()) ask.mutate(question);
                }}
                className="flex gap-2"
              >
                <Input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="e.g. What is the time complexity of quicksort?"
                  disabled={ask.isPending}
                />
                <Button type="submit" variant="gradient" size="icon" disabled={ask.isPending || !question.trim()}>
                  {ask.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                </Button>
              </form>
            </CardContent>
          </Card>

          {answer && (
            <Card>
              <CardHeader>
                <CardTitle>Answer</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="whitespace-pre-wrap text-sm">{answer.answer}</p>
                <div>
                  <h4 className="mb-2 text-sm font-semibold">Sources</h4>
                  <div className="space-y-2">
                    {answer.sources.map((s, i) => (
                      <div key={i} className="rounded-lg border bg-accent/40 p-3">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="flex items-center gap-1.5 text-xs font-medium">
                            <FileText className="h-3.5 w-3.5" /> {s.document}
                          </span>
                          <Badge variant="secondary">{Math.round(s.score * 100)}% match</Badge>
                        </div>
                        <p className="line-clamp-3 text-xs text-muted-foreground">{s.paragraph}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Documents */}
        <Card>
          <CardHeader>
            <CardTitle>Your Documents</CardTitle>
          </CardHeader>
          <CardContent>
            {docs && docs.length > 0 ? (
              <div className="space-y-2">
                {docs.map((d) => (
                  <div key={d.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{d.fileName}</p>
                      <p className="text-xs text-muted-foreground">
                        {d.chunks} chunks · {formatDate(d.createdAt)}
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => remove.mutate(d.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={FileText}
                title="No documents yet"
                description="Upload notes or interview experiences to get started."
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

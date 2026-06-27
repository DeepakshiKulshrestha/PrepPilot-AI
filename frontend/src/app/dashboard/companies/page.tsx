'use client';

import * as React from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Building2, ExternalLink, Loader2 } from 'lucide-react';
import { companyApi } from '@/lib/services';
import { getErrorMessage } from '@/lib/api';
import { PageHeader } from '@/components/dashboard/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import type { CompanyPrepPlan } from '@/lib/types';

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-muted-foreground">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default function CompaniesPage() {
  const { data: companies, isLoading } = useQuery({
    queryKey: ['companies'],
    queryFn: companyApi.list,
  });
  const [active, setActive] = React.useState<string | null>(null);
  const [plan, setPlan] = React.useState<CompanyPrepPlan | null>(null);

  const fetchPlan = useMutation({
    mutationFn: (company: string) => companyApi.plan(company),
    onSuccess: (result) => setPlan(result),
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const select = (company: string) => {
    setActive(company);
    fetchPlan.mutate(company);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Company Preparation"
        description="Get a tailored prep plan for your target company."
      />

      {isLoading ? (
        <Skeleton className="h-20 w-full" />
      ) : (
        <div className="flex flex-wrap gap-2">
          {companies?.map((company) => (
            <button
              key={company}
              onClick={() => select(company)}
              className={cn(
                'flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-all',
                active === company
                  ? 'border-transparent bg-brand-gradient text-white shadow-md'
                  : 'bg-card hover:border-primary/40',
              )}
            >
              <Building2 className="h-4 w-4" />
              {company}
            </button>
          ))}
        </div>
      )}

      {fetchPlan.isPending && (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      )}

      {plan && !fetchPlan.isPending && (
        <div className="space-y-6">
          <Tabs defaultValue="process">
            <TabsList className="flex-wrap">
              <TabsTrigger value="process">Process</TabsTrigger>
              <TabsTrigger value="topics">Topics</TabsTrigger>
              <TabsTrigger value="questions">Questions</TabsTrigger>
              <TabsTrigger value="tips">Tips & Resources</TabsTrigger>
            </TabsList>

            <TabsContent value="process">
              <div className="grid gap-4 md:grid-cols-2">
                <ListCard title="Interview Process" items={plan.interviewProcess} />
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">CS Subjects</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {plan.csSubjects.map((s) => (
                        <Badge key={s} variant="secondary">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="topics">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Important DSA Topics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {plan.dsaTopics.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="questions">
              <div className="grid gap-4 md:grid-cols-3">
                <ListCard title="HR Questions" items={plan.hrQuestions} />
                <ListCard title="Technical Questions" items={plan.technicalQuestions} />
                <ListCard title="Project Questions" items={plan.projectQuestions} />
              </div>
            </TabsContent>

            <TabsContent value="tips">
              <div className="grid gap-4 md:grid-cols-2">
                <ListCard title="Preparation Tips" items={plan.preparationTips} />
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Recommended Resources</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {plan.recommendedResources.map((r) => (
                        <li key={r.url}>
                          <a
                            href={r.url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 text-sm text-primary hover:underline"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            {r.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      )}

      {!active && !fetchPlan.isPending && (
        <Card>
          <CardContent className="p-6">
            <EmptyHint />
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function EmptyHint() {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary">
        <Building2 className="h-7 w-7" />
      </div>
      <h3 className="mt-4 font-semibold">Select a company</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        Choose a company above to generate a complete preparation plan.
      </p>
    </div>
  );
}

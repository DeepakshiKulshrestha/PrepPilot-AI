'use client';

import * as React from 'react';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { authApi, companyApi } from '@/lib/services';
import { getErrorMessage } from '@/lib/api';
import { useAuth } from '@/hooks/use-auth';
import { PageHeader } from '@/components/dashboard/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn, getInitials } from '@/lib/utils';

const ROLES = [
  'Software Engineer',
  'Frontend Engineer',
  'Backend Engineer',
  'Full Stack Engineer',
  'Data Scientist',
  'ML Engineer',
];

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const { data: companies } = useQuery({ queryKey: ['companies'], queryFn: companyApi.list });

  const [name, setName] = React.useState(user?.name ?? '');
  const [targetRole, setTargetRole] = React.useState(user?.targetRole ?? '');
  const [targetCompanies, setTargetCompanies] = React.useState<string[]>(user?.targetCompanies ?? []);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    if (user) {
      setName(user.name);
      setTargetRole(user.targetRole ?? '');
      setTargetCompanies(user.targetCompanies);
    }
  }, [user]);

  const toggleCompany = (company: string) => {
    setTargetCompanies((prev) =>
      prev.includes(company) ? prev.filter((c) => c !== company) : [...prev, company],
    );
  };

  const save = async () => {
    setSaving(true);
    try {
      const updated = await authApi.updateProfile({ name, targetRole, targetCompanies });
      setUser(updated);
      toast.success('Profile updated!');
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <div className="space-y-6">
      <PageHeader title="Profile" description="Manage your account and preparation preferences." />

      <Card>
        <CardContent className="flex items-center gap-4 p-6">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="text-lg">{getInitials(user.name)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-lg font-semibold">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Account details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Full name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={user.email} disabled />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Target role</Label>
            <div className="flex flex-wrap gap-2">
              {ROLES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setTargetRole(r)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-sm transition-colors',
                    targetRole === r
                      ? 'border-transparent bg-brand-gradient text-white'
                      : 'hover:border-primary/40',
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Target companies</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(companies ?? []).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => toggleCompany(c)}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-sm transition-colors',
                  targetCompanies.includes(c)
                    ? 'border-transparent bg-brand-gradient text-white'
                    : 'hover:border-primary/40',
                )}
              >
                {c}
              </button>
            ))}
          </div>
          {targetCompanies.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {targetCompanies.map((c) => (
                <Badge key={c} variant="secondary">
                  {c}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Button variant="gradient" onClick={save} disabled={saving}>
        {saving && <Loader2 className="h-4 w-4 animate-spin" />}
        Save changes
      </Button>
    </div>
  );
}

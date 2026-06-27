'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/logo';
import { NAV_ITEMS } from './sidebar-nav';
import { cn } from '@/lib/utils';

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col border-r bg-card">
      <div className="flex h-16 items-center border-b px-6">
        <Logo href="/dashboard" />
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'bg-brand-gradient text-white shadow-md shadow-primary/25'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground',
              )}
            >
              <item.icon className="h-4.5 w-4.5 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-4">
        <div className="rounded-xl bg-gradient-to-br from-violet-500/10 to-blue-500/10 p-4">
          <p className="text-sm font-medium">Need a boost?</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Ask your AI mentor for a personalized roadmap.
          </p>
          <Link
            href="/dashboard/mentor"
            className="mt-3 inline-block text-xs font-semibold text-primary hover:underline"
          >
            Open mentor →
          </Link>
        </div>
      </div>
    </div>
  );
}

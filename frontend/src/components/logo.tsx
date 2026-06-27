import Link from 'next/link';
import { Rocket } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className, href = '/' }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn('flex items-center gap-2 font-bold', className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-white shadow-lg shadow-primary/30">
        <Rocket className="h-4 w-4" />
      </span>
      <span className="text-lg tracking-tight">
        PrepPilot <span className="gradient-text">AI</span>
      </span>
    </Link>
  );
}

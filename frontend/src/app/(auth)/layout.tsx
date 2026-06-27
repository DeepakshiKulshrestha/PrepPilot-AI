import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '@/components/logo';
import { ThemeToggle } from '@/components/theme-toggle';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Form side */}
      <div className="relative flex flex-col px-6 py-8">
        <div className="flex items-center justify-between">
          <Logo />
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">{children}</div>
        </div>
        <Link
          href="/"
          className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
      </div>

      {/* Visual side */}
      <div className="relative hidden overflow-hidden bg-brand-gradient lg:block">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute -top-20 left-1/3 h-96 w-96 animate-float rounded-full bg-white/20 blur-3xl" />
        <div className="relative flex h-full flex-col justify-center p-16 text-white">
          <h2 className="max-w-md text-4xl font-bold leading-tight">
            Your AI co-pilot for landing the dream job.
          </h2>
          <p className="mt-4 max-w-md text-white/80">
            Resume analysis, mock interviews, DSA tracking, an AI mentor and more — all in one place.
          </p>
          <ul className="mt-8 space-y-3 text-white/90">
            {['ATS resume scoring', 'AI mock interviews', 'Company-specific prep', 'Progress analytics'].map(
              (item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-sm">
                    ✓
                  </span>
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

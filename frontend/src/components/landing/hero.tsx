'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 animate-float rounded-full bg-violet-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -top-20 right-1/4 h-96 w-96 animate-float rounded-full bg-blue-500/20 blur-3xl [animation-delay:2s]" />

      <div className="container relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm shadow-sm"
        >
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-muted-foreground">AI-Powered Placement Preparation</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-4xl text-balance text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-7xl"
        >
          Land your dream job with your{' '}
          <span className="gradient-text">AI placement co-pilot</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
        >
          Analyze your resume, master company-specific prep, ace AI mock interviews, track DSA
          progress and learn from your own notes — all in one beautiful platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button variant="gradient" size="lg" asChild>
            <Link href="/signup">
              Start preparing free <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="#features">Explore features</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-16 max-w-5xl"
        >
          <div className="rounded-2xl border bg-card p-2 shadow-2xl shadow-primary/10">
            <div className="grid grid-cols-2 gap-3 rounded-xl bg-gradient-to-br from-violet-500/10 to-blue-500/10 p-6 sm:grid-cols-4">
              {[
                { label: 'ATS Score', value: '92%' },
                { label: 'Mock Interviews', value: '1.2k+' },
                { label: 'DSA Solved', value: '480' },
                { label: 'Companies', value: '7+' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg bg-card/60 p-4 text-center backdrop-blur">
                  <div className="gradient-text text-3xl font-bold">{stat.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { UploadCloud, BrainCircuit, Target, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: UploadCloud,
    title: 'Upload your resume',
    desc: 'Drop in your PDF resume and let our AI parse skills, projects and experience.',
  },
  {
    icon: BrainCircuit,
    title: 'Get AI insights',
    desc: 'Receive ATS scores, an ML strength prediction and tailored improvement suggestions.',
  },
  {
    icon: Target,
    title: 'Practice & prepare',
    desc: 'Run mock interviews, follow company prep plans and track your DSA progress.',
  },
  {
    icon: TrendingUp,
    title: 'Track & improve',
    desc: 'Watch your scores climb with analytics dashboards and a personal AI mentor.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-muted/30 py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight">How it works</h2>
          <p className="mt-4 text-muted-foreground">From upload to offer in four simple steps.</p>
        </div>

        <div className="relative mt-16 grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 top-8 hidden h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block" />
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border bg-card shadow-lg">
                <step.icon className="h-7 w-7 text-primary" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-5 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

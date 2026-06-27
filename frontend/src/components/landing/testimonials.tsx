'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { getInitials } from '@/lib/utils';

const testimonials = [
  {
    name: 'Aarav Sharma',
    role: 'SDE Intern @ Amazon',
    quote:
      'PrepPilot’s mock interviews felt incredibly real. The scored feedback helped me fix my weak spots before the actual loop.',
  },
  {
    name: 'Priya Verma',
    role: 'Software Engineer @ Microsoft',
    quote:
      'The resume analyzer instantly showed me the keywords I was missing. My ATS score jumped from 61 to 90.',
  },
  {
    name: 'Rohan Mehta',
    role: 'Analyst @ Goldman Sachs',
    quote:
      'Company-specific prep plans saved me weeks. I knew exactly what to focus on for each round.',
  },
  {
    name: 'Sneha Iyer',
    role: 'Final-year CS student',
    quote:
      'The DSA tracker and daily streaks kept me consistent. The analytics made my progress feel real.',
  },
  {
    name: 'Karan Singh',
    role: 'ML Engineer @ Adobe',
    quote:
      'Asking questions from my own notes with the RAG assistant was a game changer during revision.',
  },
  {
    name: 'Ananya Gupta',
    role: 'SDE @ Atlassian',
    quote:
      'The AI mentor gave me a clear roadmap. It felt like having a senior engineer in my pocket.',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight">Loved by future engineers</h2>
          <p className="mt-4 text-muted-foreground">
            Students across top companies trust PrepPilot AI for their placement journey.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="rounded-xl border bg-card p-6 shadow-sm"
            >
              <div className="mb-3 flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-sm text-muted-foreground">“{t.quote}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gradient text-xs font-semibold text-white">
                  {getInitials(t.name)}
                </span>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

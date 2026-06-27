'use client';

import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    q: 'Is PrepPilot AI free to use?',
    a: 'Yes. You can sign up and use the core modules for free. The platform works fully out of the box, including AI features which fall back to smart offline responses when no API key is configured.',
  },
  {
    q: 'Do I need an AI API key?',
    a: 'No. PrepPilot ships with a deterministic mock AI provider so every feature works immediately. Add a Google Gemini API key in the backend env to enable live AI — no code changes required.',
  },
  {
    q: 'Which companies are supported for prep?',
    a: 'Google, Microsoft, Amazon, Goldman Sachs, Adobe, Atlassian and Oracle are built in, with AI-generated plans available for any other company.',
  },
  {
    q: 'How does the resume analyzer work?',
    a: 'We extract text from your PDF, parse skills/projects/experience, then combine heuristic and AI analysis with an ML model to produce an ATS score and improvement suggestions.',
  },
  {
    q: 'Is my data secure?',
    a: 'Your data is stored in your own MongoDB instance and protected behind JWT authentication. You control your documents and can delete them anytime.',
  },
];

export function FAQ() {
  const [open, setOpen] = React.useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-muted/30 py-24">
      <div className="container max-w-3xl">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight">Frequently asked questions</h2>
          <p className="mt-4 text-muted-foreground">Everything you need to know about PrepPilot AI.</p>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="overflow-hidden rounded-xl border bg-card">
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium"
              >
                {faq.q}
                <ChevronDown
                  className={cn(
                    'h-5 w-5 shrink-0 text-muted-foreground transition-transform',
                    open === i && 'rotate-180',
                  )}
                />
              </button>
              <div
                className={cn(
                  'grid transition-all duration-300',
                  open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm text-muted-foreground">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

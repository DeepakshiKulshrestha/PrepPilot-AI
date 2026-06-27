'use client';

import { motion } from 'framer-motion';
import {
  Bot,
  Building2,
  FileText,
  LineChart,
  ListChecks,
  MessagesSquare,
  Mic,
  Sparkles,
} from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'AI Resume Analyzer',
    desc: 'Upload your PDF resume for instant ATS scoring, strength analysis, missing keywords and actionable improvements.',
  },
  {
    icon: Building2,
    title: 'Company Preparation',
    desc: 'Tailored interview process, DSA topics, CS subjects and curated questions for Google, Amazon, Microsoft and more.',
  },
  {
    icon: Mic,
    title: 'AI Mock Interviews',
    desc: 'Practice HR, technical and project rounds. Get scored on technical depth, communication and confidence.',
  },
  {
    icon: ListChecks,
    title: 'DSA Tracker',
    desc: 'Track solved problems by difficulty and topic, build daily streaks and visualize weekly progress.',
  },
  {
    icon: Bot,
    title: 'AI Career Mentor',
    desc: 'Chat with an AI mentor for career advice, roadmaps, project ideas and personalized interview tips.',
  },
  {
    icon: MessagesSquare,
    title: 'RAG Study Assistant',
    desc: 'Upload notes & interview experiences and get grounded answers with source citations.',
  },
  {
    icon: LineChart,
    title: 'Analytics',
    desc: 'Beautiful dashboards for resume history, interview scores and learning progress over time.',
  },
  {
    icon: Sparkles,
    title: 'ML Score Predictor',
    desc: 'A scikit-learn model predicts your resume strength from key features — right inside your dashboard.',
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight">Everything you need to get placed</h2>
          <p className="mt-4 text-muted-foreground">
            Eight powerful, AI-driven modules working together to maximize your offer rate.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
              className="group rounded-xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-lg shadow-primary/25">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

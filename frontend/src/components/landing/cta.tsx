'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTA() {
  return (
    <section className="relative py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-brand-gradient p-12 text-center shadow-2xl shadow-primary/30 sm:p-16"
        >
          <div className="pointer-events-none absolute inset-0 grid-pattern opacity-20" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight text-white">
              Ready to ace your next placement?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80">
              Join thousands of students preparing smarter with their AI co-pilot. Start free today.
            </p>
            <div className="mt-8 flex justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                <Link href="/signup">
                  Get started for free <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

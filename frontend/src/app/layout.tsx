import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'PrepPilot AI — AI-Powered Placement Preparation Platform',
  description:
    'Prepare for internships and placements with AI: resume ATS analysis, company prep, mock interviews, DSA tracking, an AI career mentor, and RAG study assistant.',
  keywords: ['placement', 'interview prep', 'ATS', 'resume analyzer', 'DSA', 'AI mentor'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

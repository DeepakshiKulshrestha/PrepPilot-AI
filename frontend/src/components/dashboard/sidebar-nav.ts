import {
  Bot,
  Building2,
  FileText,
  LayoutDashboard,
  LineChart,
  ListChecks,
  Mic,
  MessagesSquare,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Resume Analyzer', href: '/dashboard/resume', icon: FileText },
  { label: 'Company Prep', href: '/dashboard/companies', icon: Building2 },
  { label: 'Mock Interview', href: '/dashboard/interview', icon: Mic },
  { label: 'DSA Tracker', href: '/dashboard/dsa', icon: ListChecks },
  { label: 'Career Mentor', href: '/dashboard/mentor', icon: Bot },
  { label: 'Study Assistant', href: '/dashboard/study', icon: MessagesSquare },
  { label: 'Analytics', href: '/dashboard/analytics', icon: LineChart },
];

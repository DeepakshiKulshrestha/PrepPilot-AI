/**
 * Lightweight heuristic resume text extraction. Provides a reliable baseline
 * that works without AI; the AI layer enriches these results when available.
 */

const SKILL_DICTIONARY = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Go', 'Rust',
  'React', 'Next.js', 'Node.js', 'Express', 'Angular', 'Vue', 'Svelte',
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'GraphQL', 'REST',
  'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform',
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'scikit-learn',
  'Pandas', 'NumPy', 'SQL', 'NoSQL', 'HTML', 'CSS', 'Tailwind',
  'Git', 'Linux', 'Data Structures', 'Algorithms', 'System Design',
];

export interface ParsedResume {
  name?: string;
  skills: string[];
  projects: { title: string; description?: string; technologies?: string[] }[];
  experience: { company: string; role: string; duration?: string; description?: string }[];
  education: { institution: string; degree?: string; year?: string }[];
  certifications: string[];
}

const sectionMatch = (text: string, keywords: string[]): string => {
  const lines = text.split(/\r?\n/);
  const result: string[] = [];
  let capture = false;
  for (const line of lines) {
    const lower = line.toLowerCase().trim();
    if (keywords.some((k) => lower.startsWith(k))) {
      capture = true;
      continue;
    }
    if (capture && /^[a-z ]{3,30}:?$/.test(lower) && keywords.every((k) => !lower.startsWith(k))) {
      // Likely a new section header.
      if (/(experience|education|projects|skills|certification|summary|contact)/.test(lower)) {
        capture = false;
      }
    }
    if (capture && line.trim()) result.push(line.trim());
  }
  return result.join('\n');
};

export const parseResumeText = (text: string): ParsedResume => {
  const skills = SKILL_DICTIONARY.filter((skill) =>
    new RegExp(`\\b${skill.replace(/[.+]/g, '\\$&')}\\b`, 'i').test(text),
  );

  // Name: first non-empty line that looks like a person's name.
  const firstLines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const name = firstLines.find((l) => /^[A-Z][a-zA-Z]+(\s[A-Z][a-zA-Z]+){1,2}$/.test(l));

  const certifications = (text.match(/certified[^\n.]{0,60}/gi) ?? [])
    .map((c) => c.trim())
    .slice(0, 10);

  // Naive project extraction from a Projects section.
  const projectSection = sectionMatch(text, ['projects', 'personal projects']);
  const projects = projectSection
    .split(/\n/)
    .filter((l) => l.length > 12)
    .slice(0, 6)
    .map((line) => ({ title: line.slice(0, 80) }));

  const expSection = sectionMatch(text, ['experience', 'work experience', 'employment']);
  const experience = expSection
    .split(/\n/)
    .filter((l) => l.length > 10)
    .slice(0, 6)
    .map((line) => ({ company: line.slice(0, 60), role: 'Role' }));

  const eduSection = sectionMatch(text, ['education', 'academic']);
  const education = eduSection
    .split(/\n/)
    .filter((l) => l.length > 6)
    .slice(0, 4)
    .map((line) => ({ institution: line.slice(0, 80) }));

  return { name, skills, projects, experience, education, certifications };
};

export const estimateExperienceYears = (text: string): number => {
  const years = Array.from(text.matchAll(/(20\d{2})/g)).map((m) => Number(m[1]));
  if (years.length < 2) return 0;
  const span = Math.max(...years) - Math.min(...years);
  return Math.max(0, Math.min(span, 15));
};

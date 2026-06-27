import pdfParse from 'pdf-parse';
import { Resume } from '../models/Resume';
import { Analytics } from '../models/Analytics';
import { ApiError } from '../utils/ApiError';
import {
  ParsedResume,
  estimateExperienceYears,
  parseResumeText,
} from '../utils/resumeParser';
import { generateJsonOrFallback } from './ai';
import { mlService } from './ml.service';

interface AiResumeInsights {
  atsScore: number;
  strengthScore: number;
  summary: string;
  missingKeywords: string[];
  suggestions: string[];
  recommendedSkills: string[];
}

const heuristicInsights = (parsed: ParsedResume, text: string): AiResumeInsights => {
  const skillCount = parsed.skills.length;
  const projectCount = parsed.projects.length;
  const atsScore = Math.min(
    100,
    40 + skillCount * 3 + projectCount * 4 + parsed.certifications.length * 2,
  );
  const strengthScore = Math.min(100, 35 + skillCount * 4 + projectCount * 5);

  const desirable = ['System Design', 'Docker', 'AWS', 'TypeScript', 'CI/CD', 'GraphQL'];
  const missingKeywords = desirable.filter((d) => !parsed.skills.includes(d));

  return {
    atsScore,
    strengthScore,
    summary: parsed.name
      ? `${parsed.name} is a candidate with ${skillCount} identified skills and ${projectCount} projects. The resume demonstrates a solid technical foundation with room to highlight measurable impact.`
      : `Candidate resume with ${skillCount} identified skills and ${projectCount} projects. Consider quantifying achievements for stronger impact.`,
    missingKeywords,
    suggestions: [
      'Quantify achievements with metrics (e.g. "improved latency by 30%").',
      'Add a concise professional summary at the top.',
      'Ensure consistent formatting and ATS-friendly section headers.',
      missingKeywords.length
        ? `Consider adding experience with: ${missingKeywords.slice(0, 3).join(', ')}.`
        : 'Great keyword coverage — keep tailoring to each job description.',
    ],
    recommendedSkills: missingKeywords.slice(0, 5),
  };
};

export const resumeService = {
  async analyze(userId: string, file: Express.Multer.File) {
    let text = '';
    try {
      if (file.mimetype === 'application/pdf') {
        const parsed = await pdfParse(file.buffer);
        text = parsed.text;
      } else {
        text = file.buffer.toString('utf-8');
      }
    } catch {
      throw ApiError.badRequest('Could not read the uploaded file. Ensure it is a valid PDF.');
    }

    if (!text.trim()) {
      throw ApiError.badRequest('No extractable text found in the resume.');
    }

    const parsed = parseResumeText(text);
    const heuristics = heuristicInsights(parsed, text);

    // AI enrichment — falls back to heuristics when no key is present.
    const prompt = `You are an expert ATS and technical recruiter. Analyze the following resume text and respond ONLY with JSON matching this TypeScript type:
{
  "atsScore": number (0-100),
  "strengthScore": number (0-100),
  "summary": string,
  "missingKeywords": string[],
  "suggestions": string[],
  "recommendedSkills": string[]
}
Resume:
"""
${text.slice(0, 6000)}
"""`;

    const insights = await generateJsonOrFallback<AiResumeInsights>(prompt, heuristics, {
      temperature: 0.3,
    });

    const mlPrediction = await mlService.predict({
      numSkills: parsed.skills.length,
      numProjects: parsed.projects.length,
      experienceYears: estimateExperienceYears(text),
      numCertifications: parsed.certifications.length,
      resumeLength: text.length,
    });

    const resume = await Resume.create({
      user: userId,
      fileName: file.originalname,
      parsed,
      ...insights,
      mlPrediction,
      rawText: text.slice(0, 20000),
    });

    await Analytics.create({
      user: userId,
      type: 'resume_score',
      value: insights.atsScore,
      label: file.originalname,
    });

    return this.toDto(resume);
  },

  async list(userId: string) {
    const resumes = await Resume.find({ user: userId }).sort({ createdAt: -1 }).limit(20);
    return resumes.map((r) => this.toDto(r));
  },

  async getById(userId: string, id: string) {
    const resume = await Resume.findOne({ _id: id, user: userId });
    if (!resume) throw ApiError.notFound('Resume not found');
    return this.toDto(resume);
  },

  async remove(userId: string, id: string) {
    const resume = await Resume.findOneAndDelete({ _id: id, user: userId });
    if (!resume) throw ApiError.notFound('Resume not found');
    return { id };
  },

  toDto(resume: InstanceType<typeof Resume>) {
    return {
      id: resume.id as string,
      fileName: resume.fileName,
      parsed: resume.parsed,
      atsScore: resume.atsScore,
      strengthScore: resume.strengthScore,
      summary: resume.summary,
      missingKeywords: resume.missingKeywords,
      suggestions: resume.suggestions,
      recommendedSkills: resume.recommendedSkills,
      mlPrediction: resume.mlPrediction,
      createdAt: resume.createdAt.toISOString(),
    };
  },
};

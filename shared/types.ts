/**
 * Shared TypeScript types used across the PrepPilot AI frontend and backend.
 * Keep this file free of runtime dependencies so it can be imported anywhere.
 */

export type ID = string;

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

/* ----------------------------- Auth / User ------------------------------ */

export interface User {
  id: ID;
  name: string;
  email: string;
  avatarUrl?: string;
  targetCompanies: string[];
  targetRole?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

/* ------------------------------- Resume --------------------------------- */

export interface ResumeEntity {
  name?: string;
  skills: string[];
  projects: ResumeProject[];
  experience: ResumeExperience[];
  education: ResumeEducation[];
  certifications: string[];
}

export interface ResumeProject {
  title: string;
  description?: string;
  technologies?: string[];
}

export interface ResumeExperience {
  company: string;
  role: string;
  duration?: string;
  description?: string;
}

export interface ResumeEducation {
  institution: string;
  degree?: string;
  year?: string;
}

export interface ResumeAnalysis {
  id: ID;
  fileName: string;
  parsed: ResumeEntity;
  atsScore: number;
  strengthScore: number;
  summary: string;
  missingKeywords: string[];
  suggestions: string[];
  recommendedSkills: string[];
  mlPrediction?: MlPrediction;
  createdAt: string;
}

/* --------------------------- Company Prep ------------------------------- */

export const SUPPORTED_COMPANIES = [
  'Google',
  'Microsoft',
  'Amazon',
  'Goldman Sachs',
  'Adobe',
  'Atlassian',
  'Oracle',
] as const;

export type SupportedCompany = (typeof SUPPORTED_COMPANIES)[number];

export interface CompanyPrepPlan {
  company: string;
  interviewProcess: string[];
  dsaTopics: string[];
  csSubjects: string[];
  hrQuestions: string[];
  technicalQuestions: string[];
  projectQuestions: string[];
  preparationTips: string[];
  recommendedResources: { label: string; url: string }[];
}

/* ----------------------------- Interview -------------------------------- */

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface InterviewQuestion {
  id: ID;
  category: 'HR' | 'Technical' | 'Project';
  question: string;
  answer?: string;
}

export interface InterviewEvaluation {
  overallScore: number;
  technicalScore: number;
  communicationScore: number;
  confidenceScore: number;
  suggestions: string[];
}

export interface InterviewSession {
  id: ID;
  company: string;
  role: string;
  difficulty: Difficulty;
  questions: InterviewQuestion[];
  evaluation?: InterviewEvaluation;
  status: 'in_progress' | 'completed';
  createdAt: string;
}

/* ------------------------------ DSA Tracker ----------------------------- */

export interface DSAProblem {
  id: ID;
  title: string;
  topic: string;
  difficulty: Difficulty;
  solvedAt: string;
}

export interface DSAStats {
  total: number;
  easy: number;
  medium: number;
  hard: number;
  byTopic: { topic: string; count: number }[];
  streak: number;
  weekly: { day: string; count: number }[];
}

/* ------------------------------- Chat ----------------------------------- */

export interface ChatMessage {
  id: ID;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface ChatConversation {
  id: ID;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

/* ------------------------------- RAG ------------------------------------ */

export interface StudyMaterial {
  id: ID;
  fileName: string;
  type: 'pdf' | 'ppt' | 'experience';
  chunks: number;
  createdAt: string;
}

export interface RagAnswer {
  answer: string;
  sources: {
    document: string;
    paragraph: string;
    score: number;
  }[];
}

/* ----------------------------- Analytics -------------------------------- */

export interface AnalyticsOverview {
  resumeScoreHistory: { date: string; score: number }[];
  interviewScores: { date: string; score: number }[];
  dsaProgress: { date: string; solved: number }[];
  learningProgress: { skill: string; progress: number }[];
}

/* --------------------------------- ML ----------------------------------- */

export interface MlFeatures {
  numSkills: number;
  numProjects: number;
  experienceYears: number;
  numCertifications: number;
  resumeLength: number;
}

export interface MlPrediction {
  score: number;
  label: 'Low' | 'Average' | 'Strong';
  confidence: number;
  model: string;
}

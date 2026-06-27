/** Frontend mirror of shared API types. */

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  targetCompanies: string[];
  targetRole?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  tokens: { accessToken: string };
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface ResumeProject {
  title: string;
  description?: string;
  technologies?: string[];
}

export interface ResumeAnalysis {
  id: string;
  fileName: string;
  parsed: {
    name?: string;
    skills: string[];
    projects: ResumeProject[];
    experience: { company: string; role: string; duration?: string; description?: string }[];
    education: { institution: string; degree?: string; year?: string }[];
    certifications: string[];
  };
  atsScore: number;
  strengthScore: number;
  summary: string;
  missingKeywords: string[];
  suggestions: string[];
  recommendedSkills: string[];
  mlPrediction?: MlPrediction;
  createdAt: string;
}

export interface MlPrediction {
  score: number;
  label: 'Low' | 'Average' | 'Strong';
  confidence: number;
  model: string;
}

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

export interface InterviewQuestion {
  id: string;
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
  id: string;
  company: string;
  role: string;
  difficulty: Difficulty;
  questions: InterviewQuestion[];
  evaluation?: InterviewEvaluation;
  status: 'in_progress' | 'completed';
  createdAt: string;
}

export interface DSAProblem {
  id: string;
  title: string;
  topic: string;
  difficulty: Difficulty;
  url?: string;
  notes?: string;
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

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface ChatConversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface StudyMaterial {
  id: string;
  fileName: string;
  type: 'pdf' | 'ppt' | 'experience';
  chunks: number;
  createdAt: string;
}

export interface RagAnswer {
  answer: string;
  sources: { document: string; paragraph: string; score: number }[];
}

export interface AnalyticsOverview {
  resumeScoreHistory: { date: string; score: number }[];
  interviewScores: { date: string; score: number }[];
  dsaProgress: { date: string; solved: number }[];
  learningProgress: { skill: string; progress: number }[];
}

export interface DashboardData {
  welcome: { name: string };
  resumeScore: number;
  atsScore: number;
  mlPrediction: MlPrediction | null;
  dsaProgress: { total: number; easy: number; medium: number; hard: number; streak: number };
  interviewProgress: { completed: number; averageScore: number };
  targetCompanies: string[];
  weekly: { day: string; count: number }[];
  recentActivities: { id: string; title: string; detail?: string; value: number; at: string }[];
}

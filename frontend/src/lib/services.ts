import { api, unwrap } from './api';
import type {
  AnalyticsOverview,
  AuthResponse,
  ChatConversation,
  CompanyPrepPlan,
  DashboardData,
  DSAProblem,
  DSAStats,
  InterviewSession,
  RagAnswer,
  ResumeAnalysis,
  StudyMaterial,
  User,
} from './types';

/* ------------------------------- Auth ----------------------------------- */
export const authApi = {
  signup: (body: { name: string; email: string; password: string }) =>
    api.post('/auth/signup', body).then((r) => unwrap<AuthResponse>(r.data)),
  login: (body: { email: string; password: string }) =>
    api.post('/auth/login', body).then((r) => unwrap<AuthResponse>(r.data)),
  me: () => api.get('/auth/me').then((r) => unwrap<User>(r.data)),
  updateProfile: (body: Partial<User>) =>
    api.patch('/auth/me', body).then((r) => unwrap<User>(r.data)),
  logout: () => api.post('/auth/logout').then((r) => unwrap(r.data)),
};

/* ------------------------------ Resume ---------------------------------- */
export const resumeApi = {
  analyze: (file: File) => {
    const form = new FormData();
    form.append('resume', file);
    return api
      .post('/resume/analyze', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((r) => unwrap<ResumeAnalysis>(r.data));
  },
  list: () => api.get('/resume').then((r) => unwrap<ResumeAnalysis[]>(r.data)),
  get: (id: string) => api.get(`/resume/${id}`).then((r) => unwrap<ResumeAnalysis>(r.data)),
  remove: (id: string) => api.delete(`/resume/${id}`).then((r) => unwrap(r.data)),
};

/* ----------------------------- Companies -------------------------------- */
export const companyApi = {
  list: () => api.get('/companies').then((r) => unwrap<string[]>(r.data)),
  plan: (company: string) =>
    api.post('/companies/plan', { company }).then((r) => unwrap<CompanyPrepPlan>(r.data)),
};

/* ----------------------------- Interviews ------------------------------- */
export const interviewApi = {
  start: (body: { company: string; role: string; difficulty: string }) =>
    api.post('/interviews', body).then((r) => unwrap<InterviewSession>(r.data)),
  submit: (id: string, answers: { questionIndex: number; answer: string }[]) =>
    api.post(`/interviews/${id}/submit`, { answers }).then((r) => unwrap<InterviewSession>(r.data)),
  list: () => api.get('/interviews').then((r) => unwrap<InterviewSession[]>(r.data)),
  get: (id: string) => api.get(`/interviews/${id}`).then((r) => unwrap<InterviewSession>(r.data)),
};

/* -------------------------------- DSA ----------------------------------- */
export const dsaApi = {
  add: (body: { title: string; topic: string; difficulty: string; url?: string; notes?: string }) =>
    api.post('/dsa', body).then((r) => unwrap<DSAProblem>(r.data)),
  list: () => api.get('/dsa').then((r) => unwrap<DSAProblem[]>(r.data)),
  stats: () => api.get('/dsa/stats').then((r) => unwrap<DSAStats>(r.data)),
  remove: (id: string) => api.delete(`/dsa/${id}`).then((r) => unwrap(r.data)),
};

/* -------------------------------- Chat ---------------------------------- */
export const chatApi = {
  send: (body: { conversationId?: string; message: string }) =>
    api.post('/chat', body).then((r) => unwrap<ChatConversation>(r.data)),
  list: () => api.get('/chat').then((r) => unwrap<ChatConversation[]>(r.data)),
  get: (id: string) => api.get(`/chat/${id}`).then((r) => unwrap<ChatConversation>(r.data)),
  remove: (id: string) => api.delete(`/chat/${id}`).then((r) => unwrap(r.data)),
};

/* -------------------------------- RAG ----------------------------------- */
export const ragApi = {
  ingest: (file: File) => {
    const form = new FormData();
    form.append('document', file);
    return api
      .post('/rag/ingest', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((r) => unwrap<StudyMaterial>(r.data));
  },
  query: (question: string) =>
    api.post('/rag/query', { question }).then((r) => unwrap<RagAnswer>(r.data)),
  list: () => api.get('/rag').then((r) => unwrap<StudyMaterial[]>(r.data)),
  remove: (id: string) => api.delete(`/rag/${id}`).then((r) => unwrap(r.data)),
};

/* ----------------------------- Analytics -------------------------------- */
export const analyticsApi = {
  overview: () => api.get('/analytics/overview').then((r) => unwrap<AnalyticsOverview>(r.data)),
  dashboard: () => api.get('/analytics/dashboard').then((r) => unwrap<DashboardData>(r.data)),
};

import { Interview } from '../models/Interview';
import { Analytics } from '../models/Analytics';
import { ApiError } from '../utils/ApiError';
import { generateJsonOrFallback } from './ai';
import { StartInterviewInput, SubmitInterviewInput } from '../validators/module.validator';

type QCategory = 'HR' | 'Technical' | 'Project';

interface GeneratedQuestions {
  questions: { category: QCategory; question: string }[];
}

const fallbackQuestions = (input: StartInterviewInput): GeneratedQuestions => ({
  questions: [
    { category: 'HR', question: `Why do you want to work at ${input.company} as a ${input.role}?` },
    { category: 'HR', question: 'Tell me about a time you handled a tight deadline.' },
    {
      category: 'Technical',
      question:
        input.difficulty === 'Hard'
          ? 'Design a distributed rate limiter and discuss trade-offs.'
          : 'Explain the difference between a stack and a queue with use cases.',
    },
    { category: 'Technical', question: 'How would you optimize a slow database query?' },
    { category: 'Project', question: 'Describe the architecture of your most complex project.' },
    { category: 'Project', question: 'What trade-offs did you make in that project and why?' },
  ],
});

interface Evaluation {
  overallScore: number;
  technicalScore: number;
  communicationScore: number;
  confidenceScore: number;
  suggestions: string[];
}

const fallbackEvaluation = (answers: { answer: string }[]): Evaluation => {
  const avgLen = answers.reduce((s, a) => s + a.answer.length, 0) / Math.max(answers.length, 1);
  const base = Math.max(40, Math.min(90, Math.round(avgLen / 6)));
  return {
    overallScore: base,
    technicalScore: Math.max(35, base - 5),
    communicationScore: Math.min(95, base + 5),
    confidenceScore: base,
    suggestions: [
      'Use the STAR method (Situation, Task, Action, Result) for behavioral answers.',
      'Add concrete metrics and outcomes to technical responses.',
      'Practice concise, structured explanations.',
    ],
  };
};

export const interviewService = {
  async start(userId: string, input: StartInterviewInput) {
    const prompt = `Generate 6 interview questions for a ${input.difficulty} ${input.role} interview at ${input.company}. Mix HR, Technical and Project questions. Respond ONLY with JSON: { "questions": [{ "category": "HR"|"Technical"|"Project", "question": string }] }`;
    const generated = await generateJsonOrFallback<GeneratedQuestions>(
      prompt,
      fallbackQuestions(input),
      { temperature: 0.6 },
    );

    const interview = await Interview.create({
      user: userId,
      company: input.company,
      role: input.role,
      difficulty: input.difficulty,
      questions: generated.questions,
      status: 'in_progress',
    });
    return this.toDto(interview);
  },

  async submit(userId: string, id: string, input: SubmitInterviewInput) {
    const interview = await Interview.findOne({ _id: id, user: userId });
    if (!interview) throw ApiError.notFound('Interview not found');
    if (interview.status === 'completed') {
      throw ApiError.badRequest('This interview has already been evaluated');
    }

    for (const a of input.answers) {
      if (interview.questions[a.questionIndex]) {
        interview.questions[a.questionIndex].answer = a.answer;
      }
    }

    const qa = interview.questions
      .map((q, i) => `Q${i + 1} (${q.category}): ${q.question}\nA: ${q.answer ?? '(no answer)'}`)
      .join('\n\n');
    const prompt = `You are a strict interview evaluator. Evaluate these answers and respond ONLY with JSON: { "overallScore": number, "technicalScore": number, "communicationScore": number, "confidenceScore": number, "suggestions": string[] } (scores 0-100).\n\n${qa}`;

    const evaluation = await generateJsonOrFallback<Evaluation>(
      prompt,
      fallbackEvaluation(input.answers),
      { temperature: 0.3 },
    );

    interview.evaluation = evaluation;
    interview.status = 'completed';
    await interview.save();

    await Analytics.create({
      user: userId,
      type: 'interview_score',
      value: evaluation.overallScore,
      label: `${interview.company} - ${interview.role}`,
    });

    return this.toDto(interview);
  },

  async list(userId: string) {
    const interviews = await Interview.find({ user: userId }).sort({ createdAt: -1 }).limit(20);
    return interviews.map((i) => this.toDto(i));
  },

  async getById(userId: string, id: string) {
    const interview = await Interview.findOne({ _id: id, user: userId });
    if (!interview) throw ApiError.notFound('Interview not found');
    return this.toDto(interview);
  },

  toDto(interview: InstanceType<typeof Interview>) {
    return {
      id: interview.id as string,
      company: interview.company,
      role: interview.role,
      difficulty: interview.difficulty,
      questions: interview.questions.map((q, index) => ({
        id: String(index),
        category: q.category,
        question: q.question,
        answer: q.answer,
      })),
      evaluation: interview.evaluation,
      status: interview.status,
      createdAt: interview.createdAt.toISOString(),
    };
  },
};

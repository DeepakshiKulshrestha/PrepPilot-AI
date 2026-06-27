import { COMPANY_PLANS, CompanyPrepPlan } from '../data/companies';
import { ApiError } from '../utils/ApiError';
import { generateJsonOrFallback } from './ai';

export const companyService = {
  listCompanies(): string[] {
    return Object.keys(COMPANY_PLANS);
  },

  async getPlan(company: string): Promise<CompanyPrepPlan> {
    const base = COMPANY_PLANS[company];
    if (!base) {
      // Allow arbitrary companies via AI generation, fall back to a generic plan.
      const generic: CompanyPrepPlan = {
        company,
        interviewProcess: ['Online Assessment', 'Technical rounds', 'HR round'],
        dsaTopics: ['Arrays', 'Strings', 'Trees', 'Dynamic Programming'],
        csSubjects: ['Data Structures', 'Algorithms', 'OS', 'DBMS', 'Networks'],
        hrQuestions: ['Tell me about yourself.', 'Why this company?'],
        technicalQuestions: ['Explain your strongest technical skill.'],
        projectQuestions: ['Describe your best project.'],
        preparationTips: ['Practice consistently on LeetCode.', 'Revise CS fundamentals.'],
        recommendedResources: [{ label: 'LeetCode', url: 'https://leetcode.com' }],
      };
      const prompt = `Create a detailed placement preparation plan for the company "${company}". Respond ONLY with JSON matching this type: ${JSON.stringify(
        Object.keys(generic),
      )}. Each field should be an array of helpful strings (recommendedResources is an array of {label,url}).`;
      return generateJsonOrFallback<CompanyPrepPlan>(prompt, generic, { temperature: 0.4 });
    }
    return base;
  },
};

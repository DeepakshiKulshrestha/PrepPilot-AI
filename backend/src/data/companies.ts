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

const common = {
  csSubjects: ['Data Structures', 'Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks', 'OOP'],
  hrQuestions: [
    'Tell me about yourself.',
    'Why do you want to work here?',
    'Describe a challenge you overcame.',
    'Where do you see yourself in 5 years?',
  ],
  recommendedResources: [
    { label: 'LeetCode', url: 'https://leetcode.com' },
    { label: 'GeeksforGeeks', url: 'https://geeksforgeeks.org' },
    { label: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer' },
  ],
};

export const COMPANY_PLANS: Record<string, CompanyPrepPlan> = {
  Google: {
    company: 'Google',
    interviewProcess: [
      'Online Assessment (coding)',
      '2 Technical phone screens',
      'Onsite: 4-5 rounds (DSA + System Design)',
      'Googleyness & Leadership round',
      'Hiring committee review',
    ],
    dsaTopics: ['Graphs', 'Dynamic Programming', 'Trees', 'Arrays', 'Binary Search', 'Tries'],
    csSubjects: common.csSubjects,
    hrQuestions: common.hrQuestions,
    technicalQuestions: [
      'Design a scalable URL shortener.',
      'Find the shortest path in a weighted graph.',
      'Explain how a hash map handles collisions.',
    ],
    projectQuestions: [
      'What was the most technically challenging part of your project?',
      'How would you scale your project to millions of users?',
    ],
    preparationTips: [
      'Master graph and DP patterns.',
      'Practice explaining your thought process out loud.',
      'Focus on clean, bug-free code.',
    ],
    recommendedResources: common.recommendedResources,
  },
  Microsoft: {
    company: 'Microsoft',
    interviewProcess: [
      'Online Assessment',
      'Technical screen',
      'Onsite: 3-4 rounds (DSA + design)',
      'As-Appropriate (AA) round',
    ],
    dsaTopics: ['Linked List', 'Trees', 'Strings', 'Dynamic Programming', 'Recursion'],
    csSubjects: common.csSubjects,
    hrQuestions: common.hrQuestions,
    technicalQuestions: [
      'Reverse a linked list in groups of k.',
      'Design an LRU cache.',
      'Serialize and deserialize a binary tree.',
    ],
    projectQuestions: [
      'Describe the architecture of your project.',
      'How did you handle edge cases and failures?',
    ],
    preparationTips: ['Practice linked list & tree problems.', 'Be ready for OOP design questions.'],
    recommendedResources: common.recommendedResources,
  },
  Amazon: {
    company: 'Amazon',
    interviewProcess: [
      'Online Assessment (2 coding + work simulation)',
      'Phone screen',
      'Onsite loop: 4-5 rounds (DSA + Leadership Principles)',
      'Bar Raiser round',
    ],
    dsaTopics: ['Arrays', 'Graphs', 'Heaps', 'Greedy', 'Dynamic Programming'],
    csSubjects: common.csSubjects,
    hrQuestions: [
      'Tell me about a time you disagreed with a teammate. (Leadership Principle)',
      'Describe a time you took ownership.',
      ...common.hrQuestions,
    ],
    technicalQuestions: [
      'Find top K frequent elements.',
      'Design Amazon’s recommendation system at a high level.',
      'Number of islands (graph traversal).',
    ],
    projectQuestions: [
      'How does your project demonstrate customer obsession?',
      'What trade-offs did you make and why?',
    ],
    preparationTips: [
      'Prepare STAR-format stories for all 16 Leadership Principles.',
      'Practice graph & heap problems.',
    ],
    recommendedResources: common.recommendedResources,
  },
  'Goldman Sachs': {
    company: 'Goldman Sachs',
    interviewProcess: [
      'HackerRank Online Assessment',
      'Coding + CS fundamentals round',
      'Superday: 2-3 rounds (technical + behavioral)',
    ],
    dsaTopics: ['Arrays', 'Strings', 'Math', 'Dynamic Programming', 'Bit Manipulation'],
    csSubjects: [...common.csSubjects, 'Probability & Statistics'],
    hrQuestions: common.hrQuestions,
    technicalQuestions: [
      'Explain ACID properties in databases.',
      'Solve a probability puzzle.',
      'Implement a thread-safe singleton.',
    ],
    projectQuestions: ['How did you ensure correctness and reliability in your project?'],
    preparationTips: ['Brush up on OOP, DBMS and probability.', 'Expect aptitude + math questions.'],
    recommendedResources: common.recommendedResources,
  },
  Adobe: {
    company: 'Adobe',
    interviewProcess: ['Online Assessment', 'Technical rounds (2-3)', 'Hiring manager round'],
    dsaTopics: ['Trees', 'Dynamic Programming', 'Strings', 'Backtracking'],
    csSubjects: common.csSubjects,
    hrQuestions: common.hrQuestions,
    technicalQuestions: [
      'Design a text editor data structure.',
      'Find the longest palindromic substring.',
    ],
    projectQuestions: ['Walk me through a project you are most proud of.'],
    preparationTips: ['Strong fundamentals in DS & OOP.', 'Be ready for design-oriented coding.'],
    recommendedResources: common.recommendedResources,
  },
  Atlassian: {
    company: 'Atlassian',
    interviewProcess: [
      'Online Assessment',
      'Coding round',
      'System Design round',
      'Values & craft interview',
    ],
    dsaTopics: ['Graphs', 'Design', 'Arrays', 'Hash Maps'],
    csSubjects: [...common.csSubjects, 'Distributed Systems'],
    hrQuestions: common.hrQuestions,
    technicalQuestions: ['Design a collaborative document editor.', 'Rate limiter design.'],
    projectQuestions: ['How do you collaborate with cross-functional teams?'],
    preparationTips: ['Emphasize system design & teamwork.', 'Know Atlassian values.'],
    recommendedResources: common.recommendedResources,
  },
  Oracle: {
    company: 'Oracle',
    interviewProcess: ['Online Assessment', 'Technical rounds (2)', 'Managerial + HR round'],
    dsaTopics: ['Arrays', 'Linked List', 'Trees', 'SQL'],
    csSubjects: [...common.csSubjects, 'Database Internals'],
    hrQuestions: common.hrQuestions,
    technicalQuestions: ['Write complex SQL joins.', 'Explain indexing and query optimization.'],
    projectQuestions: ['How did you model your database schema?'],
    preparationTips: ['Strong SQL & DBMS knowledge is key.'],
    recommendedResources: common.recommendedResources,
  },
};

import { Analytics } from '../models/Analytics';
import { Resume } from '../models/Resume';
import { Interview } from '../models/Interview';
import { DSAProgress } from '../models/DSAProgress';
import { User } from '../models/User';
import { dsaService } from './dsa.service';

const dateKey = (d: Date): string => d.toISOString().slice(0, 10);

export const analyticsService = {
  async overview(userId: string) {
    const [resumeEvents, interviewEvents, dsaProblems] = await Promise.all([
      Analytics.find({ user: userId, type: 'resume_score' }).sort({ occurredAt: 1 }).limit(50),
      Analytics.find({ user: userId, type: 'interview_score' }).sort({ occurredAt: 1 }).limit(50),
      DSAProgress.find({ user: userId }).sort({ solvedAt: 1 }),
    ]);

    const dsaByDay = new Map<string, number>();
    let cumulative = 0;
    const dsaProgress: { date: string; solved: number }[] = [];
    for (const p of dsaProblems) {
      cumulative += 1;
      dsaByDay.set(dateKey(p.solvedAt), cumulative);
    }
    for (const [date, solved] of dsaByDay) {
      dsaProgress.push({ date, solved });
    }

    // Learning progress derived from DSA topic coverage.
    const stats = await dsaService.stats(userId);
    const learningProgress = stats.byTopic.slice(0, 6).map((t) => ({
      skill: t.topic,
      progress: Math.min(100, t.count * 12),
    }));

    return {
      resumeScoreHistory: resumeEvents.map((e) => ({
        date: dateKey(e.occurredAt),
        score: e.value,
      })),
      interviewScores: interviewEvents.map((e) => ({
        date: dateKey(e.occurredAt),
        score: e.value,
      })),
      dsaProgress,
      learningProgress,
    };
  },

  async dashboard(userId: string) {
    const [user, latestResume, interviews, dsaStats] = await Promise.all([
      User.findById(userId),
      Resume.findOne({ user: userId }).sort({ createdAt: -1 }),
      Interview.find({ user: userId, status: 'completed' }).sort({ createdAt: -1 }).limit(10),
      dsaService.stats(userId),
    ]);

    const avgInterview =
      interviews.length > 0
        ? Math.round(
            interviews.reduce((s, i) => s + (i.evaluation?.overallScore ?? 0), 0) /
              interviews.length,
          )
        : 0;

    const recentActivities = await this.recentActivities(userId);

    return {
      welcome: { name: user?.name ?? 'there' },
      resumeScore: latestResume?.strengthScore ?? 0,
      atsScore: latestResume?.atsScore ?? 0,
      mlPrediction: latestResume?.mlPrediction ?? null,
      dsaProgress: {
        total: dsaStats.total,
        easy: dsaStats.easy,
        medium: dsaStats.medium,
        hard: dsaStats.hard,
        streak: dsaStats.streak,
      },
      interviewProgress: { completed: interviews.length, averageScore: avgInterview },
      targetCompanies: user?.targetCompanies ?? [],
      weekly: dsaStats.weekly,
      recentActivities,
    };
  },

  async recentActivities(userId: string) {
    const events = await Analytics.find({ user: userId }).sort({ occurredAt: -1 }).limit(8);
    const map: Record<string, string> = {
      resume_score: 'Analyzed resume',
      interview_score: 'Completed mock interview',
      dsa_solved: 'Solved a DSA problem',
      learning_progress: 'Made learning progress',
    };
    return events.map((e) => ({
      id: e.id as string,
      title: map[e.type] ?? e.type,
      detail: e.label,
      value: e.value,
      at: e.occurredAt.toISOString(),
    }));
  },
};

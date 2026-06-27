import { DSAProgress } from '../models/DSAProgress';
import { Analytics } from '../models/Analytics';
import { ApiError } from '../utils/ApiError';
import { AddDsaInput } from '../validators/module.validator';

const startOfDay = (d: Date): number => {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  return c.getTime();
};

export const dsaService = {
  async add(userId: string, input: AddDsaInput) {
    const problem = await DSAProgress.create({ user: userId, ...input });
    await Analytics.create({ user: userId, type: 'dsa_solved', value: 1, label: input.topic });
    return this.toDto(problem);
  },

  async list(userId: string) {
    const problems = await DSAProgress.find({ user: userId }).sort({ solvedAt: -1 }).limit(200);
    return problems.map((p) => this.toDto(p));
  },

  async remove(userId: string, id: string) {
    const removed = await DSAProgress.findOneAndDelete({ _id: id, user: userId });
    if (!removed) throw ApiError.notFound('Problem not found');
    return { id };
  },

  async stats(userId: string) {
    const problems = await DSAProgress.find({ user: userId }).sort({ solvedAt: 1 });

    const byDifficulty = { Easy: 0, Medium: 0, Hard: 0 };
    const topicMap = new Map<string, number>();
    const dayCounts = new Map<number, number>();

    for (const p of problems) {
      byDifficulty[p.difficulty] += 1;
      topicMap.set(p.topic, (topicMap.get(p.topic) ?? 0) + 1);
      const day = startOfDay(p.solvedAt);
      dayCounts.set(day, (dayCounts.get(day) ?? 0) + 1);
    }

    // Streak: consecutive days up to today with at least one solved problem.
    let streak = 0;
    const cursor = new Date();
    for (;;) {
      const key = startOfDay(cursor);
      if (dayCounts.has(key)) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }

    // Weekly: last 7 days counts.
    const weekly: { day: string; count: number }[] = [];
    const labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      weekly.push({ day: labels[d.getDay()], count: dayCounts.get(startOfDay(d)) ?? 0 });
    }

    return {
      total: problems.length,
      easy: byDifficulty.Easy,
      medium: byDifficulty.Medium,
      hard: byDifficulty.Hard,
      byTopic: Array.from(topicMap, ([topic, count]) => ({ topic, count })).sort(
        (a, b) => b.count - a.count,
      ),
      streak,
      weekly,
    };
  },

  toDto(problem: InstanceType<typeof DSAProgress>) {
    return {
      id: problem.id as string,
      title: problem.title,
      topic: problem.topic,
      difficulty: problem.difficulty,
      url: problem.url,
      notes: problem.notes,
      solvedAt: problem.solvedAt.toISOString(),
    };
  },
};

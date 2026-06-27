import { env } from '../config/env';
import { logger } from '../utils/logger';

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

/** Local heuristic mirroring the Python model so predictions work offline. */
const localPredict = (f: MlFeatures): MlPrediction => {
  const raw =
    f.numSkills * 2.2 +
    f.numProjects * 4 +
    f.experienceYears * 6 +
    f.numCertifications * 3 +
    Math.min(f.resumeLength / 100, 10);
  const score = Math.max(0, Math.min(100, Math.round(raw)));
  const label: MlPrediction['label'] = score >= 70 ? 'Strong' : score >= 40 ? 'Average' : 'Low';
  return { score, label, confidence: 0.72, model: 'local-heuristic' };
};

export const mlService = {
  /** Calls the Python FastAPI predictor, falling back to a local heuristic. */
  async predict(features: MlFeatures): Promise<MlPrediction> {
    try {
      const res = await fetch(`${env.mlServiceUrl}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(features),
        signal: AbortSignal.timeout(4000),
      });
      if (!res.ok) throw new Error(`ML service responded ${res.status}`);
      return (await res.json()) as MlPrediction;
    } catch (error) {
      logger.warn('ML service unavailable; using local heuristic', error);
      return localPredict(features);
    }
  },
};

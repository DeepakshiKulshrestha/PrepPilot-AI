import pdfParse from 'pdf-parse';
import { StudyMaterial } from '../models/StudyMaterial';
import { ApiError } from '../utils/ApiError';
import { getAIClient } from './ai';

const CHUNK_SIZE = 900;
const CHUNK_OVERLAP = 150;

const chunkText = (text: string): string[] => {
  const clean = text.replace(/\s+/g, ' ').trim();
  const chunks: string[] = [];
  let start = 0;
  while (start < clean.length) {
    const end = Math.min(start + CHUNK_SIZE, clean.length);
    chunks.push(clean.slice(start, end));
    start += CHUNK_SIZE - CHUNK_OVERLAP;
  }
  return chunks.filter((c) => c.length > 40);
};

const cosineSimilarity = (a: number[], b: number[]): number => {
  if (!a.length || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom ? dot / denom : 0;
};

const detectType = (mime: string): 'pdf' | 'ppt' | 'experience' => {
  if (mime.includes('pdf')) return 'pdf';
  if (mime.includes('presentation') || mime.includes('powerpoint')) return 'ppt';
  return 'experience';
};

export const ragService = {
  async ingest(userId: string, file: Express.Multer.File) {
    let text = '';
    try {
      if (file.mimetype === 'application/pdf') {
        text = (await pdfParse(file.buffer)).text;
      } else {
        text = file.buffer.toString('utf-8');
      }
    } catch {
      throw ApiError.badRequest('Could not read the uploaded document.');
    }

    const chunks = chunkText(text);
    if (!chunks.length) {
      throw ApiError.badRequest('No extractable text found in the document.');
    }

    const ai = getAIClient();
    const embedded = await Promise.all(
      chunks.map(async (chunk, index) => ({
        text: chunk,
        embedding: await ai.embed(chunk),
        index,
      })),
    );

    const material = await StudyMaterial.create({
      user: userId,
      fileName: file.originalname,
      type: detectType(file.mimetype),
      chunks: embedded,
    });

    return this.toDto(material, chunks.length);
  },

  async query(userId: string, question: string) {
    const materials = await StudyMaterial.find({ user: userId }).select('+chunks.embedding');
    if (!materials.length) {
      throw ApiError.badRequest('Upload at least one document before asking questions.');
    }

    const ai = getAIClient();
    const queryEmbedding = await ai.embed(question);

    const scored: { document: string; paragraph: string; score: number }[] = [];
    for (const material of materials) {
      for (const chunk of material.chunks) {
        scored.push({
          document: material.fileName,
          paragraph: chunk.text,
          score: cosineSimilarity(queryEmbedding, chunk.embedding),
        });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 3);

    const context = top.map((s, i) => `[Source ${i + 1}: ${s.document}]\n${s.paragraph}`).join('\n\n');
    const prompt = `Answer the question using ONLY the context below. If the answer is not in the context, say you couldn't find it in the provided documents. Cite sources by number.\n\nContext:\n${context}\n\nQuestion: ${question}\nAnswer:`;

    const answer = await ai.generate(prompt, {
      system: 'You are a study assistant that answers strictly from provided documents.',
      temperature: 0.2,
    });

    return { answer, sources: top };
  },

  async list(userId: string) {
    const materials = await StudyMaterial.find({ user: userId }).sort({ createdAt: -1 });
    return materials.map((m) => this.toDto(m, m.chunks.length));
  },

  async remove(userId: string, id: string) {
    const removed = await StudyMaterial.findOneAndDelete({ _id: id, user: userId });
    if (!removed) throw ApiError.notFound('Document not found');
    return { id };
  },

  toDto(material: InstanceType<typeof StudyMaterial>, chunkCount: number) {
    return {
      id: material.id as string,
      fileName: material.fileName,
      type: material.type,
      chunks: chunkCount,
      createdAt: material.createdAt.toISOString(),
    };
  },
};

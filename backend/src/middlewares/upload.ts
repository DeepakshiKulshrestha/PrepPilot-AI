import multer from 'multer';
import { env } from '../config/env';
import { ApiError } from '../utils/ApiError';

const storage = multer.memoryStorage();

const allowedMime = new Set([
  'application/pdf',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'text/plain',
]);

export const upload = multer({
  storage,
  limits: { fileSize: env.maxUploadMb * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (allowedMime.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(ApiError.badRequest(`Unsupported file type: ${file.mimetype}`));
    }
  },
});

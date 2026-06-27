import { asyncHandler } from '../utils/asyncHandler';
import { sendSuccess } from '../utils/apiResponse';
import { ApiError } from '../utils/ApiError';
import { resumeService } from '../services/resume.service';

export const resumeController = {
  analyze: asyncHandler(async (req, res) => {
    if (!req.file) throw ApiError.badRequest('No resume file uploaded (field name: "resume")');
    const result = await resumeService.analyze(req.user!.sub, req.file);
    sendSuccess(res, result, 'Resume analyzed successfully', 201);
  }),

  list: asyncHandler(async (req, res) => {
    const result = await resumeService.list(req.user!.sub);
    sendSuccess(res, result, 'Resumes fetched');
  }),

  getById: asyncHandler(async (req, res) => {
    const result = await resumeService.getById(req.user!.sub, req.params.id);
    sendSuccess(res, result, 'Resume fetched');
  }),

  remove: asyncHandler(async (req, res) => {
    const result = await resumeService.remove(req.user!.sub, req.params.id);
    sendSuccess(res, result, 'Resume deleted');
  }),
};

import { asyncHandler } from '../utils/asyncHandler';
import { sendSuccess } from '../utils/apiResponse';
import { interviewService } from '../services/interview.service';

export const interviewController = {
  start: asyncHandler(async (req, res) => {
    const result = await interviewService.start(req.user!.sub, req.body);
    sendSuccess(res, result, 'Interview started', 201);
  }),

  submit: asyncHandler(async (req, res) => {
    const result = await interviewService.submit(req.user!.sub, req.params.id, req.body);
    sendSuccess(res, result, 'Interview evaluated');
  }),

  list: asyncHandler(async (req, res) => {
    const result = await interviewService.list(req.user!.sub);
    sendSuccess(res, result, 'Interviews fetched');
  }),

  getById: asyncHandler(async (req, res) => {
    const result = await interviewService.getById(req.user!.sub, req.params.id);
    sendSuccess(res, result, 'Interview fetched');
  }),
};

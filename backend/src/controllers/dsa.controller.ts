import { asyncHandler } from '../utils/asyncHandler';
import { sendSuccess } from '../utils/apiResponse';
import { dsaService } from '../services/dsa.service';

export const dsaController = {
  add: asyncHandler(async (req, res) => {
    const result = await dsaService.add(req.user!.sub, req.body);
    sendSuccess(res, result, 'Problem added', 201);
  }),

  list: asyncHandler(async (req, res) => {
    const result = await dsaService.list(req.user!.sub);
    sendSuccess(res, result, 'Problems fetched');
  }),

  stats: asyncHandler(async (req, res) => {
    const result = await dsaService.stats(req.user!.sub);
    sendSuccess(res, result, 'Stats fetched');
  }),

  remove: asyncHandler(async (req, res) => {
    const result = await dsaService.remove(req.user!.sub, req.params.id);
    sendSuccess(res, result, 'Problem removed');
  }),
};

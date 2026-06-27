import { asyncHandler } from '../utils/asyncHandler';
import { sendSuccess } from '../utils/apiResponse';
import { analyticsService } from '../services/analytics.service';

export const analyticsController = {
  overview: asyncHandler(async (req, res) => {
    const result = await analyticsService.overview(req.user!.sub);
    sendSuccess(res, result, 'Analytics fetched');
  }),

  dashboard: asyncHandler(async (req, res) => {
    const result = await analyticsService.dashboard(req.user!.sub);
    sendSuccess(res, result, 'Dashboard fetched');
  }),
};

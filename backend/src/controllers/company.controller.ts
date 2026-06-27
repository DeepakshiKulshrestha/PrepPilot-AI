import { asyncHandler } from '../utils/asyncHandler';
import { sendSuccess } from '../utils/apiResponse';
import { companyService } from '../services/company.service';

export const companyController = {
  list: asyncHandler(async (_req, res) => {
    sendSuccess(res, companyService.listCompanies(), 'Companies fetched');
  }),

  plan: asyncHandler(async (req, res) => {
    const result = await companyService.getPlan(req.body.company);
    sendSuccess(res, result, 'Preparation plan generated');
  }),
};

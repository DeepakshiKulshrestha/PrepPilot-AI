import { asyncHandler } from '../utils/asyncHandler';
import { sendSuccess } from '../utils/apiResponse';
import { ApiError } from '../utils/ApiError';
import { ragService } from '../services/rag.service';

export const ragController = {
  ingest: asyncHandler(async (req, res) => {
    if (!req.file) throw ApiError.badRequest('No document uploaded (field name: "document")');
    const result = await ragService.ingest(req.user!.sub, req.file);
    sendSuccess(res, result, 'Document ingested', 201);
  }),

  query: asyncHandler(async (req, res) => {
    const result = await ragService.query(req.user!.sub, req.body.question);
    sendSuccess(res, result, 'Answer generated');
  }),

  list: asyncHandler(async (req, res) => {
    const result = await ragService.list(req.user!.sub);
    sendSuccess(res, result, 'Documents fetched');
  }),

  remove: asyncHandler(async (req, res) => {
    const result = await ragService.remove(req.user!.sub, req.params.id);
    sendSuccess(res, result, 'Document deleted');
  }),
};

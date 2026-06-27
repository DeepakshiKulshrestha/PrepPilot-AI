import { asyncHandler } from '../utils/asyncHandler';
import { sendSuccess } from '../utils/apiResponse';
import { chatService } from '../services/chat.service';

export const chatController = {
  send: asyncHandler(async (req, res) => {
    const result = await chatService.sendMessage(req.user!.sub, req.body);
    sendSuccess(res, result, 'Message sent');
  }),

  list: asyncHandler(async (req, res) => {
    const result = await chatService.list(req.user!.sub);
    sendSuccess(res, result, 'Conversations fetched');
  }),

  getById: asyncHandler(async (req, res) => {
    const result = await chatService.getById(req.user!.sub, req.params.id);
    sendSuccess(res, result, 'Conversation fetched');
  }),

  remove: asyncHandler(async (req, res) => {
    const result = await chatService.remove(req.user!.sub, req.params.id);
    sendSuccess(res, result, 'Conversation deleted');
  }),
};

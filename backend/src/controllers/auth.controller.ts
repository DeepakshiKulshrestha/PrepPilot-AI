import { asyncHandler } from '../utils/asyncHandler';
import { sendSuccess } from '../utils/apiResponse';
import { authService } from '../services/auth.service';

export const authController = {
  signup: asyncHandler(async (req, res) => {
    const result = await authService.signup(req.body);
    sendSuccess(res, result, 'Account created successfully', 201);
  }),

  login: asyncHandler(async (req, res) => {
    const result = await authService.login(req.body);
    sendSuccess(res, result, 'Logged in successfully');
  }),

  me: asyncHandler(async (req, res) => {
    const user = await authService.getProfile(req.user!.sub);
    sendSuccess(res, user, 'Profile fetched');
  }),

  updateProfile: asyncHandler(async (req, res) => {
    const user = await authService.updateProfile(req.user!.sub, req.body);
    sendSuccess(res, user, 'Profile updated');
  }),

  logout: asyncHandler(async (_req, res) => {
    // Stateless JWT: client discards the token. Endpoint exists for symmetry
    // and future refresh-token revocation.
    sendSuccess(res, null, 'Logged out successfully');
  }),
};

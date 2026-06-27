import { IUser, User } from '../models/User';
import { ApiError } from '../utils/ApiError';
import { signAccessToken } from '../utils/jwt';
import { LoginInput, SignupInput, UpdateProfileInput } from '../validators/auth.validator';

const toPublicUser = (user: IUser) => ({
  id: user.id as string,
  name: user.name,
  email: user.email,
  avatarUrl: user.avatarUrl,
  targetCompanies: user.targetCompanies,
  targetRole: user.targetRole,
  createdAt: user.createdAt.toISOString(),
  updatedAt: user.updatedAt.toISOString(),
});

export const authService = {
  async signup(input: SignupInput) {
    const existing = await User.findOne({ email: input.email });
    if (existing) {
      throw ApiError.conflict('An account with this email already exists');
    }
    const user = await User.create(input);
    const accessToken = signAccessToken({ sub: user.id, email: user.email });
    return { user: toPublicUser(user), tokens: { accessToken } };
  },

  async login(input: LoginInput) {
    const user = await User.findOne({ email: input.email }).select('+password');
    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }
    const matches = await user.comparePassword(input.password);
    if (!matches) {
      throw ApiError.unauthorized('Invalid email or password');
    }
    const accessToken = signAccessToken({ sub: user.id, email: user.email });
    return { user: toPublicUser(user), tokens: { accessToken } };
  },

  async getProfile(userId: string) {
    const user = await User.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }
    return toPublicUser(user);
  },

  async updateProfile(userId: string, input: UpdateProfileInput) {
    const user = await User.findByIdAndUpdate(userId, input, { new: true });
    if (!user) {
      throw ApiError.notFound('User not found');
    }
    return toPublicUser(user);
  },
};

import bcrypt from 'bcrypt';
import { ErrorCode, UserRole, UserStatus } from '@englishup/shared-types';
import { UserModel, IUser } from '../../models/User';
import { generateTokens, verifyRefreshToken } from '../../utils/jwt';
import { AppError } from '../../utils/appError';
import { RegisterInput, LoginInput, ChangePasswordInput } from './auth.validation';

const SALT_ROUNDS = 12;

function sanitizeUser(user: IUser) {
  const obj = user.toObject();
  delete obj.passwordHash;
  delete obj.__v;
  return obj;
}

export class AuthService {
  async register(input: RegisterInput) {
    const { fullName, email, password } = input;

    // Check existing user
    const existingUser = await UserModel.findOne({ email }).lean();
    if (existingUser) {
      throw new AppError('Email already registered', 409, ErrorCode.VALIDATION_ERROR);
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    // Create user
    const user = await UserModel.create({
      fullName,
      email,
      passwordHash,
      role: UserRole.USER,
      status: UserStatus.ACTIVE,
    });

    // Generate tokens
    const tokens = generateTokens({ userId: user._id.toString(), role: user.role });

    return {
      user: sanitizeUser(user),
      tokens,
    };
  }

  async login(input: LoginInput) {
    const { email, password } = input;

    // Find user with password
    const user = await UserModel.findOne({ email }).select('+passwordHash');
    if (!user) {
      throw new AppError('Invalid email or password', 401, ErrorCode.AUTH_INVALID_CREDENTIALS);
    }

    // Check account status
    if (user.status === UserStatus.SUSPENDED) {
      throw new AppError('Your account has been suspended', 403, ErrorCode.AUTH_ACCOUNT_SUSPENDED);
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new AppError('Invalid email or password', 401, ErrorCode.AUTH_INVALID_CREDENTIALS);
    }

    // Update last login
    user.lastLoginAt = new Date();
    await user.save();

    // Generate tokens
    const tokens = generateTokens({ userId: user._id.toString(), role: user.role });

    return {
      user: sanitizeUser(user),
      tokens,
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = verifyRefreshToken(refreshToken);

      const user = await UserModel.findById(payload.userId);
      if (!user) {
        throw new AppError('User not found', 404, ErrorCode.NOT_FOUND);
      }

      if (user.status === UserStatus.SUSPENDED) {
        throw new AppError('Your account has been suspended', 403, ErrorCode.AUTH_ACCOUNT_SUSPENDED);
      }

      const tokens = generateTokens({ userId: user._id.toString(), role: user.role });

      return { tokens };
    } catch (error) {
      if (error instanceof AppError) throw error;
      throw new AppError('Invalid or expired refresh token', 401, ErrorCode.AUTH_TOKEN_INVALID);
    }
  }

  async getProfile(userId: string) {
    const user = await UserModel.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404, ErrorCode.NOT_FOUND);
    }
    return sanitizeUser(user);
  }

  async changePassword(userId: string, input: ChangePasswordInput) {
    const { oldPassword, newPassword } = input;

    const user = await UserModel.findById(userId).select('+passwordHash');
    if (!user) {
      throw new AppError('User not found', 404, ErrorCode.NOT_FOUND);
    }

    // Verify old password
    const isOldPasswordValid = await bcrypt.compare(oldPassword, user.passwordHash);
    if (!isOldPasswordValid) {
      throw new AppError('Current password is incorrect', 401, ErrorCode.AUTH_INVALID_CREDENTIALS);
    }

    // Hash new password
    user.passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await user.save();

    return { message: 'Password changed successfully' };
  }
}

export const authService = new AuthService();

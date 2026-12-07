/**
 * Experience Stays — Authentication & User Identity Types
 */
import { RoleType, UserStatus } from './enums';

export interface AuthenticatedUser {
  id: string;
  email: string;
  phone: string | null;
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
  status: UserStatus;
  roles: RoleType[];
  isEmailVerified?: boolean;
  isPhoneVerified?: boolean;
  isIdentityVerified?: boolean;
}

export interface AuthTokens {
  accessToken: string;
  expiresIn: number; // in seconds
}

export interface AuthSessionResponse {
  user: AuthenticatedUser;
  accessToken: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  roles: RoleType[];
  iat?: number;
  exp?: number;
}

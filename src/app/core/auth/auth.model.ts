export type UserRole = 'admin' | 'user' | 'viewer';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  roles: UserRole[];
  avatarUrl?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthSession {
  accessToken: string;
  expiresAt: number;
  user: AuthUser;
}

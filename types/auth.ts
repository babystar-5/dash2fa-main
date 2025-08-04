export type UserRole = 'admin' | 'user' | 'super_admin';
export type AccountType = 'new_business' | 'existing_business';

export interface User {
  id: string;
  username: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  colorScheme: string;
  businessEmail?: string;
  companyName?: string;
}

export interface Business {
  id: string;
  companyName: string;
  authEmail: string; // noreply-2FA@companywebsite.com
  phone: string;
  imapSettings: IMAPSettings;
  adminUserId: string;
  createdAt: number;
}

export interface IMAPSettings {
  host: string;
  port: number;
  username: string;
  password: string;
  secure: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface TwoFactorAuthCode {
  code: string;
}

export interface NewBusinessSignup {
  companyName: string;
  phone: string;
  authEmail: string;
  imapSettings: IMAPSettings;
  adminUsername: string;
  adminPassword: string;
  adminPhone: string;
  adminEmail: string;
}

export interface UserAccountRequest {
  businessAuthEmail: string;
  username: string;
  phone: string;
  email: string;
  password: string;
}

export interface PendingUserRequest {
  id: string;
  businessAuthEmail: string;
  username: string;
  phone: string;
  email: string;
  password: string;
  requestedAt: number;
  status: 'pending' | 'approved' | 'rejected';
}

export interface ActivityLog {
  id: string;
  userId: string;
  username: string;
  action: 'login' | 'logout' | 'view_message' | 'signup_request' | 'account_created' | 'access_approved' | 'access_rejected';
  messageId?: string;
  timestamp: number;
}
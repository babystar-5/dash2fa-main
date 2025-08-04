import { User, ActivityLog } from '@/types/auth';
import { THEME_COLORS, ThemeKey } from '@/constants/colors';

export const MOCK_USERS: User[] = [
  {
    id: 'super-admin-1',
    username: 'mpr_super_admin',
    email: 'superadmin@mprdesigns.com',
    role: 'super_admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    colorScheme: 'blue',
    companyName: 'MPR Designs LLC',
  },
  {
    id: '1',
    username: 'admin',
    email: 'admin@example.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    colorScheme: 'wordpress',
  },
  {
    id: '2',
    username: 'user1',
    email: 'user1@example.com',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    colorScheme: 'blue',
  },
  {
    id: '3',
    username: 'user2',
    email: 'user2@example.com',
    role: 'user',
    colorScheme: 'green',
  },
];

export const MOCK_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: '1',
    userId: '2',
    username: 'user1',
    action: 'login',
    timestamp: Date.now() - 3600000,
  },
  {
    id: '2',
    userId: '2',
    username: 'user1',
    action: 'view_message',
    messageId: '1',
    timestamp: Date.now() - 3500000,
  },
  {
    id: '3',
    userId: '3',
    username: 'user2',
    action: 'login',
    timestamp: Date.now() - 7200000,
  },
  {
    id: '4',
    userId: '3',
    username: 'user2',
    action: 'view_message',
    messageId: '3',
    timestamp: Date.now() - 7100000,
  },
  {
    id: '5',
    userId: '3',
    username: 'user2',
    action: 'logout',
    timestamp: Date.now() - 7000000,
  },
];

// Super admin activity logs (separate from regular admin logs)
export const MOCK_SUPER_ADMIN_LOGS: ActivityLog[] = [
  {
    id: 'sa-1',
    userId: 'super-admin-1',
    username: 'mpr_super_admin',
    action: 'login',
    timestamp: Date.now() - 1800000, // 30 minutes ago
  },
  {
    id: 'sa-2',
    userId: 'super-admin-1',
    username: 'mpr_super_admin',
    action: 'account_created',
    timestamp: Date.now() - 86400000, // 1 day ago
  },
  {
    id: 'sa-3',
    userId: 'super-admin-1',
    username: 'mpr_super_admin',
    action: 'access_approved',
    timestamp: Date.now() - 172800000, // 2 days ago
  },
];
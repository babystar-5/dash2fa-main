import { Business } from '@/types/auth';

export const MOCK_BUSINESSES: Business[] = [
  {
    id: 'business-1',
    companyName: 'MPR Designs',
    authEmail: 'noreply-2FA@mprdesigns.com',
    phone: '+1-555-0123',
    imapSettings: {
      host: 'mail.mprdesigns.com',
      port: 993,
      username: 'noreply-2FA@mprdesigns.com',
      password: 'secure_password',
      secure: true,
    },
    adminUserId: 'admin-1',
    createdAt: Date.now() - 86400000, // 1 day ago
  },
  {
    id: 'business-2',
    companyName: 'Tech Solutions Inc',
    authEmail: 'noreply-2FA@techsolutions.com',
    phone: '+1-555-0456',
    imapSettings: {
      host: 'imap.techsolutions.com',
      port: 993,
      username: 'noreply-2FA@techsolutions.com',
      password: 'another_secure_password',
      secure: true,
    },
    adminUserId: 'admin-2',
    createdAt: Date.now() - 172800000, // 2 days ago
  },
];
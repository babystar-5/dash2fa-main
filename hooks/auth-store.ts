import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import createContextHook from '@nkzw/create-context-hook';
import { User, LoginCredentials, TwoFactorAuthCode, ActivityLog, NewBusinessSignup, UserAccountRequest, Business, PendingUserRequest } from '@/types/auth';
import { MOCK_USERS, MOCK_ACTIVITY_LOGS, MOCK_SUPER_ADMIN_LOGS } from '@/mocks/users';
import { MOCK_BUSINESSES } from '@/mocks/businesses';
import { ThemeKey, DEFAULT_THEME } from '@/constants/colors';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isVerifying2FA: boolean;
  tempUserId: string | null;
  activityLogs: ActivityLog[];
  superAdminLogs: ActivityLog[];
  businesses: Business[];
  pendingRequests: PendingUserRequest[];
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  verify2FA: (code: TwoFactorAuthCode) => Promise<void>;
  logout: () => Promise<void>;
  updateUserTheme: (theme: ThemeKey) => Promise<void>;
  logActivity: (userId: string, action: ActivityLog['action'], messageId?: string) => void;
  exportSuperAdminLogs: () => string;
  getAllBusinessStats: () => { totalBusinesses: number; totalAdmins: number; totalUsers: number; };
  signupNewBusiness: (data: NewBusinessSignup) => Promise<void>;
  requestUserAccount: (data: UserAccountRequest) => Promise<void>;
  findBusinessByAuthEmail: (authEmail: string) => Business | null;
  approveUserRequest: (requestId: string) => Promise<void>;
  rejectUserRequest: (requestId: string) => Promise<void>;
  sendAdminNotification: (message: string, phone: string) => Promise<void>;
}

export const [AuthContext, useAuth] = createContextHook<AuthState>(() => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isVerifying2FA, setIsVerifying2FA] = useState<boolean>(false);
  const [tempUserId, setTempUserId] = useState<string | null>(null);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(MOCK_ACTIVITY_LOGS);
  const [superAdminLogs, setSuperAdminLogs] = useState<ActivityLog[]>(MOCK_SUPER_ADMIN_LOGS);
  const [businesses, setBusinesses] = useState<Business[]>(MOCK_BUSINESSES);
  const [pendingRequests, setPendingRequests] = useState<PendingUserRequest[]>([
    {
      id: 'request-1',
      businessAuthEmail: 'noreply-2FA@mprdesigns.com',
      username: 'john_doe',
      phone: '+1234567890',
      email: 'john@example.com',
      password: 'hashedpassword',
      requestedAt: Date.now() - 3600000, // 1 hour ago
      status: 'pending',
    },
    {
      id: 'request-2',
      businessAuthEmail: 'noreply-2FA@mprdesigns.com',
      username: 'jane_smith',
      phone: '+1987654321',
      email: 'jane@example.com',
      password: 'hashedpassword',
      requestedAt: Date.now() - 7200000, // 2 hours ago
      status: 'approved',
    },
  ]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (err) {
        console.error('Failed to load user from storage', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const foundUser = MOCK_USERS.find(
        u => u.username === credentials.username
      );
      
      if (!foundUser) {
        throw new Error('Invalid username or password');
      }
      
      // In a real app, you would verify the password here
      
      // Super admin bypasses 2FA for direct access
      if (foundUser.role === 'super_admin') {
        setUser(foundUser);
        await AsyncStorage.setItem('user', JSON.stringify(foundUser));
        logActivity(foundUser.id, 'login');
        return;
      }
      
      // Regular users go through 2FA flow
      setTempUserId(foundUser.id);
      setIsVerifying2FA(true);
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const verify2FA = async (code: TwoFactorAuthCode) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, you would verify the 2FA code here
      if (code.code !== '123456') {
        throw new Error('Invalid verification code');
      }
      
      if (!tempUserId) {
        throw new Error('Authentication flow error');
      }
      
      const foundUser = MOCK_USERS.find(u => u.id === tempUserId);
      
      if (!foundUser) {
        throw new Error('User not found');
      }
      
      setUser(foundUser);
      await AsyncStorage.setItem('user', JSON.stringify(foundUser));
      
      // Log the login activity
      logActivity(foundUser.id, 'login');
      
      // Reset 2FA state
      setIsVerifying2FA(false);
      setTempUserId(null);
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    
    try {
      if (user) {
        logActivity(user.id, 'logout');
      }
      
      await AsyncStorage.removeItem('user');
      setUser(null);
      
    } catch (err: any) {
      console.error('Logout error', err);
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserTheme = async (theme: ThemeKey) => {
    if (!user) return;
    
    try {
      const updatedUser = { ...user, colorScheme: theme };
      setUser(updatedUser);
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      console.error('Failed to update user theme', err);
    }
  };

  const logActivity = (userId: string, action: ActivityLog['action'], messageId?: string) => {
    const loggedUser = MOCK_USERS.find(u => u.id === userId);
    const username = loggedUser?.username || 'unknown';
    
    const newLog: ActivityLog = {
      id: Date.now().toString(),
      userId,
      username,
      action,
      messageId,
      timestamp: Date.now(),
    };
    
    // Super admin activity goes to separate log that only super admin can see
    if (loggedUser?.role === 'super_admin') {
      setSuperAdminLogs(prev => [newLog, ...prev]);
    } else {
      // Regular admin/user activity goes to regular logs
      setActivityLogs(prev => [newLog, ...prev]);
    }
  };

  const signupNewBusiness = async (data: NewBusinessSignup) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Validate auth email format
      if (!data.authEmail.includes('noreply-2FA@') || !data.authEmail.includes('.com')) {
        throw new Error('Authentication email must be in format: noreply-2FA@companywebsite.com');
      }
      
      // Check if business already exists
      const existingBusiness = businesses.find(b => b.authEmail === data.authEmail);
      if (existingBusiness) {
        throw new Error('A business with this authentication email already exists');
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create new business
      const businessId = `business-${Date.now()}`;
      const adminId = `admin-${Date.now()}`;
      
      const newBusiness: Business = {
        id: businessId,
        companyName: data.companyName,
        authEmail: data.authEmail,
        phone: data.phone,
        imapSettings: data.imapSettings,
        adminUserId: adminId,
        createdAt: Date.now(),
      };
      
      // Create admin user
      const adminUser: User = {
        id: adminId,
        username: data.adminUsername,
        email: data.adminEmail,
        phone: data.adminPhone,
        role: 'admin',
        colorScheme: 'blue',
        businessEmail: data.authEmail,
        companyName: data.companyName,
      };
      
      // Update state (in real app, this would be API calls)
      setBusinesses(prev => [...prev, newBusiness]);
      
      // Log activity
      logActivity(adminId, 'account_created');
      
      console.log('New business created:', newBusiness);
      console.log('Admin user created:', adminUser);
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };
  
  const requestUserAccount = async (data: UserAccountRequest) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Find the business by auth email
      const business = businesses.find(b => b.authEmail === data.businessAuthEmail);
      if (!business) {
        throw new Error('Business not found. Please verify the authentication email.');
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create pending user request
      const requestId = `request-${Date.now()}`;
      
      const pendingRequest: PendingUserRequest = {
        id: requestId,
        businessAuthEmail: data.businessAuthEmail,
        username: data.username,
        phone: data.phone,
        email: data.email,
        password: data.password,
        requestedAt: Date.now(),
        status: 'pending',
      };
      
      setPendingRequests(prev => [...prev, pendingRequest]);
      
      // Send notification to admin
      await sendAdminNotification(
        `New user access request from ${data.username} for ${business.companyName}. Please review in your admin dashboard.`,
        business.phone
      );
      
      console.log('User access request submitted:', pendingRequest);
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };
  
  const findBusinessByAuthEmail = (authEmail: string): Business | null => {
    return businesses.find(b => b.authEmail === authEmail) || null;
  };
  
  const approveUserRequest = async (requestId: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const request = pendingRequests.find(r => r.id === requestId);
      if (!request) {
        throw new Error('Request not found');
      }
      
      const business = businesses.find(b => b.authEmail === request.businessAuthEmail);
      if (!business) {
        throw new Error('Business not found');
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create the user account
      const userId = `user-${Date.now()}`;
      
      const newUser: User = {
        id: userId,
        username: request.username,
        email: request.email,
        phone: request.phone,
        role: 'user',
        colorScheme: 'blue',
        businessEmail: request.businessAuthEmail,
        companyName: business.companyName,
      };
      
      // Update request status
      setPendingRequests(prev => 
        prev.map(r => r.id === requestId ? { ...r, status: 'approved' as const } : r)
      );
      
      // Log activity
      logActivity(userId, 'access_approved');
      
      console.log('User account approved and created:', newUser);
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };
  
  const rejectUserRequest = async (requestId: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const request = pendingRequests.find(r => r.id === requestId);
      if (!request) {
        throw new Error('Request not found');
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Update request status
      setPendingRequests(prev => 
        prev.map(r => r.id === requestId ? { ...r, status: 'rejected' as const } : r)
      );
      
      // Log activity
      if (user) {
        logActivity(user.id, 'access_rejected');
      }
      
      console.log('User access request rejected:', requestId);
      
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };
  
  const sendAdminNotification = async (message: string, phone: string) => {
    try {
      // In a real app, this would send an SMS via Twilio or similar service
      console.log(`SMS to ${phone}: ${message}`);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
    } catch (err) {
      console.error('Failed to send admin notification:', err);
    }
  };
  
  const exportSuperAdminLogs = (): string => {
    const headers = ['Timestamp', 'User ID', 'Username', 'Action', 'Message ID', 'Date/Time'];
    const csvContent = [headers.join(',')];
    
    superAdminLogs.forEach(log => {
      const row = [
        log.timestamp.toString(),
        log.userId,
        log.username,
        log.action,
        log.messageId || '',
        new Date(log.timestamp).toLocaleString()
      ];
      csvContent.push(row.join(','));
    });
    
    return csvContent.join('\n');
  };
  
  const getAllBusinessStats = () => {
    const totalBusinesses = businesses.length;
    const totalAdmins = MOCK_USERS.filter(u => u.role === 'admin').length;
    const totalUsers = MOCK_USERS.filter(u => u.role === 'user').length;
    
    return { totalBusinesses, totalAdmins, totalUsers };
  };

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    isVerifying2FA,
    tempUserId,
    activityLogs,
    superAdminLogs,
    businesses,
    pendingRequests,
    error,
    login,
    verify2FA,
    logout,
    updateUserTheme,
    logActivity,
    signupNewBusiness,
    requestUserAccount,
    findBusinessByAuthEmail,
    approveUserRequest,
    rejectUserRequest,
    sendAdminNotification,
    exportSuperAdminLogs,
    getAllBusinessStats,
  };
});
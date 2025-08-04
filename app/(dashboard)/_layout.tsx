import React from 'react';
import { Stack } from 'expo-router';
import { useAuth } from '@/hooks/auth-store';
import { useTheme } from '@/components/ThemeProvider';

export default function DashboardLayout() {
  const { user } = useAuth();
  const { theme } = useTheme();
  
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: user?.role === 'super_admin'
            ? 'MPR Designs - Super Admin'
            : user?.role === 'admin' 
            ? `${user.companyName || 'Dash2FA'} Admin` 
            : user?.companyName || 'Dash2FA',
        }}
      />
      <Stack.Screen
        name="message/[id]"
        options={{
          title: 'Message Details',
        }}
      />
      <Stack.Screen
        name="activity-logs"
        options={{
          title: 'Activity Logs',
        }}
      />
      <Stack.Screen
        name="settings"
        options={{
          title: 'Settings',
        }}
      />
      <Stack.Screen
        name="pending-requests"
        options={{
          title: 'Access Requests',
        }}
      />
      <Stack.Screen
        name="super-admin-logs"
        options={{
          title: 'Super Admin Activity Logs',
        }}
      />
    </Stack>
  );
}
import React from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Stack } from 'expo-router';
import { UserCheck, Clock, CheckCircle, XCircle } from 'lucide-react-native';
import { useAuth } from '@/hooks/auth-store';
import { useTheme } from '@/components/ThemeProvider';
import PendingRequestItem from '@/components/ui/PendingRequestItem';
import { EmptyState } from '@/components/ui/EmptyState';

export default function PendingRequestsScreen() {
  const { user, pendingRequests, isLoading } = useAuth();
  const { colors } = useTheme();

  if (user?.role !== 'admin') {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack.Screen options={{ title: 'Access Denied' }} />
        <EmptyState
          icon={<XCircle size={64} color={colors.textSecondary} />}
          title="Access Denied"
          message="Only administrators can view pending requests."
        />
      </View>
    );
  }

  const pendingCount = pendingRequests.filter(r => r.status === 'pending').length;
  const approvedCount = pendingRequests.filter(r => r.status === 'approved').length;
  const rejectedCount = pendingRequests.filter(r => r.status === 'rejected').length;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen 
        options={{ 
          title: 'Access Requests',
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
        }} 
      />
      
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={isLoading} tintColor={colors.primary} />
        }
      >
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Clock size={24} color={colors.warning} />
            <Text style={[styles.statNumber, { color: colors.text }]}>{pendingCount}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Pending</Text>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <CheckCircle size={24} color="#10B981" />
            <Text style={[styles.statNumber, { color: colors.text }]}>{approvedCount}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Approved</Text>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <XCircle size={24} color="#EF4444" />
            <Text style={[styles.statNumber, { color: colors.text }]}>{rejectedCount}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Rejected</Text>
          </View>
        </View>

        <View style={styles.content}>
          {pendingRequests.length === 0 ? (
            <EmptyState
              icon={<UserCheck size={64} color={colors.textSecondary} />}
              title="No Access Requests"
              message="There are currently no user access requests to review."
            />
          ) : (
            <>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                All Requests ({pendingRequests.length})
              </Text>
              
              {pendingRequests
                .sort((a, b) => {
                  if (a.status === 'pending' && b.status !== 'pending') return -1;
                  if (a.status !== 'pending' && b.status === 'pending') return 1;
                  return b.requestedAt - a.requestedAt;
                })
                .map((request) => (
                  <PendingRequestItem key={request.id} request={request} />
                ))}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    gap: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
});
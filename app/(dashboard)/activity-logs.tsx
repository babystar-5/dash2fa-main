import React from 'react';
import { StyleSheet, View, FlatList, SafeAreaView } from 'react-native';
import { useAuth } from '@/hooks/auth-store';
import { useTheme } from '@/components/ThemeProvider';
import { ActivityLogItem } from '@/components/ui/ActivityLogItem';
import { EmptyState } from '@/components/ui/EmptyState';
import { Footer } from '@/components/ui/Footer';
import { ClipboardList } from 'lucide-react-native';

export default function ActivityLogsScreen() {
  const { user, activityLogs } = useAuth();
  const { theme } = useTheme();
  
  // Only admin can view activity logs (super admin has separate dashboard)
  if (user?.role !== 'admin') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <EmptyState
          title="Access Denied"
          message="You don't have permission to view this page"
          icon={<ClipboardList size={48} color={theme.primary} />}
        />
        <Footer />
      </SafeAreaView>
    );
  }
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        {activityLogs.length > 0 ? (
          <FlatList
            data={activityLogs}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <ActivityLogItem log={item} />}
            contentContainerStyle={styles.listContent}
            testID="activity-logs-list"
          />
        ) : (
          <EmptyState
            title="No Activity"
            message="There are no activity logs to display"
            icon={<ClipboardList size={48} color={theme.primary} />}
          />
        )}
      </View>
      
      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  listContent: {
    paddingBottom: 16,
  },
});
import React, { useState } from 'react';
import { StyleSheet, View, FlatList, SafeAreaView, Text, Alert, Platform } from 'react-native';
import { useAuth } from '@/hooks/auth-store';
import { useTheme } from '@/components/ThemeProvider';
import { ActivityLogItem } from '@/components/ui/ActivityLogItem';
import { EmptyState } from '@/components/ui/EmptyState';
import { Footer } from '@/components/ui/Footer';
import { Button } from '@/components/ui/Button';
import { ClipboardList, Building2, Users, Shield } from 'lucide-react-native';

export default function SuperAdminLogsScreen() {
  const { user, superAdminLogs, exportSuperAdminLogs, getAllBusinessStats, businesses } = useAuth();
  const { theme } = useTheme();
  const [isExporting, setIsExporting] = useState<boolean>(false);
  
  // Only super admin can view this page
  if (user?.role !== 'super_admin') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <EmptyState
          title="Access Denied"
          message="You don't have permission to view this page"
          icon={<Shield size={48} color={theme.primary} />}
        />
        <Footer />
      </SafeAreaView>
    );
  }
  
  const stats = getAllBusinessStats();
  
  const handleExportLogs = async () => {
    setIsExporting(true);
    
    try {
      const csvData = exportSuperAdminLogs();
      
      if (Platform.OS === 'web') {
        // For web, create a download link
        const blob = new Blob([csvData], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `super-admin-logs-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        Alert.alert('Success', 'Activity logs exported successfully!');
      } else {
        // For mobile, show the CSV data (in a real app, you'd use a file system API)
        Alert.alert(
          'Export Data',
          'CSV data generated. In a production app, this would be saved to your device.',
          [
            { text: 'OK', style: 'default' },
            { 
              text: 'Copy to Clipboard', 
              onPress: () => {
                // In a real app, you'd copy to clipboard
                console.log('CSV Data:', csvData);
              }
            }
          ]
        );
      }
    } catch {
      Alert.alert('Error', 'Failed to export activity logs');
    } finally {
      setIsExporting(false);
    }
  };
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        {/* Platform Statistics */}
        <View style={styles.statsContainer}>
          <Text style={[styles.statsTitle, { color: theme.text }]}>Platform Overview</Text>
          
          <View style={styles.statsGrid}>
            <View style={[styles.statCard, { backgroundColor: theme.surface }]}>
              <Building2 size={24} color={theme.primary} />
              <Text style={[styles.statNumber, { color: theme.text }]}>{stats.totalBusinesses}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Businesses</Text>
            </View>
            
            <View style={[styles.statCard, { backgroundColor: theme.surface }]}>
              <Shield size={24} color={theme.primary} />
              <Text style={[styles.statNumber, { color: theme.text }]}>{stats.totalAdmins}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Admins</Text>
            </View>
            
            <View style={[styles.statCard, { backgroundColor: theme.surface }]}>
              <Users size={24} color={theme.primary} />
              <Text style={[styles.statNumber, { color: theme.text }]}>{stats.totalUsers}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Users</Text>
            </View>
          </View>
        </View>
        
        {/* Business List */}
        <View style={styles.businessSection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Active Businesses</Text>
          {businesses.map((business) => (
            <View key={business.id} style={[styles.businessCard, { backgroundColor: theme.surface }]}>
              <Text style={[styles.businessName, { color: theme.text }]}>{business.companyName}</Text>
              <Text style={[styles.businessEmail, { color: theme.textSecondary }]}>{business.authEmail}</Text>
              <Text style={[styles.businessDate, { color: theme.textSecondary }]}>
                Created: {new Date(business.createdAt).toLocaleDateString()}
              </Text>
            </View>
          ))}
        </View>
        
        {/* Export Button */}
        <View style={styles.exportSection}>
          <Button
            title={isExporting ? 'Exporting...' : 'Export Activity Logs'}
            onPress={handleExportLogs}
            disabled={isExporting || superAdminLogs.length === 0}
            style={styles.exportButton}
          />
        </View>
        
        {/* Activity Logs */}
        <View style={styles.logsSection}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Super Admin Activity</Text>
          {superAdminLogs.length > 0 ? (
            <FlatList
              data={superAdminLogs}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <ActivityLogItem log={item} />}
              contentContainerStyle={styles.listContent}
              testID="super-admin-logs-list"
            />
          ) : (
            <EmptyState
              title="No Activity"
              message="No super admin activity logs to display"
              icon={<ClipboardList size={48} color={theme.primary} />}
            />
          )}
        </View>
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
  statsContainer: {
    marginBottom: 24,
  },
  statsTitle: {
    fontSize: 20,
    fontWeight: 'bold' as const,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold' as const,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  businessSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    marginBottom: 12,
  },
  businessCard: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  businessName: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
  businessEmail: {
    fontSize: 14,
    marginTop: 4,
  },
  businessDate: {
    fontSize: 12,
    marginTop: 4,
  },
  exportSection: {
    marginBottom: 24,
  },
  exportButton: {
    marginTop: 0,
  },
  logsSection: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 16,
  },
});
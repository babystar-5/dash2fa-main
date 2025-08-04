import React, { useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Settings, LogOut, Activity, MessageSquare, Mail, Filter, UserCheck, Building2, Users } from 'lucide-react-native';
import { useAuth } from '@/hooks/auth-store';
import { useMessages } from '@/hooks/message-store';
import { useTheme } from '@/components/ThemeProvider';
import { ConversationItem } from '@/components/ui/ConversationItem';
import { EmptyState } from '@/components/ui/EmptyState';
import { Footer } from '@/components/ui/Footer';

export default function DashboardScreen() {
  const router = useRouter();
  const { user, logout, pendingRequests, businesses } = useAuth();
  const { 
    selectConversation, 
    selectedConversationId, 
    messageFilter, 
    setMessageFilter, 
    getFilteredConversations 
  } = useMessages();
  const { theme } = useTheme();
  
  const filteredConversations = getFilteredConversations();
  
  useEffect(() => {
    // Redirect to login if not authenticated
    if (!user) {
      router.replace('/login');
    }
  }, [user, router]);
  
  if (!user) {
    return null;
  }
  
  const handleConversationPress = (conversationId: string) => {
    selectConversation(conversationId);
    router.push(`/message/${conversationId}`);
  };
  
  const handleSettingsPress = () => {
    router.push('/settings');
  };
  
  const handleActivityLogsPress = () => {
    router.push('/activity-logs');
  };
  
  const handlePendingRequestsPress = () => {
    router.push('/pending-requests');
  };
  
  const handleSuperAdminLogsPress = () => {
    router.push('/super-admin-logs');
  };
  
  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };
  
  // Super admin specific functions
  const getTotalUsers = () => {
    return businesses.reduce((total, business) => {
      // In a real app, you'd fetch user counts from API
      // For now, simulate based on business data
      return total + (business.id === 'business-1' ? 5 : 3); // Mock user counts
    }, 0);
  };
  
  const getTotalAdmins = () => {
    return businesses.length; // Each business has one admin
  };
  
  // If super admin, show different dashboard
  if (user.role === 'super_admin') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <Text style={[styles.welcomeText, { color: theme.text }]}>
            MPR Designs Super Admin
          </Text>
          <Text style={[styles.subWelcomeText, { color: theme.text + 'CC' }]}>
            Platform Overview & Management
          </Text>
          
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[styles.headerButton, { backgroundColor: theme.accent + '20' }]}
              onPress={handleSuperAdminLogsPress}
              testID="super-admin-logs-button"
            >
              <Activity size={20} color={theme.accent} />
              <Text style={[styles.headerButtonText, { color: theme.accent }]}>
                Activity Logs
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.headerButton, { backgroundColor: theme.secondary + '20' }]}
              onPress={handleSettingsPress}
              testID="settings-button"
            >
              <Settings size={20} color={theme.secondary} />
              <Text style={[styles.headerButtonText, { color: theme.secondary }]}>
                Settings
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.headerButton, { backgroundColor: '#e74c3c20' }]}
              onPress={handleLogout}
              testID="logout-button"
            >
              <LogOut size={20} color="#e74c3c" />
              <Text style={[styles.headerButtonText, { color: '#e74c3c' }]}>
                Logout
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.content}>
          {/* Platform Statistics */}
          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Building2 size={24} color={theme.primary} />
              <Text style={[styles.statNumber, { color: theme.text }]}>{businesses.length}</Text>
              <Text style={[styles.statLabel, { color: theme.text + 'CC' }]}>Companies</Text>
            </View>
            
            <View style={[styles.statCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <UserCheck size={24} color={theme.accent} />
              <Text style={[styles.statNumber, { color: theme.text }]}>{getTotalAdmins()}</Text>
              <Text style={[styles.statLabel, { color: theme.text + 'CC' }]}>Admins</Text>
            </View>
            
            <View style={[styles.statCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Users size={24} color={theme.secondary} />
              <Text style={[styles.statNumber, { color: theme.text }]}>{getTotalUsers()}</Text>
              <Text style={[styles.statLabel, { color: theme.text + 'CC' }]}>Total Users</Text>
            </View>
          </View>
          
          {/* Companies List */}
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Companies on Platform
            </Text>
          </View>
          
          <FlatList
            data={businesses}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={[styles.companyCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <View style={styles.companyHeader}>
                  <Building2 size={20} color={theme.primary} />
                  <Text style={[styles.companyName, { color: theme.text }]}>{item.companyName}</Text>
                </View>
                <Text style={[styles.companyEmail, { color: theme.text + 'CC' }]}>{item.authEmail}</Text>
                <Text style={[styles.companyPhone, { color: theme.text + '80' }]}>{item.phone}</Text>
                <View style={styles.companyStats}>
                  <Text style={[styles.companyStatText, { color: theme.accent }]}>
                    Admin: 1 • Users: {item.id === 'business-1' ? '5' : '3'}
                  </Text>
                  <Text style={[styles.companyDate, { color: theme.text + '60' }]}>
                    Created: {new Date(item.createdAt).toLocaleDateString()}
                  </Text>
                </View>
              </View>
            )}
            contentContainerStyle={styles.listContent}
            testID="companies-list"
          />
        </View>
        
        <Footer />
      </SafeAreaView>
    );
  }
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <Text style={[styles.welcomeText, { color: theme.text }]}>
          Welcome, {user.username}!
        </Text>
        
        <View style={styles.headerActions}>
          {user.role === 'admin' && (
            <>
              <TouchableOpacity
                style={[styles.headerButton, { backgroundColor: theme.accent + '20' }]}
                onPress={handleActivityLogsPress}
                testID="activity-logs-button"
              >
                <Activity size={20} color={theme.accent} />
                <Text style={[styles.headerButtonText, { color: theme.accent }]}>
                  Activity Logs
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.headerButton, { backgroundColor: '#f39c12' + '20' }]}
                onPress={handlePendingRequestsPress}
                testID="pending-requests-button"
              >
                <UserCheck size={20} color="#f39c12" />
                <Text style={[styles.headerButtonText, { color: '#f39c12' }]}>
                  Access Requests
                  {pendingRequests.filter(r => r.status === 'pending').length > 0 && (
                    <Text style={[styles.badgeText, { backgroundColor: '#e74c3c' }]}>
                      {' '}({pendingRequests.filter(r => r.status === 'pending').length})
                    </Text>
                  )}
                </Text>
              </TouchableOpacity>
            </>
          )}
          
          <TouchableOpacity
            style={[styles.headerButton, { backgroundColor: theme.secondary + '20' }]}
            onPress={handleSettingsPress}
            testID="settings-button"
          >
            <Settings size={20} color={theme.secondary} />
            <Text style={[styles.headerButtonText, { color: theme.secondary }]}>
              Settings
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.headerButton, { backgroundColor: '#e74c3c20' }]}
            onPress={handleLogout}
            testID="logout-button"
          >
            <LogOut size={20} color="#e74c3c" />
            <Text style={[styles.headerButtonText, { color: '#e74c3c' }]}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.content}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Messages
          </Text>
          
          <View style={styles.filterContainer}>
            <TouchableOpacity
              style={[
                styles.filterButton,
                messageFilter === 'all' && styles.activeFilterButton,
                { 
                  backgroundColor: messageFilter === 'all' ? theme.primary : theme.surface,
                  borderColor: theme.border 
                }
              ]}
              onPress={() => setMessageFilter('all')}
              testID="filter-all-button"
            >
              <Filter 
                size={16} 
                color={messageFilter === 'all' ? '#fff' : theme.text} 
              />
              <Text style={[
                styles.filterButtonText,
                { color: messageFilter === 'all' ? '#fff' : theme.text }
              ]}>
                All
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.filterButton,
                messageFilter === 'text' && styles.activeFilterButton,
                { 
                  backgroundColor: messageFilter === 'text' ? theme.primary : theme.surface,
                  borderColor: theme.border 
                }
              ]}
              onPress={() => setMessageFilter('text')}
              testID="filter-text-button"
            >
              <MessageSquare 
                size={16} 
                color={messageFilter === 'text' ? '#fff' : theme.text} 
              />
              <Text style={[
                styles.filterButtonText,
                { color: messageFilter === 'text' ? '#fff' : theme.text }
              ]}>
                SMS
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.filterButton,
                messageFilter === 'email' && styles.activeFilterButton,
                { 
                  backgroundColor: messageFilter === 'email' ? theme.primary : theme.surface,
                  borderColor: theme.border 
                }
              ]}
              onPress={() => setMessageFilter('email')}
              testID="filter-email-button"
            >
              <Mail 
                size={16} 
                color={messageFilter === 'email' ? '#fff' : theme.text} 
              />
              <Text style={[
                styles.filterButtonText,
                { color: messageFilter === 'email' ? '#fff' : theme.text }
              ]}>
                Email
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {filteredConversations.length > 0 ? (
          <FlatList
            data={filteredConversations}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ConversationItem
                conversation={item}
                isSelected={item.id === selectedConversationId}
                onPress={() => handleConversationPress(item.id)}
              />
            )}
            contentContainerStyle={styles.listContent}
            testID="conversations-list"
          />
        ) : (
          <EmptyState
            title={`No ${messageFilter === 'all' ? '' : messageFilter === 'text' ? 'SMS' : 'Email'} Messages`}
            message={`Your ${messageFilter === 'all' ? 'inbox' : messageFilter === 'text' ? 'SMS inbox' : 'email inbox'} is empty. Messages will appear here when you receive them.`}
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
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold' as const,
    marginBottom: 16,
  },
  headerActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  headerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  headerButtonText: {
    marginLeft: 6,
    fontWeight: '500' as const,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    marginBottom: 12,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  activeFilterButton: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  filterButtonText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '500' as const,
  },
  listContent: {
    paddingBottom: 16,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold' as const,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    overflow: 'hidden',
  },
  subWelcomeText: {
    fontSize: 16,
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  companyCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  companyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  companyName: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    marginLeft: 8,
  },
  companyEmail: {
    fontSize: 14,
    marginBottom: 4,
  },
  companyPhone: {
    fontSize: 14,
    marginBottom: 12,
  },
  companyStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  companyStatText: {
    fontSize: 14,
    fontWeight: '500' as const,
  },
  companyDate: {
    fontSize: 12,
  },
});
import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Image } from 'expo-image';
import { useAuth } from '@/hooks/auth-store';
import { useTheme } from '@/components/ThemeProvider';
import { ThemeSelector } from '@/components/ui/ThemeSelector';
import { Footer } from '@/components/ui/Footer';
import { Shield, User } from 'lucide-react-native';

export default function SettingsScreen() {
  const { user } = useAuth();
  const { theme } = useTheme();
  
  if (!user) {
    return null;
  }
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            {user.avatar ? (
              <Image
                source={{ uri: user.avatar }}
                style={styles.avatar}
                contentFit="cover"
              />
            ) : (
              <View style={[styles.avatarPlaceholder, { backgroundColor: theme.secondary }]}>
                <Text style={styles.avatarText}>
                  {user.username.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={[styles.username, { color: theme.text }]}>
              {user.username}
            </Text>
            <Text style={[styles.email, { color: theme.text + 'CC' }]}>
              {user.email}
            </Text>
            
            <View style={[styles.roleContainer, { backgroundColor: theme.primary + '20' }]}>
              {user.role === 'admin' ? (
                <>
                  <Shield size={16} color={theme.primary} />
                  <Text style={[styles.roleText, { color: theme.primary }]}>
                    Administrator
                  </Text>
                </>
              ) : (
                <>
                  <User size={16} color={theme.primary} />
                  <Text style={[styles.roleText, { color: theme.primary }]}>
                    Regular User
                  </Text>
                </>
              )}
            </View>
          </View>
        </View>
        
        <View style={[styles.section, { borderColor: theme.border }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Appearance
          </Text>
          <ThemeSelector />
        </View>
        
        <View style={[styles.section, { borderColor: theme.border }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Security
          </Text>
          
          <TouchableOpacity 
            style={[styles.securityOption, { backgroundColor: theme.background }]}
            testID="change-password-button"
          >
            <Text style={[styles.securityOptionText, { color: theme.text }]}>
              Change Password
            </Text>
            <Text style={[styles.securityOptionHint, { color: theme.text + '80' }]}>
              Not available in demo
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.securityOption, { backgroundColor: theme.background }]}
            testID="two-factor-settings-button"
          >
            <Text style={[styles.securityOptionText, { color: theme.text }]}>
              Two-Factor Authentication
            </Text>
            <Text style={[styles.securityOptionHint, { color: theme.text + '80' }]}>
              Enabled
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      
      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
  profileInfo: {
    flex: 1,
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    marginBottom: 8,
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  roleText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    marginBottom: 24,
    borderTopWidth: 1,
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  securityOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  securityOptionText: {
    fontSize: 16,
    fontWeight: '500',
  },
  securityOptionHint: {
    fontSize: 14,
  },
});
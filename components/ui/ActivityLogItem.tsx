import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LogIn, LogOut, Eye } from 'lucide-react-native';
import { useTheme } from '@/components/ThemeProvider';
import { ActivityLog } from '@/types/auth';

interface ActivityLogItemProps {
  log: ActivityLog;
}

export const ActivityLogItem: React.FC<ActivityLogItemProps> = ({ log }) => {
  const { theme } = useTheme();
  
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };
  
  const getActionIcon = () => {
    switch (log.action) {
      case 'login':
        return <LogIn size={18} color={theme.accent} />;
      case 'logout':
        return <LogOut size={18} color={theme.secondary} />;
      case 'view_message':
        return <Eye size={18} color={theme.primary} />;
      default:
        return null;
    }
  };
  
  const getActionText = () => {
    switch (log.action) {
      case 'login':
        return 'logged in';
      case 'logout':
        return 'logged out';
      case 'view_message':
        return `viewed message ${log.messageId}`;
      default:
        return 'performed an action';
    }
  };
  
  return (
    <View style={[styles.container, { borderColor: theme.border }]} testID={`log-${log.id}`}>
      <View style={styles.iconContainer}>
        {getActionIcon()}
      </View>
      <View style={styles.contentContainer}>
        <Text style={[styles.username, { color: theme.text }]}>
          {log.username}
        </Text>
        <Text style={[styles.action, { color: theme.text + 'CC' }]}>
          {getActionText()}
        </Text>
      </View>
      <Text style={[styles.timestamp, { color: theme.text + '80' }]}>
        {formatTime(log.timestamp)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  contentContainer: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    fontWeight: '500',
  },
  action: {
    fontSize: 14,
  },
  timestamp: {
    fontSize: 12,
  },
});
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Mail, MessageSquare } from 'lucide-react-native';
import { useTheme } from '@/components/ThemeProvider';
import { Conversation } from '@/types/message';

interface ConversationItemProps {
  conversation: Conversation;
  isSelected: boolean;
  onPress: () => void;
}

export const ConversationItem: React.FC<ConversationItemProps> = ({
  conversation,
  isSelected,
  onPress,
}) => {
  const { theme } = useTheme();
  const { lastMessage } = conversation;
  
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    
    // If today, show time
    if (date.toDateString() === now.toDateString()) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    
    // If this week, show day name
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays < 7) {
      return date.toLocaleDateString([], { weekday: 'short' });
    }
    
    // Otherwise show date
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };
  
  return (
    <TouchableOpacity
      style={[
        styles.container,
        isSelected && { backgroundColor: `${theme.primary}20` },
      ]}
      onPress={onPress}
      testID={`conversation-${conversation.id}`}
    >
      <View style={styles.avatarContainer}>
        {lastMessage.senderAvatar ? (
          <Image
            source={{ uri: lastMessage.senderAvatar }}
            style={styles.avatar}
            contentFit="cover"
          />
        ) : (
          <View style={[styles.avatarPlaceholder, { backgroundColor: theme.secondary }]}>
            <Text style={styles.avatarText}>
              {lastMessage.senderName.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
      </View>
      
      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <Text 
            style={[
              styles.senderName, 
              { color: theme.text },
              conversation.unreadCount > 0 && styles.unreadText,
            ]} 
            numberOfLines={1}
          >
            {lastMessage.senderName}
          </Text>
          <Text style={[styles.timestamp, { color: theme.text + '80' }]}>
            {formatTime(lastMessage.timestamp)}
          </Text>
        </View>
        
        <View style={styles.previewContainer}>
          <View style={styles.typeIndicator}>
            {lastMessage.type === 'email' ? (
              <Mail size={14} color={theme.primary} />
            ) : (
              <MessageSquare size={14} color={theme.primary} />
            )}
          </View>
          
          <Text 
            style={[
              styles.preview, 
              { color: theme.text + 'CC' },
              conversation.unreadCount > 0 && styles.unreadText,
            ]} 
            numberOfLines={1}
          >
            {lastMessage.type === 'email' && lastMessage.subject 
              ? lastMessage.subject 
              : lastMessage.content}
          </Text>
          
          {conversation.unreadCount > 0 && (
            <View style={[styles.badge, { backgroundColor: theme.primary }]}>
              <Text style={styles.badgeText}>
                {conversation.unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 8,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  senderName: {
    fontSize: 16,
    flex: 1,
  },
  unreadText: {
    fontWeight: 'bold',
  },
  timestamp: {
    fontSize: 12,
    marginLeft: 8,
  },
  previewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeIndicator: {
    marginRight: 6,
  },
  preview: {
    fontSize: 14,
    flex: 1,
  },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    paddingHorizontal: 4,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
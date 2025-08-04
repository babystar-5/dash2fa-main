import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Mail, MessageSquare } from 'lucide-react-native';
import { useTheme } from '@/components/ThemeProvider';
import { Message } from '@/types/message';

interface MessageBubbleProps {
  message: Message;
  onPress: () => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, onPress }) => {
  const { theme } = useTheme();
  
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: message.read ? theme.background : `${theme.primary}15` }
      ]}
      onPress={onPress}
      testID={`message-${message.id}`}
    >
      <View style={styles.avatarContainer}>
        {message.senderAvatar ? (
          <Image
            source={{ uri: message.senderAvatar }}
            style={styles.avatar}
            contentFit="cover"
          />
        ) : (
          <View style={[styles.avatarPlaceholder, { backgroundColor: theme.secondary }]}>
            <Text style={styles.avatarText}>
              {message.senderName.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
      </View>
      
      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={[styles.senderName, { color: theme.text }]} numberOfLines={1}>
            {message.senderName}
          </Text>
          <Text style={[styles.timestamp, { color: theme.text + '80' }]}>
            {formatTime(message.timestamp)}
          </Text>
        </View>
        
        {message.type === 'email' && message.subject && (
          <Text style={[styles.subject, { color: theme.text }]} numberOfLines={1}>
            {message.subject}
          </Text>
        )}
        
        <Text style={[styles.content, { color: theme.text + 'CC' }]} numberOfLines={2}>
          {message.content}
        </Text>
      </View>
      
      <View style={styles.typeIndicator}>
        {message.type === 'email' ? (
          <Mail size={16} color={theme.primary} />
        ) : (
          <MessageSquare size={16} color={theme.primary} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  avatarContainer: {
    marginRight: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  contentContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  senderName: {
    fontWeight: 'bold',
    fontSize: 16,
    flex: 1,
  },
  timestamp: {
    fontSize: 12,
    marginLeft: 8,
  },
  subject: {
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 2,
  },
  content: {
    fontSize: 14,
  },
  typeIndicator: {
    justifyContent: 'center',
    marginLeft: 8,
  },
});
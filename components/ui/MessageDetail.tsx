import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { Mail, MessageSquare } from 'lucide-react-native';
import { useTheme } from '@/components/ThemeProvider';
import { Message } from '@/types/message';

interface MessageDetailProps {
  message: Message;
}

export const MessageDetail: React.FC<MessageDetailProps> = ({ message }) => {
  const { theme } = useTheme();
  
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString([], {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };
  
  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      testID={`message-detail-${message.id}`}
    >
      <View style={styles.header}>
        <View style={styles.senderInfo}>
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
          
          <View style={styles.senderDetails}>
            <Text style={[styles.senderName, { color: theme.text }]}>
              {message.senderName}
            </Text>
            <Text style={[styles.timestamp, { color: theme.text + '80' }]}>
              {formatDate(message.timestamp)}
            </Text>
          </View>
        </View>
        
        <View style={[styles.typeIndicator, { backgroundColor: `${theme.primary}20` }]}>
          {message.type === 'email' ? (
            <>
              <Mail size={16} color={theme.primary} />
              <Text style={[styles.typeText, { color: theme.primary }]}>Email</Text>
            </>
          ) : (
            <>
              <MessageSquare size={16} color={theme.primary} />
              <Text style={[styles.typeText, { color: theme.primary }]}>Text</Text>
            </>
          )}
        </View>
      </View>
      
      {message.type === 'email' && message.subject && (
        <Text style={[styles.subject, { color: theme.text }]}>
          {message.subject}
        </Text>
      )}
      
      <View style={[styles.messageBody, { borderColor: theme.border }]}>
        <Text style={[styles.content, { color: theme.text }]}>
          {message.content}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  senderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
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
  senderDetails: {
    marginLeft: 12,
  },
  senderName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  timestamp: {
    fontSize: 14,
  },
  typeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  typeText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '500',
  },
  subject: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  messageBody: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 8,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
  },
});
import React, { useEffect } from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useMessages } from '@/hooks/message-store';
import { useTheme } from '@/components/ThemeProvider';
import { MessageDetail } from '@/components/ui/MessageDetail';
import { EmptyState } from '@/components/ui/EmptyState';

export default function MessageDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { 
    selectConversation, 
    getMessagesForConversation, 
    markMessageAsRead 
  } = useMessages();
  const { theme } = useTheme();
  
  useEffect(() => {
    if (id) {
      selectConversation(id);
    }
  }, [id, selectConversation]);
  
  const messages = id ? getMessagesForConversation(id) : [];
  
  useEffect(() => {
    // Mark the last message as read when viewing the conversation
    if (messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      if (!lastMessage.read) {
        markMessageAsRead(lastMessage.id);
      }
    }
  }, [messages, markMessageAsRead]);
  
  if (!id || messages.length === 0) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <EmptyState
          title="No Message Selected"
          message="Select a conversation to view messages"
        />
      </SafeAreaView>
    );
  }
  
  // Get the last message in the conversation
  const message = messages[messages.length - 1];
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <MessageDetail message={message} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
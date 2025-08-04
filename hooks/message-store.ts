import { useEffect, useState } from 'react';
import createContextHook from '@nkzw/create-context-hook';
import { Message, Conversation, MessageType } from '@/types/message';
import { MOCK_MESSAGES, MOCK_CONVERSATIONS } from '@/mocks/messages';
import { useAuth } from '@/hooks/auth-store';

interface MessageState {
  messages: Message[];
  conversations: Conversation[];
  selectedConversationId: string | null;
  messageFilter: MessageType | 'all';
  isLoading: boolean;
  error: string | null;
  selectConversation: (conversationId: string) => void;
  markMessageAsRead: (messageId: string) => void;
  getMessagesForConversation: (conversationId: string) => Message[];
  getUnreadCount: () => number;
  setMessageFilter: (filter: MessageType | 'all') => void;
  getFilteredConversations: () => Conversation[];
}

export const [MessageContext, useMessages] = createContextHook<MessageState>(() => {
  const { user, logActivity } = useAuth();
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [messageFilter, setMessageFilter] = useState<MessageType | 'all'>('all');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Filter conversations based on the current user
    if (user) {
      const userConversations = MOCK_CONVERSATIONS.filter(conv => 
        conv.participants.includes(user.id)
      );
      setConversations(userConversations);
    } else {
      setConversations([]);
    }
  }, [user]);

  const selectConversation = (conversationId: string) => {
    setSelectedConversationId(conversationId);
  };

  const markMessageAsRead = (messageId: string) => {
    setMessages(prevMessages => 
      prevMessages.map(msg => 
        msg.id === messageId 
          ? { ...msg, read: true } 
          : msg
      )
    );

    // Update conversation unread count
    setConversations(prevConversations => 
      prevConversations.map(conv => {
        const message = messages.find(m => m.id === messageId);
        if (message && conv.lastMessage.id === messageId) {
          return {
            ...conv,
            unreadCount: Math.max(0, conv.unreadCount - 1)
          };
        }
        return conv;
      })
    );

    // Log activity if user is viewing a message
    if (user) {
      logActivity(user.id, 'view_message', messageId);
    }
  };

  const getMessagesForConversation = (conversationId: string): Message[] => {
    const conversation = conversations.find(c => c.id === conversationId);
    
    if (!conversation) return [];
    
    return messages.filter(message => 
      conversation.participants.includes(message.senderId) && 
      conversation.participants.includes(message.recipientId)
    ).sort((a, b) => a.timestamp - b.timestamp);
  };

  const getUnreadCount = (): number => {
    if (!user) return 0;
    
    return conversations.reduce((total, conv) => total + conv.unreadCount, 0);
  };

  const getFilteredConversations = (): Conversation[] => {
    if (messageFilter === 'all') {
      return conversations;
    }
    
    return conversations.filter(conv => conv.lastMessage.type === messageFilter);
  };

  return {
    messages,
    conversations,
    selectedConversationId,
    messageFilter,
    isLoading,
    error,
    selectConversation,
    markMessageAsRead,
    getMessagesForConversation,
    getUnreadCount,
    setMessageFilter,
    getFilteredConversations,
  };
});
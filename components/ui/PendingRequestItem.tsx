import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Check, X, Clock, User, Mail, Phone } from 'lucide-react-native';
import { PendingUserRequest } from '@/types/auth';
import { useAuth } from '@/hooks/auth-store';
import { useTheme } from '@/components/ThemeProvider';

interface PendingRequestItemProps {
  request: PendingUserRequest;
}

export default function PendingRequestItem({ request }: PendingRequestItemProps) {
  const { approveUserRequest, rejectUserRequest, isLoading } = useAuth();
  const { colors } = useTheme();

  const handleApprove = () => {
    Alert.alert(
      'Approve Access Request',
      `Are you sure you want to approve access for ${request.username}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Approve',
          style: 'default',
          onPress: () => approveUserRequest(request.id),
        },
      ]
    );
  };

  const handleReject = () => {
    Alert.alert(
      'Reject Access Request',
      `Are you sure you want to reject access for ${request.username}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reject',
          style: 'destructive',
          onPress: () => rejectUserRequest(request.id),
        },
      ]
    );
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = () => {
    switch (request.status) {
      case 'approved':
        return '#10B981';
      case 'rejected':
        return '#EF4444';
      default:
        return colors.warning;
    }
  };

  const getStatusIcon = () => {
    switch (request.status) {
      case 'approved':
        return <Check size={16} color="#10B981" />;
      case 'rejected':
        return <X size={16} color="#EF4444" />;
      default:
        return <Clock size={16} color={colors.warning} />;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <User size={20} color={colors.text} />
          <Text style={[styles.username, { color: colors.text }]}>{request.username}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() + '20' }]}>
          {getStatusIcon()}
          <Text style={[styles.statusText, { color: getStatusColor() }]}>
            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
          </Text>
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Mail size={16} color={colors.textSecondary} />
          <Text style={[styles.detailText, { color: colors.textSecondary }]}>{request.email}</Text>
        </View>
        <View style={styles.detailRow}>
          <Phone size={16} color={colors.textSecondary} />
          <Text style={[styles.detailText, { color: colors.textSecondary }]}>{request.phone}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={[styles.timestamp, { color: colors.textSecondary }]}>
          Requested {formatDate(request.requestedAt)}
        </Text>
        
        {request.status === 'pending' && (
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionButton, styles.rejectButton]}
              onPress={handleReject}
              disabled={isLoading}
            >
              <X size={16} color="#EF4444" />
              <Text style={[styles.actionText, { color: '#EF4444' }]}>Reject</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.actionButton, styles.approveButton]}
              onPress={handleApprove}
              disabled={isLoading}
            >
              <Check size={16} color="#10B981" />
              <Text style={[styles.actionText, { color: '#10B981' }]}>Approve</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  username: {
    fontSize: 16,
    fontWeight: '600',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  details: {
    gap: 8,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timestamp: {
    fontSize: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
  },
  approveButton: {
    borderColor: '#10B981',
    backgroundColor: '#10B981' + '10',
  },
  rejectButton: {
    borderColor: '#EF4444',
    backgroundColor: '#EF4444' + '10',
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
  },
});
import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Check, AlertCircle } from 'lucide-react-native';

import { COLORS, SPACING, SIZES, TYPOGRAPHY } from '../theme/theme';

import { SessionStatusType } from '../types';

interface StatusTrackerProps {
  currentStatus: SessionStatusType;
}

interface StepConfig {
  key: SessionStatusType;
  title: string;
  description: string;
}

const STEPS: StepConfig[] = [
  {
    key: 'created',
    title: 'Session Created',
    description: 'Secure prescription retrieval channel initialized.',
  },
  {
    key: 'waiting_authorization',
    title: 'Waiting for Authorization',
    description: 'Retrieving external database credentials and keys.',
  },
  {
    key: 'prescription_received',
    title: 'Prescription Received',
    description: 'Secure prescription data packages downloaded.',
  },
  {
    key: 'ready_to_submit',
    title: 'Ready to Submit Order',
    description: 'Data validated and formatted for order submission.',
  },
];

const StatusTracker: React.FC<StatusTrackerProps> = ({ currentStatus }) => {
  const getStatusIndex = (status: SessionStatusType): number => {
    switch (status) {
      case 'created':
        return 0;
      case 'waiting_authorization':
        return 1;
      case 'prescription_received':
        return 2;
      case 'ready_to_submit':
      case 'submitted':
        return 3;
      case 'failed':
        return -1;
      case 'idle':
      default:
        return -2;
    }
  };

  const currentIdx = getStatusIndex(currentStatus);

  return (
    <View style={styles.container}>
      {STEPS.map((step, idx) => {
        const isCompleted = idx < currentIdx || currentStatus === 'submitted';
        const isActive = idx === currentIdx;
        const isPending =
          idx > currentIdx &&
          currentStatus !== 'submitted' &&
          currentStatus !== 'failed';
        const isFailed = currentStatus === 'failed' && idx === currentIdx + 1;

        return (
          <View key={step.key} style={styles.stepRow}>
            <View style={styles.indicatorContainer}>
              <View
                style={[
                  styles.circle,
                  isCompleted && styles.circleCompleted,
                  isActive && styles.circleActive,
                  isPending && styles.circlePending,
                  isFailed && styles.circleFailed,
                ]}
              >
                {isCompleted ? (
                  <Check size={14} color={COLORS.white} strokeWidth={3} />
                ) : isFailed ? (
                  <AlertCircle size={14} color={COLORS.white} />
                ) : isActive ? (
                  <ActivityIndicator size="small" color={COLORS.primary} />
                ) : (
                  <View style={styles.innerDot} />
                )}
              </View>
              {idx < STEPS.length - 1 && (
                <View
                  style={[
                    styles.line,
                    idx < currentIdx || currentStatus === 'submitted'
                      ? styles.lineCompleted
                      : styles.linePending,
                  ]}
                />
              )}
            </View>

            <View style={styles.textContainer}>
              <Text
                style={[
                  styles.stepTitle,
                  isCompleted && styles.titleCompleted,
                  isActive && styles.titleActive,
                  isPending && styles.titlePending,
                  isFailed && styles.titleFailed,
                ]}
              >
                {step.title}
              </Text>
              <Text style={styles.stepDescription}>{step.description}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.md,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  indicatorContainer: {
    alignItems: 'center',
    marginRight: SPACING.md,
    height: 64,
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    zIndex: 2,
    backgroundColor: COLORS.surface,
  },
  circleCompleted: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  circleActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  circlePending: {
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  circleFailed: {
    backgroundColor: COLORS.error,
    borderColor: COLORS.error,
  },
  innerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.textSecondary,
  },
  line: {
    width: 2,
    flex: 1,
    zIndex: 1,
    marginTop: 2,
  },
  lineCompleted: {
    backgroundColor: COLORS.primary,
  },
  linePending: {
    backgroundColor: COLORS.border,
  },
  textContainer: {
    flex: 1,
    paddingTop: 2,
  },
  stepTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
    marginBottom: 2,
  },
  titleCompleted: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  titleActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  titlePending: {
    color: COLORS.textSecondary,
  },
  titleFailed: {
    color: COLORS.error,
    fontWeight: '700',
  },
  stepDescription: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
});

export default StatusTracker;

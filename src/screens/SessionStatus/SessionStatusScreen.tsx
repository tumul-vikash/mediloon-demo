import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import {
  AlertTriangle,
  CheckCircle,
  RefreshCcw,
  ArrowRight,
  HelpCircle,
} from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootState } from '../../store/types';
import {
  pollNextStatus,
  resetFlow,
} from '../../store/actions/prescriptionActions';

import { SessionStatusType } from '../../types';

import { COLORS, SPACING, SIZES, TYPOGRAPHY } from '../../theme/theme';

import StatusTracker from '../../components/StatusTracker';
import Button from '../../components/Button';
import HelpModal from '../../components/HelpModal';

import { RootStackParamList } from '../../navigation/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionStatus'>;

const SessionStatusScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useDispatch();
  const { sessionId, status, activeError } = useSelector(
    (state: RootState) => state.prescription,
  );
  const [helpVisible, setHelpVisible] = React.useState(false);

  const getStepIndex = (s: SessionStatusType): number => {
    switch (s) {
      case 'created':
        return 0;
      case 'waiting_authorization':
        return 1;
      case 'prescription_received':
        return 2;
      case 'ready_to_submit':
        return 3;
      default:
        return -1;
    }
  };

  const stepIdx = getStepIndex(status);

  useEffect(() => {
    let timer: any;
    if (sessionId && stepIdx >= 0 && stepIdx < 3) {
      timer = setTimeout(() => {
        dispatch(pollNextStatus(sessionId, stepIdx) as any);
      }, 1800);
    }
    return () => clearTimeout(timer);
  }, [status, sessionId, stepIdx, dispatch]);

  const handleRetry = () => {
    dispatch(resetFlow());
    navigation.popToTop();
  };

  const handleNext = () => {
    navigation.popToTop();
  };

  const isFailed = status === 'failed';
  const isReady = status === 'ready_to_submit';

  const helpText =
    'This screen displays the real-time progress of retrieving your prescription. The status tracker connects to the database and runs validation cycles: \n\n1. Session Created: Secure token assigned. \n2. Waiting for Auth: Doctor and patient IDs checked. \n3. Prescription Received: Record downloaded in raw format. \n4. Ready to Submit: Data verified and structured. \n\nIf a simulated network error occurs, the process will halt and display detailed diagnostics.';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Verification Progress</Text>
        <TouchableOpacity
          onPress={() => setHelpVisible(true)}
          style={styles.helpBtn}
          activeOpacity={0.7}
        >
          <HelpCircle size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Retrieving Records</Text>
          <Text style={styles.subtitle}>
            Session ID:{' '}
            <Text style={styles.sessionText}>
              {sessionId || 'Initializing...'}
            </Text>
          </Text>
        </View>

        <View style={styles.trackerCard}>
          <StatusTracker currentStatus={status} />
        </View>

        <View style={styles.alertContainer}>
          {isFailed && activeError && (
            <View style={styles.errorAlert}>
              <View style={styles.alertTitleRow}>
                <AlertTriangle
                  size={20}
                  color={COLORS.error}
                  style={{ marginRight: SPACING.sm }}
                />
                <Text style={styles.errorTitle}>{activeError.message}</Text>
              </View>
              <Text style={styles.errorDesc}>{activeError.description}</Text>
              <Text style={styles.errorCode}>
                Error Code: {activeError.code}
              </Text>
            </View>
          )}

          {isReady && (
            <View style={styles.successAlert}>
              <View style={styles.alertTitleRow}>
                <CheckCircle
                  size={20}
                  color={COLORS.success}
                  style={{ marginRight: SPACING.sm }}
                />
                <Text style={styles.successTitle}>Prescription Retrieved!</Text>
              </View>
              <Text style={styles.successDesc}>
                Your prescription data has been successfully verified. Return to
                the dashboard to review and select your pickup pharmacy.
              </Text>
            </View>
          )}

          {!isFailed && !isReady && (
            <View style={styles.loadingBox}>
              <ActivityIndicator
                size="small"
                color={COLORS.primary}
                style={{ marginRight: SPACING.sm }}
              />
              <Text style={styles.loadingText}>
                {status === 'created' && 'Establishing secure handshake...'}
                {status === 'waiting_authorization' &&
                  'Validating security tokens...'}
                {status === 'prescription_received' &&
                  'Decrypting medical records...'}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.actionsContainer}>
          {isReady && (
            <Button
              title="Return to Dashboard"
              onPress={handleNext}
              variant="primary"
              style={styles.actionBtn}
            />
          )}

          {isFailed && (
            <Button
              title="Restart Process"
              onPress={handleRetry}
              variant="danger"
              style={styles.actionBtn}
            />
          )}

          {!isReady && !isFailed && (
            <Button
              title="Cancel Retrieval"
              onPress={handleRetry}
              variant="outline"
              style={styles.actionBtn}
            />
          )}
        </View>
      </View>

      <HelpModal
        visible={helpVisible}
        onClose={() => setHelpVisible(false)}
        title="Verification Help"
        content={helpText}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  headerTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.text,
  },
  helpBtn: {
    padding: 4,
  },
  content: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'space-between',
  },
  header: {
    marginVertical: SPACING.md,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.text,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  sessionText: {
    fontFamily: 'monospace',
    fontWeight: '700',
    color: COLORS.primary,
  },
  trackerCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLG,
    padding: SPACING.md,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    flex: 1,
    justifyContent: 'center',
    marginVertical: SPACING.md,
  },
  alertContainer: {
    marginBottom: SPACING.md,
  },
  errorAlert: {
    backgroundColor: COLORS.errorLight,
    borderWidth: 1,
    borderColor: COLORS.error + '40',
    borderRadius: SIZES.radiusMD,
    padding: SPACING.md,
  },
  alertTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  errorTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.error,
    fontWeight: '700',
  },
  errorDesc: {
    ...TYPOGRAPHY.caption,
    color: COLORS.error,
    lineHeight: 18,
    opacity: 0.85,
  },
  errorCode: {
    fontSize: 10,
    fontFamily: 'monospace',
    color: COLORS.error,
    fontWeight: '700',
    marginTop: SPACING.sm,
    opacity: 0.7,
  },
  successAlert: {
    backgroundColor: COLORS.successLight,
    borderWidth: 1,
    borderColor: COLORS.success + '40',
    borderRadius: SIZES.radiusMD,
    padding: SPACING.md,
  },
  successTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.success,
    fontWeight: '700',
  },
  successDesc: {
    ...TYPOGRAPHY.caption,
    color: COLORS.success,
    lineHeight: 18,
    opacity: 0.85,
  },
  loadingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.md,
  },
  loadingText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  actionsContainer: {
    marginBottom: SPACING.md,
  },
  actionBtn: {
    width: '100%',
  },
});

export default SessionStatusScreen;

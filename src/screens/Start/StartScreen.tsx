import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {
  ShieldCheck,
  FileText,
  Bell,
  Activity,
  CheckCircle2,
  HelpCircle,
  CornerDownRight,
  RefreshCcw,
} from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootState } from '../../store/types';
import {
  startSession,
  resetFlow,
} from '../../store/actions/prescriptionActions';

import { COLORS, SPACING, SIZES, TYPOGRAPHY } from '../../theme/theme';

import Button from '../../components/Button';
import HelpModal from '../../components/HelpModal';

import { RootStackParamList } from '../../navigation/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Start'>;

const StartScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useDispatch();
  const { loading, sessionId, status, prescriptionData, order, ordersList } =
    useSelector((state: RootState) => state.prescription);

  const [helpVisible, setHelpVisible] = useState(false);

  React.useEffect(() => {
    if (sessionId && status === 'created') {
      navigation.navigate('SessionStatus', { sessionId });
    }
  }, [sessionId, status, navigation]);

  const handleStartFlow = () => {
    dispatch(startSession() as any);
  };

  const handleReview = () => {
    navigation.navigate('PrescriptionReview');
  };

  const handleViewOrder = () => {
    navigation.navigate('OrderConfirmation');
  };

  const handleReset = () => {
    dispatch(resetFlow());
  };

  const helpText =
    "Welcome to Mediloon Secure Prescriptions. This dashboard monitors your prescription orders. When a new doctor prescription is issued, it will appear under 'Action Required'. Click 'Retrieve' to start a secure verification session which pulls your records. Once retrieved, you can select your preferred pharmacy location and place your order. For privacy and compliance, sensitive prescription token IDs are masked.";

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={COLORS.background} barStyle="dark-content" />

      <View style={styles.headerBar}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
          <View>
            <Text style={styles.welcomeText}>Hello, John</Text>
            <Text style={styles.dateText}>Ready to pick up prescriptions</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={() => setHelpVisible(true)}
            style={[styles.iconBtn, { marginRight: SPACING.sm }]}
            activeOpacity={0.7}
          >
            <HelpCircle size={22} color={COLORS.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
            <View style={styles.notificationDot} />
            <Bell size={22} color={COLORS.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {status === 'submitted' && order ? (
          <View
            style={[
              styles.actionCard,
              { borderColor: COLORS.successLight, borderWidth: 1.5 },
            ]}
          >
            <View
              style={[
                styles.actionHeader,
                { backgroundColor: COLORS.successLight },
              ]}
            >
              <Text style={[styles.actionBadgeText, { color: COLORS.success }]}>
                ORDER PLACED
              </Text>
            </View>

            <Text style={styles.actionTitle}>Prescription Dispatched</Text>
            <Text style={styles.actionDesc}>
              Your order request is submitted. The pharmacy team is currently
              reviewing your details.
            </Text>

            <View style={styles.medPreview}>
              <CheckCircle2
                size={18}
                color={COLORS.success}
                style={{ marginRight: SPACING.sm }}
              />
              <Text style={styles.medPreviewText}>{order.medicationName}</Text>
            </View>

            <Button
              title="View Order Status"
              onPress={handleViewOrder}
              variant="primary"
              style={styles.retrieveBtn}
            />

            <TouchableOpacity
              onPress={handleReset}
              style={styles.resetRow}
              activeOpacity={0.7}
            >
              <RefreshCcw
                size={12}
                color={COLORS.primary}
                style={{ marginRight: 6 }}
              />
              <Text style={styles.resetText}>Simulate New Prescription</Text>
            </TouchableOpacity>
          </View>
        ) : status === 'ready_to_submit' && prescriptionData ? (
          <View
            style={[
              styles.actionCard,
              { borderColor: COLORS.primaryLight, borderWidth: 1.5 },
            ]}
          >
            <View
              style={[
                styles.actionHeader,
                { backgroundColor: COLORS.primaryLight },
              ]}
            >
              <View style={styles.pulseContainer}>
                <View
                  style={[styles.pulseDot, { backgroundColor: COLORS.primary }]}
                />
              </View>
              <Text style={[styles.actionBadgeText, { color: COLORS.primary }]}>
                READY TO ORDER
              </Text>
            </View>

            <Text style={styles.actionTitle}>Prescription Retrieved</Text>
            <Text style={styles.actionDesc}>
              Verification check successfully completed. Choose your pharmacy
              location to place your order.
            </Text>

            <View style={styles.medPreview}>
              <FileText
                size={18}
                color={COLORS.primary}
                style={{ marginRight: SPACING.sm }}
              />
              <Text style={styles.medPreviewText}>
                {prescriptionData.medicationName}
              </Text>
            </View>

            <Button
              title="Review & Select Pharmacy"
              onPress={handleReview}
              variant="secondary"
              style={styles.retrieveBtn}
            />
          </View>
        ) : status === 'idle' && ordersList && ordersList.length > 0 ? (
          <View
            style={[
              styles.actionCard,
              { borderColor: COLORS.border, borderWidth: 1.5 },
            ]}
          >
            <View
              style={[
                styles.actionHeader,
                { backgroundColor: COLORS.successLight },
              ]}
            >
              <Text style={[styles.actionBadgeText, { color: COLORS.success }]}>
                ALL SET
              </Text>
            </View>

            <Text style={styles.actionTitle}>No Action Required</Text>
            <Text style={styles.actionDesc}>
              All outstanding prescriptions have been processed. You will be
              notified by the pharmacy once your medication is ready for
              collection.
            </Text>

            <View style={styles.medPreview}>
              <CheckCircle2
                size={18}
                color={COLORS.success}
                style={{ marginRight: SPACING.sm }}
              />
              <Text style={styles.medPreviewText}>
                Last Order: {ordersList[0].medicationName}
              </Text>
            </View>

            <Button
              title="Retrieve New Prescription"
              onPress={handleStartFlow}
              loading={loading}
              variant="outline"
              style={styles.retrieveBtn}
            />
          </View>
        ) : (
          <View style={styles.actionCard}>
            <View style={styles.actionHeader}>
              <View style={styles.pulseContainer}>
                <View style={styles.pulseDot} />
              </View>
              <Text style={styles.actionBadgeText}>Action Required</Text>
            </View>

            <Text style={styles.actionTitle}>New Prescription Ready</Text>
            <Text style={styles.actionDesc}>
              Dr. Robert Smith (Cardiology) issued a digital prescription for
              you. Retrieve it securely to dispatch it to the pharmacy.
            </Text>

            <View style={styles.medPreview}>
              <FileText
                size={18}
                color={COLORS.primary}
                style={{ marginRight: SPACING.sm }}
              />
              <Text style={styles.medPreviewText}>
                Amoxicillin 500mg • 30 Capsules
              </Text>
            </View>

            <Button
              title="Retrieve Prescription"
              onPress={handleStartFlow}
              loading={loading}
              style={styles.retrieveBtn}
            />
          </View>
        )}

        <View style={styles.trustBanner}>
          <ShieldCheck
            size={18}
            color={COLORS.primary}
            style={styles.bannerIcon}
          />
          <Text style={styles.trustText}>
            Secured via HIPAA e-prescription protocol. Your details are
            encrypted end-to-end.
          </Text>
        </View>

        {ordersList && ordersList.length > 0 && (
          <View style={{ marginBottom: SPACING.md }}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Order History</Text>
              <Text style={styles.orderCount}>{ordersList.length} total</Text>
            </View>
            {ordersList.map(item => (
              <View key={item.orderId} style={styles.historyCard}>
                <View
                  style={[
                    styles.historyIconBox,
                    { backgroundColor: COLORS.warningLight },
                  ]}
                >
                  <Activity size={20} color={COLORS.warning} />
                </View>
                <View style={styles.historyInfo}>
                  <Text style={styles.historyMedName}>
                    {item.medicationName}
                  </Text>
                  <Text style={styles.historyDetails}>{item.pharmacyName}</Text>
                  <Text style={styles.orderTimeText}>
                    Order ID: {item.orderId} •{' '}
                    {new Date(item.submittedAt).toLocaleDateString()}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: COLORS.warningLight },
                  ]}
                >
                  <Text
                    style={[styles.statusBadgeText, { color: COLORS.warning }]}
                  >
                    Reviewing
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Medications</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.seeAllText}>History</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.historyCard}>
          <View style={styles.historyIconBox}>
            <Activity size={20} color={COLORS.primary} />
          </View>
          <View style={styles.historyInfo}>
            <Text style={styles.historyMedName}>Lipitor 10mg</Text>
            <Text style={styles.historyDetails}>
              Taken daily • 20 Refills remaining
            </Text>
          </View>
          <View style={[styles.statusBadge, styles.badgeActive]}>
            <Text style={[styles.statusBadgeText, styles.textActive]}>
              Active
            </Text>
          </View>
        </View>

        <View style={styles.historyCard}>
          <View
            style={[styles.historyIconBox, { backgroundColor: COLORS.border }]}
          >
            <CheckCircle2 size={20} color={COLORS.textSecondary} />
          </View>
          <View style={styles.historyInfo}>
            <Text style={styles.historyMedName}>Claritin 10mg</Text>
            <Text style={styles.historyDetails}>
              Dispensed 1 month ago • Completed
            </Text>
          </View>
          <View style={[styles.statusBadge, styles.badgeCompleted]}>
            <Text style={[styles.statusBadgeText, styles.textCompleted]}>
              Refill
            </Text>
          </View>
        </View>
      </ScrollView>

      <HelpModal
        visible={helpVisible}
        onClose={() => setHelpVisible(false)}
        title="Dashboard Guidelines"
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
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  avatarText: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 14,
  },
  welcomeText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
    fontWeight: '700',
  },
  dateText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.error,
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 2,
  },
  scrollContainer: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  actionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLG,
    padding: SPACING.md,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: SPACING.md,
    marginTop: SPACING.xs,
  },
  actionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.errorLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: SIZES.radiusXS,
    alignSelf: 'flex-start',
    marginBottom: SPACING.sm,
  },
  pulseContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.error,
  },
  actionBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  actionTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  actionDesc: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: SPACING.md,
  },
  medPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radiusMD,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  medPreviewText: {
    ...TYPOGRAPHY.caption,
    fontWeight: '600',
    color: COLORS.text,
  },
  retrieveBtn: {
    width: '100%',
  },
  resetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: SPACING.md,
    paddingVertical: 4,
  },
  resetText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: '700',
  },
  trustBanner: {
    flexDirection: 'row',
    backgroundColor: COLORS.primaryLight + '20',
    borderRadius: SIZES.radiusMD,
    padding: SPACING.sm,
    marginBottom: SPACING.lg,
    alignItems: 'center',
  },
  bannerIcon: {
    marginRight: SPACING.sm,
  },
  trustText: {
    fontSize: 12,
    color: COLORS.secondary,
    flex: 1,
    lineHeight: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.text,
  },
  seeAllText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: '700',
  },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusMD,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  historyIconBox: {
    width: 40,
    height: 40,
    borderRadius: SIZES.radiusSM,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  historyInfo: {
    flex: 1,
  },
  historyMedName: {
    ...TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.text,
  },
  historyDetails: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeActive: {
    backgroundColor: COLORS.successLight,
  },
  badgeCompleted: {
    backgroundColor: COLORS.primaryLight,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  textActive: {
    color: COLORS.success,
  },
  textCompleted: {
    color: COLORS.primary,
  },
  orderCount: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  orderTimeText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
    fontFamily: 'monospace',
  },
});

export default StartScreen;

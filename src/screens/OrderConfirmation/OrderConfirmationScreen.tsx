import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  CheckCircle2,
  ShoppingBag,
  Clock,
  HelpCircle,
  Pill,
} from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootState } from '../../store/types';
import { resetFlow } from '../../store/actions/prescriptionActions';

import { COLORS, SPACING, SIZES, TYPOGRAPHY } from '../../theme/theme';

import Button from '../../components/Button';
import HelpModal from '../../components/HelpModal';

import { RootStackParamList } from '../../navigation/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderConfirmation'>;

const OrderConfirmationScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useDispatch();
  const { order } = useSelector((state: RootState) => state.prescription);
  const [helpVisible, setHelpVisible] = useState(false);

  const handleDone = () => {
    dispatch(resetFlow());
    navigation.popToTop();
  };

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>No order confirmation found.</Text>
          <Button title="Go to Start" onPress={handleDone} />
        </View>
      </SafeAreaView>
    );
  }

  const helpText =
    'Congratulations! Your prescription order has been successfully placed. \n\n- The designated pharmacy has received your encrypted order details. \n- An order reference ID is shown above for pickup purposes. \n- The pharmacy team will review the prescription in the state registry and prepare the packaging. \n\nOnce ready, you will receive an SMS text or notification. Please bring a valid photo ID and mention the Order ID at the counter.';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Order Status</Text>
        <TouchableOpacity
          onPress={() => setHelpVisible(true)}
          style={styles.helpBtn}
          activeOpacity={0.7}
        >
          <HelpCircle size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.successHeader}>
          <View style={styles.iconContainer}>
            <CheckCircle2 size={56} color={COLORS.success} strokeWidth={2.5} />
          </View>
          <Text style={styles.title}>Order Submitted</Text>
          <Text style={styles.orderIdText}>Order ID: {order.orderId}</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <ShoppingBag
              size={20}
              color={COLORS.primary}
              style={{ marginRight: SPACING.sm }}
            />
            <Text style={styles.cardTitle}>Order Summary</Text>
          </View>
          <View style={styles.medHighlightBox}>
            <View style={styles.medHighlightHeader}>
              <Pill size={18} color={COLORS.primary} />
              <Text style={styles.medHighlightTitle}>Ordered Medication</Text>
            </View>
            <Text style={styles.medHighlightName}>{order.medicationName}</Text>
            <Text style={styles.medHighlightDirections}>
              Directions: Take 1 capsule by mouth three times daily for 10 days.
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Pharmacy</Text>
            <Text style={styles.detailValue}>{order.pharmacyName}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Order Status</Text>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Pending Pharmacy Review</Text>
            </View>
          </View>
        </View>
        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <Clock
              size={20}
              color={COLORS.secondary}
              style={{ marginRight: SPACING.sm }}
            />
            <Text style={styles.infoCardTitle}>Next Steps for Customer</Text>
          </View>
          <Text style={styles.pharmacyMessage}>
            Your prescription request has been sent to the pharmacy. The
            pharmacy team will review it and contact you if anything else is
            needed.
          </Text>

          <View style={styles.stepBullet}>
            <Text style={styles.bulletNumber}>1</Text>
            <Text style={styles.bulletDescription}>
              The pharmacy cross-references your submission details with the
              state registry.
            </Text>
          </View>

          <View style={styles.stepBullet}>
            <Text style={styles.bulletNumber}>2</Text>
            <Text style={styles.bulletDescription}>
              You will receive an SMS text message / push notification once your
              medication is packaged and ready for collection.
            </Text>
          </View>

          <View style={styles.stepBullet}>
            <Text style={styles.bulletNumber}>3</Text>
            <Text style={styles.bulletDescription}>
              Please present a valid photo ID and mention Order ID{' '}
              <Text style={{ fontWeight: '700' }}>{order.orderId}</Text> at
              pickup.
            </Text>
          </View>
        </View>
        <View style={styles.supportBanner}>
          <HelpCircle
            size={16}
            color={COLORS.textSecondary}
            style={{ marginRight: SPACING.sm }}
          />
          <Text style={styles.supportText}>
            Need assistance? Contact support inside the app settings or call
            Mediloon Care at 1-800-MED-LOON.
          </Text>
        </View>
        <View style={styles.actions}>
          <Button
            title="Done"
            onPress={handleDone}
            variant="primary"
            style={styles.btnDone}
          />
        </View>
      </ScrollView>

      <HelpModal
        visible={helpVisible}
        onClose={() => setHelpVisible(false)}
        title="Confirmation Instructions"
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
  scrollContainer: {
    padding: SPACING.md,
  },
  successHeader: {
    alignItems: 'center',
    marginVertical: SPACING.lg,
  },
  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.successLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.text,
  },
  orderIdText: {
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    fontFamily: 'monospace',
    fontWeight: '700',
    marginTop: 4,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLG,
    padding: SPACING.md,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: SPACING.md,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  cardTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.text,
  },
  detailRow: {
    marginVertical: SPACING.sm,
  },
  detailLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    fontWeight: '600',
    marginBottom: 4,
  },
  detailValue: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
    fontWeight: '600',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warningLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: SIZES.radiusXS,
    alignSelf: 'flex-start',
    marginTop: 2,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.warning,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.warning,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.xs,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLG,
    padding: SPACING.md,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: SPACING.md,
  },
  infoCardTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.text,
  },
  pharmacyMessage: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: SPACING.md,
    fontStyle: 'italic',
  },
  stepBullet: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  bulletNumber: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.border,
    textAlign: 'center',
    lineHeight: 20,
    color: COLORS.textSecondary,
    fontWeight: '700',
    fontSize: 11,
    marginRight: SPACING.sm,
    marginTop: 2,
  },
  bulletDescription: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    flex: 1,
    lineHeight: 18,
  },
  supportBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  supportText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    flex: 1,
    lineHeight: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  errorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  actions: {
    marginTop: SPACING.sm,
  },
  btnDone: {
    width: '100%',
  },
  medHighlightBox: {
    backgroundColor: COLORS.primaryLight + '15',
    borderColor: COLORS.primaryLight,
    borderWidth: 1.5,
    borderRadius: SIZES.radiusMD,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  medHighlightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  medHighlightTitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
    fontWeight: '700',
    marginLeft: 6,
    textTransform: 'uppercase',
  },
  medHighlightName: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
    fontWeight: '700',
    marginBottom: 4,
  },
  medHighlightDirections: {
    ...TYPOGRAPHY.caption,
    color: COLORS.text,
    fontStyle: 'italic',
    lineHeight: 18,
  },
});

export default OrderConfirmationScreen;

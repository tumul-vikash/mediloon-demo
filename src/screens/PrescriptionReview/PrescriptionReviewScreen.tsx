import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  FileText,
  ShieldAlert,
  Award,
  HelpCircle,
  ArrowLeft,
  Pill,
} from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootState } from '../../store/types';
import {
  submitOrder,
  resetFlow,
} from '../../store/actions/prescriptionActions';

import { maskPrescriptionRef } from '../../utils/mask';

import { COLORS, SPACING, SIZES, TYPOGRAPHY } from '../../theme/theme';

import Button from '../../components/Button';
import HelpModal from '../../components/HelpModal';

import { RootStackParamList } from '../../navigation/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'PrescriptionReview'>;

const PrescriptionReviewScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useDispatch();
  const { prescriptionData, loading, status, activeError, selectedPharmacy } =
    useSelector((state: RootState) => state.prescription);

  const [helpVisible, setHelpVisible] = useState(false);

  useEffect(() => {
    if (status === 'submitted') {
      navigation.navigate('OrderConfirmation');
    }
  }, [status, navigation]);

  const handleSubmitOrder = () => {
    dispatch(submitOrder() as any);
  };

  const handleCancel = () => {
    dispatch(resetFlow());
    navigation.replace('Start');
  };

  if (!prescriptionData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <ShieldAlert size={48} color={COLORS.error} />
          <Text style={styles.errorTitle}>Session Error</Text>
          <Text style={styles.errorText}>
            No prescription details found. Please restart the session.
          </Text>
          <Button
            title="Go Back"
            onPress={handleCancel}
            style={{ width: '100%', marginTop: SPACING.md }}
          />
        </View>
      </SafeAreaView>
    );
  }

  const helpText =
    "This screen displays the decrypted contents of your prescription. To comply with HIPAA and protect your health data: \n\n- The prescription reference ID is masked (e.g. RX-****-5678) to prevent exposure. \n- You can choose which pharmacy fills this order by clicking 'Change' next to the dispensing pharmacy name. \n\nClick 'Submit Order Request' to finalize. Once submitted, the pharmacy will receive your digital token and prepare the package.";

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerBar}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            activeOpacity={0.7}
          >
            <ArrowLeft size={22} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Review Details</Text>
        </View>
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
        <Text style={styles.subtitle}>
          Verify the medication and selected pickup pharmacy below before
          submitting your order.
        </Text>

        <View style={styles.medCard}>
          <View style={styles.cardHeader}>
            <FileText
              size={22}
              color={COLORS.primary}
              style={{ marginRight: SPACING.sm }}
            />
            <Text style={styles.cardHeaderTitle}>Prescription Details</Text>
          </View>

          <View style={styles.medHighlightBox}>
            <View style={styles.medHighlightHeader}>
              <Pill size={20} color={COLORS.primary} />
              <Text style={styles.medHighlightTitle}>
                Prescribed Medication
              </Text>
            </View>
            <Text style={styles.medHighlightName}>
              {prescriptionData.medicationName}
            </Text>
            <Text style={styles.medHighlightDirections}>
              Directions: Take 1 capsule by mouth three times daily for 10 days.
            </Text>
            <View
              style={[
                styles.divider,
                {
                  marginVertical: SPACING.sm,
                  backgroundColor: COLORS.primaryLight + '80',
                },
              ]}
            />
            <Text style={styles.medHighlightMeta}>
              Refills remaining: 0 • Prescriber: Dr. Robert Smith (Cardiology)
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Patient Reference</Text>
            <Text style={styles.detailValue}>
              {prescriptionData.patientReference}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <View style={styles.pharmacyFlex}>
              <View style={{ flex: 1 }}>
                <Text style={styles.detailLabel}>Dispensing Pharmacy</Text>
                <Text style={styles.detailValue}>
                  {selectedPharmacy
                    ? selectedPharmacy.name
                    : prescriptionData.pharmacyName}
                </Text>
                {selectedPharmacy && (
                  <Text style={styles.pharmacySubAddress}>
                    {selectedPharmacy.address}
                  </Text>
                )}
              </View>
              <TouchableOpacity
                onPress={() => navigation.navigate('PharmacySelection')}
                style={styles.changePharmacyBtn}
                activeOpacity={0.7}
                disabled={loading}
              >
                <Text style={styles.changePharmacyText}>Change</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Prescription Token</Text>
            <Text style={styles.detailValueMasked}>
              {maskPrescriptionRef(prescriptionData.prescriptionReference)}
            </Text>
          </View>
        </View>

        <View style={styles.infoBadge}>
          <Award
            size={18}
            color={COLORS.secondary}
            style={{ marginRight: SPACING.sm, marginTop: 2 }}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.badgeTitle}>Verified Secure Session</Text>
            <Text style={styles.badgeText}>
              This prescription was retrieved over an encrypted SSL channel and
              validated by the Mediloon digital signature network.
            </Text>
          </View>
        </View>

        <View style={styles.warningBox}>
          <ShieldAlert
            size={18}
            color={COLORS.warning}
            style={{ marginRight: SPACING.sm }}
          />
          <Text style={styles.warningText}>
            Demo Mode Notice: This is simulated POC data. No real-world order or
            medical processing will occur.
          </Text>
        </View>

        {activeError && (
          <View style={styles.errorAlert}>
            <Text style={styles.errorAlertTitle}>{activeError.message}</Text>
            <Text style={styles.errorAlertDesc}>{activeError.description}</Text>
          </View>
        )}

        <View style={styles.actions}>
          <Button
            title="Submit Order Request"
            onPress={handleSubmitOrder}
            loading={loading}
            style={styles.primaryBtn}
          />
          <Button
            title="Cancel & Exit"
            onPress={handleCancel}
            variant="outline"
            style={styles.secondaryBtn}
            disabled={loading}
          />
        </View>
      </ScrollView>

      <HelpModal
        visible={helpVisible}
        onClose={() => setHelpVisible(false)}
        title="Review Instructions"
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    marginRight: SPACING.sm,
    padding: 4,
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
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: SPACING.sm,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  medCard: {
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
  cardHeaderTitle: {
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
    fontWeight: '500',
  },
  detailValueMasked: {
    ...TYPOGRAPHY.body,
    fontFamily: 'monospace',
    color: COLORS.primary,
    fontWeight: '700',
  },
  pharmacyFlex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pharmacySubAddress: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  changePharmacyBtn: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: SIZES.radiusXS,
  },
  changePharmacyText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.xs,
  },
  infoBadge: {
    flexDirection: 'row',
    backgroundColor: COLORS.primaryLight + '20',
    borderWidth: 1,
    borderColor: COLORS.primaryLight + '50',
    borderRadius: SIZES.radiusMD,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    alignItems: 'flex-start',
  },
  badgeTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.secondary,
    fontWeight: '700',
    marginBottom: 2,
  },
  badgeText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warningLight,
    borderWidth: 1,
    borderColor: COLORS.warning + '30',
    borderRadius: SIZES.radiusMD,
    padding: SPACING.md,
    marginBottom: SPACING.xl,
  },
  warningText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.warning,
    flex: 1,
    lineHeight: 16,
  },
  errorAlert: {
    backgroundColor: COLORS.errorLight,
    padding: SPACING.md,
    borderRadius: SIZES.radiusMD,
    borderColor: COLORS.error + '40',
    borderWidth: 1,
    marginBottom: SPACING.md,
  },
  errorAlertTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.error,
    fontWeight: '700',
    marginBottom: 4,
  },
  errorAlertDesc: {
    ...TYPOGRAPHY.caption,
    color: COLORS.error,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  errorTitle: {
    ...TYPOGRAPHY.h1,
    color: COLORS.error,
    marginVertical: SPACING.sm,
  },
  errorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  actions: {
    marginTop: SPACING.md,
  },
  primaryBtn: {
    marginBottom: SPACING.sm,
  },
  secondaryBtn: {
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
    ...TYPOGRAPHY.h2,
    color: COLORS.text,
    fontWeight: '700',
    marginBottom: 6,
  },
  medHighlightDirections: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  medHighlightMeta: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
});

export default PrescriptionReviewScreen;

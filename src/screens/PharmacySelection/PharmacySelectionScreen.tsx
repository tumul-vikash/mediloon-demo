import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { MapPin, Check, HelpCircle, ArrowLeft } from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootState } from '../../store/types';
import { selectPharmacy } from '../../store/actions/prescriptionActions';

import { Pharmacy } from '../../types';

import { COLORS, SPACING, SIZES, TYPOGRAPHY } from '../../theme/theme';

import Button from '../../components/Button';
import HelpModal from '../../components/HelpModal';

import { RootStackParamList } from '../../navigation/navigation';

const PHARMACIES: Pharmacy[] = [
  {
    id: 'pharmacy_mediloon_demo',
    name: 'Mediloon Central Pharmacy',
    address: '123 Health Ave, Mediloon Central',
    distance: '0.2 miles',
    isPreferred: true,
  },
  {
    id: 'pharmacy_mediloon_heights',
    name: 'Mediloon Heights Pharmacy',
    address: '456 Summit Rd, Mediloon Heights',
    distance: '1.8 miles',
    isPreferred: false,
  },
  {
    id: 'pharmacy_mediloon_downtown',
    name: 'Mediloon Downtown Pharmacy',
    address: '789 Main St, Mediloon Downtown',
    distance: '3.5 miles',
    isPreferred: false,
  },
  {
    id: 'pharmacy_mediloon_north',
    name: 'Mediloon North Medical Plaza',
    address: '101 Clinic Dr, Mediloon North',
    distance: '4.8 miles',
    isPreferred: false,
  },
];

const PharmacySelectionScreen = ({ navigation }: any) => {
  const dispatch = useDispatch();
  const selectedPharmacyFromStore = useSelector(
    (state: RootState) => state.prescription.selectedPharmacy,
  );

  const [selected, setSelected] = useState<Pharmacy>(
    selectedPharmacyFromStore || PHARMACIES[0],
  );
  const [helpVisible, setHelpVisible] = useState(false);

  const handleConfirm = () => {
    dispatch(selectPharmacy(selected));
    navigation.goBack();
  };

  const helpText =
    "Select your preferred pharmacy to fulfill this prescription. The pharmacy specified by your prescribing physician is marked with a 'Preferred' tag and pre-selected by default. You can choose any alternative location nearby. Once selected, your encrypted order package will be routed directly to that store for fulfillment.";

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
          <Text style={styles.headerTitle}>Select Pharmacy</Text>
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
          Choose the dispensary location where you would like to pick up your
          prescription.
        </Text>

        <View style={styles.listContainer}>
          {PHARMACIES.map(pharmacy => {
            const isSelected = selected.id === pharmacy.id;

            return (
              <TouchableOpacity
                key={pharmacy.id}
                style={[styles.pharmacyCard, isSelected && styles.cardSelected]}
                onPress={() => setSelected(pharmacy)}
                activeOpacity={0.9}
              >
                <View style={styles.cardMain}>
                  <View
                    style={[
                      styles.iconBox,
                      isSelected && styles.iconBoxSelected,
                    ]}
                  >
                    <MapPin
                      size={20}
                      color={isSelected ? COLORS.primary : COLORS.textSecondary}
                    />
                  </View>
                  <View style={styles.infoBox}>
                    <View style={styles.titleRow}>
                      <Text style={styles.pharmacyName}>{pharmacy.name}</Text>
                      {pharmacy.isPreferred && (
                        <View style={styles.preferredBadge}>
                          <Text style={styles.preferredText}>Preferred</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.pharmacyAddress}>
                      {pharmacy.address}
                    </Text>
                    <Text style={styles.pharmacyDistance}>
                      {pharmacy.distance} away
                    </Text>
                  </View>
                </View>

                {isSelected && (
                  <View style={styles.checkCircle}>
                    <Check size={12} color={COLORS.white} strokeWidth={3} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <Button
          title="Confirm Pharmacy Selection"
          onPress={handleConfirm}
          style={styles.confirmBtn}
        />
      </ScrollView>

      <HelpModal
        visible={helpVisible}
        onClose={() => setHelpVisible(false)}
        title="Pharmacy Routing Help"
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
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  listContainer: {
    marginBottom: SPACING.xl,
  },
  pharmacyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusMD,
    padding: SPACING.md,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  cardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight + '10',
  },
  cardMain: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: SIZES.radiusSM,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  iconBoxSelected: {
    backgroundColor: COLORS.primaryLight,
  },
  infoBox: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 4,
  },
  pharmacyName: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
    marginRight: SPACING.sm,
  },
  preferredBadge: {
    backgroundColor: COLORS.successLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  preferredText: {
    color: COLORS.success,
    fontSize: 10,
    fontWeight: '700',
  },
  pharmacyAddress: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  pharmacyDistance: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: SPACING.sm,
  },
  confirmBtn: {
    width: '100%',
  },
});

export default PharmacySelectionScreen;

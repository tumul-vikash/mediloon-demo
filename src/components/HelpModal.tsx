import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { HelpCircle, X } from 'lucide-react-native';

import { COLORS, SPACING, SIZES, TYPOGRAPHY } from '../theme/theme';

interface HelpModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  content: string;
}

const HelpModal: React.FC<HelpModalProps> = ({
  visible,
  onClose,
  title,
  content,
}) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <HelpCircle
                size={20}
                color={COLORS.primary}
                style={{ marginRight: SPACING.sm }}
              />
              <Text style={styles.title}>{title}</Text>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              activeOpacity={0.7}
            >
              <X size={20} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.contentScroll}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.content}>{content}</Text>
          </ScrollView>

          <TouchableOpacity
            onPress={onClose}
            style={styles.btnOk}
            activeOpacity={0.8}
          >
            <Text style={styles.btnOkText}>Got It</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.md,
  },
  modalCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLG,
    width: '100%',
    maxWidth: 340,
    maxHeight: '70%',
    padding: SPACING.md,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  title: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 4,
  },
  contentScroll: {
    marginBottom: SPACING.md,
  },
  content: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  btnOk: {
    height: 48,
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radiusMD,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnOkText: {
    color: COLORS.white,
    ...TYPOGRAPHY.button,
  },
});

export default HelpModal;

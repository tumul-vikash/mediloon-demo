export const maskPrescriptionRef = (ref: string | null | undefined): string => {
  if (!ref) return '';

  const parts = ref.split('-');
  if (parts.length >= 3) {
    return `${parts[0]}-****-${parts[parts.length - 1]}`;
  }

  if (ref.length > 6) {
    return `${ref.substring(0, 3)}****${ref.substring(ref.length - 4)}`;
  }

  return 'RX-****';
};

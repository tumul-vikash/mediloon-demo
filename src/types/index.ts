export type SessionStatusType =
  | 'idle'
  | 'created'
  | 'waiting_authorization'
  | 'prescription_received'
  | 'ready_to_submit'
  | 'submitted'
  | 'failed';

export interface PrescriptionSession {
  sessionId: string;
  status: SessionStatusType;
  prescriptionReference: string;
  patientReference: string;
  medicationName: string;
  pharmacyId: string;
  pharmacyName?: string;
  errorMessage?: string;
}

export interface PrescriptionData {
  sessionId: string;
  prescriptionReference: string;
  patientReference: string;
  medicationName: string;
  pharmacyId: string;
  pharmacyName: string;
}

export interface OrderDetails {
  orderId: string;
  prescriptionReference: string;
  medicationName: string;
  pharmacyName: string;
  status: 'pending_review' | 'confirmed' | 'ready_for_pickup';
  submittedAt: string;
}

export interface ErrorStateConfig {
  code: string;
  message: string;
  description: string;
}

export interface AuthState {
  user: { name: string; email: string } | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  distance?: string;
  isPreferred?: boolean;
}

export interface PrescriptionState {
  sessionId: string | null;
  status: SessionStatusType;
  prescriptionData: PrescriptionData | null;
  selectedPharmacy: Pharmacy | null;
  activeError: {
    code: string;
    message: string;
    description: string;
  } | null;
  errorMode: string | null;
  loading: boolean;
  order: OrderDetails | null;
  ordersList: OrderDetails[];
}

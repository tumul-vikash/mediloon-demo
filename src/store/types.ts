import { AuthState, PrescriptionState } from '../types';

export interface RootState {
  auth: AuthState;
  prescription: PrescriptionState;
}

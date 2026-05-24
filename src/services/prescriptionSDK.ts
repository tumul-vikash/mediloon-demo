import successData from '../data/prescription_success.json';
import errorConfigs from '../data/prescription_errors.json';

import { PrescriptionData, OrderDetails, SessionStatusType } from '../types';

const delay = (ms: number) =>
  new Promise<void>(resolve => setTimeout(() => resolve(), ms));

const SIMULATE_ERROR_MODE: string | null = null;

class MockPrescriptionSDK {
  async startPrescriptionSession(): Promise<string> {
    console.log(
      `[SDK] starting session. ErrorMode simulation: ${
        SIMULATE_ERROR_MODE || 'NONE'
      }`,
    );
    await delay(1200);

    if (SIMULATE_ERROR_MODE === 'service_unavailable') {
      const err = errorConfigs.service_unavailable;
      throw new Error(JSON.stringify(err));
    }

    const mockSessionId = `sess_mediloon_${Math.floor(
      1000 + Math.random() * 9000,
    )}`;
    return mockSessionId;
  }

  async checkSessionStatus(
    sessionId: string,
    currentStepIndex: number,
  ): Promise<{
    status: SessionStatusType;
    errorMessage?: string;
    errorCode?: string;
    errorDescription?: string;
  }> {
    console.log(
      `[SDK] Checking status for ${sessionId}. Step Index: ${currentStepIndex}`,
    );
    await delay(1500);

    const steps: SessionStatusType[] = [
      'created',
      'waiting_authorization',
      'prescription_received',
      'ready_to_submit',
    ];

    if (SIMULATE_ERROR_MODE) {
      if (SIMULATE_ERROR_MODE === 'session_expired' && currentStepIndex === 1) {
        const err = errorConfigs.session_expired;
        return {
          status: 'failed',
          errorCode: err.code,
          errorMessage: err.message,
          errorDescription: err.description,
        };
      }

      if (SIMULATE_ERROR_MODE === 'network_failed' && currentStepIndex === 2) {
        const err = errorConfigs.network_failed;
        return {
          status: 'failed',
          errorCode: err.code,
          errorMessage: err.message,
          errorDescription: err.description,
        };
      }
    }

    const nextIndex = currentStepIndex + 1;
    if (nextIndex >= steps.length) {
      return { status: 'ready_to_submit' };
    }

    return { status: steps[nextIndex] };
  }

  async completeMockPrescriptionSession(
    sessionId: string,
  ): Promise<PrescriptionData> {
    console.log(`[SDK] Fetching details for completed session: ${sessionId}`);
    await delay(1000);

    return {
      sessionId: sessionId,
      prescriptionReference: successData.prescriptionReference,
      patientReference: successData.patientReference,
      medicationName: successData.medicationName,
      pharmacyId: successData.pharmacyId,
      pharmacyName: successData.pharmacyName,
    };
  }

  async submitOrder(
    prescriptionReference: string,
    medicationName: string,
    pharmacyName: string,
  ): Promise<OrderDetails> {
    console.log(`[SDK] Submitting order request for ${prescriptionReference}`);
    await delay(1800);

    const mockOrderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    return {
      orderId: mockOrderId,
      prescriptionReference: prescriptionReference,
      medicationName: medicationName,
      pharmacyName: pharmacyName,
      status: 'pending_review',
      submittedAt: new Date().toISOString(),
    };
  }
}

export const prescriptionSDK = new MockPrescriptionSDK();

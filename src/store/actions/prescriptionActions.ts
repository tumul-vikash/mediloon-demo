import { prescriptionSDK } from '../../services/prescriptionSDK';

import * as Types from '../actionTypes';
import { RootState } from '../types';

export const resetFlow = () => ({
  type: Types.RESET_FLOW,
});

export const startSession = () => async (dispatch: any) => {
  dispatch({ type: Types.START_SESSION_REQUEST });

  try {
    const sessionId = await prescriptionSDK.startPrescriptionSession();
    dispatch({
      type: Types.START_SESSION_SUCCESS,
      payload: sessionId,
    });
  } catch (error: any) {
    let errorObj = {
      code: 'ERR_UNKNOWN',
      message: 'Failed to start session',
      description:
        'An unexpected error occurred while initializing the retrieval session.',
    };

    try {
      errorObj = JSON.parse(error.message);
    } catch {}

    dispatch({
      type: Types.START_SESSION_FAILURE,
      payload: errorObj,
    });
  }
};

export const pollNextStatus =
  (sessionId: string, currentStepIndex: number) => async (dispatch: any) => {
    dispatch({ type: Types.POLL_STATUS_REQUEST });

    try {
      const response = await prescriptionSDK.checkSessionStatus(
        sessionId,
        currentStepIndex,
      );

      if (response.status === 'failed') {
        dispatch({
          type: Types.POLL_STATUS_FAILURE,
          payload: {
            code: response.errorCode || 'ERR_UNKNOWN',
            message: response.errorMessage || 'Verification Failed',
            description:
              response.errorDescription ||
              'An error occurred during verification.',
          },
        });
      } else {
        dispatch({
          type: Types.POLL_STATUS_SUCCESS,
          payload: response.status,
        });

        if (response.status === 'ready_to_submit') {
          dispatch(fetchPrescriptionDetails(sessionId));
        }
      }
    } catch (error: any) {
      dispatch({
        type: Types.POLL_STATUS_FAILURE,
        payload: {
          code: 'ERR_NET_DISCONNECT',
          message: 'Network Request Failed',
          description:
            'Unable to communicate with the authorization server. Please check your internet connection.',
        },
      });
    }
  };

export const fetchPrescriptionDetails =
  (sessionId: string) => async (dispatch: any) => {
    dispatch({ type: Types.FETCH_PRESCRIPTION_REQUEST });

    try {
      const data = await prescriptionSDK.completeMockPrescriptionSession(
        sessionId,
      );
      dispatch({
        type: Types.FETCH_PRESCRIPTION_SUCCESS,
        payload: data,
      });
    } catch (error: any) {
      dispatch({
        type: Types.FETCH_PRESCRIPTION_FAILURE,
        payload: {
          code: 'ERR_DATA_MISSING',
          message: 'Prescription Data Missing',
          description:
            'The prescription details could not be found or are malformed on the server database.',
        },
      });
    }
  };

export const selectPharmacy = (pharmacy: any) => ({
  type: Types.SELECT_PHARMACY,
  payload: pharmacy,
});

export const submitOrder = () => async (dispatch: any, getState: any) => {
  const state = getState() as RootState;
  const { prescriptionData, selectedPharmacy } = state.prescription;

  if (!prescriptionData) {
    dispatch({
      type: Types.SUBMIT_ORDER_FAILURE,
      payload: {
        code: 'ERR_DATA_MISSING',
        message: 'No prescription data found',
        description:
          'Cannot submit an order without an active validated prescription session.',
      },
    });
    return;
  }

  dispatch({ type: Types.SUBMIT_ORDER_REQUEST });

  try {
    const pharmacyName = selectedPharmacy
      ? selectedPharmacy.name
      : prescriptionData.pharmacyName;

    const orderDetails = await prescriptionSDK.submitOrder(
      prescriptionData.prescriptionReference,
      prescriptionData.medicationName,
      pharmacyName,
    );

    dispatch({
      type: Types.SUBMIT_ORDER_SUCCESS,
      payload: orderDetails,
    });
  } catch (error: any) {
    dispatch({
      type: Types.SUBMIT_ORDER_FAILURE,
      payload: {
        code: 'ERR_ORDER_FAILED',
        message: 'Submission Failed',
        description:
          'The pharmacy server rejected the order request. Please try again.',
      },
    });
  }
};

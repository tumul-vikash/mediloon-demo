import { PrescriptionState } from '../../types';

import * as Types from '../actionTypes';

const initialState: PrescriptionState = {
  sessionId: null,
  status: 'idle',
  prescriptionData: null,
  selectedPharmacy: null,
  activeError: null,
  errorMode: null,
  loading: false,
  order: null,
  ordersList: [],
};

const prescriptionReducer = (
  state = initialState,
  action: any,
): PrescriptionState => {
  switch (action.type) {
    case Types.SET_ERROR_MODE:
      return {
        ...state,
        errorMode: action.payload,
      };

    case Types.START_SESSION_REQUEST:
      return {
        ...state,
        loading: true,
        status: 'idle',
        sessionId: null,
        prescriptionData: null,
        selectedPharmacy: null,
        activeError: null,
        order: null,
      };
    case Types.START_SESSION_SUCCESS:
      return {
        ...state,
        loading: false,
        sessionId: action.payload,
        status: 'created',
      };
    case Types.START_SESSION_FAILURE:
      return {
        ...state,
        loading: false,
        status: 'failed',
        activeError: action.payload,
      };

    case Types.POLL_STATUS_REQUEST:
      return state;
    case Types.POLL_STATUS_SUCCESS:
      return {
        ...state,
        status: action.payload,
      };
    case Types.POLL_STATUS_FAILURE:
      return {
        ...state,
        status: 'failed',
        activeError: action.payload,
      };

    case Types.FETCH_PRESCRIPTION_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case Types.FETCH_PRESCRIPTION_SUCCESS:
      return {
        ...state,
        loading: false,
        prescriptionData: action.payload,
        selectedPharmacy: {
          id: action.payload.pharmacyId,
          name: action.payload.pharmacyName,
          address: '123 Health Ave, Mediloon Central',
          isPreferred: true,
        },
      };
    case Types.FETCH_PRESCRIPTION_FAILURE:
      return {
        ...state,
        loading: false,
        status: 'failed',
        activeError: action.payload,
      };

    case Types.SELECT_PHARMACY:
      return {
        ...state,
        selectedPharmacy: action.payload,
      };

    case Types.SUBMIT_ORDER_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case Types.SUBMIT_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        status: 'submitted',
        order: action.payload,
        ordersList: [action.payload, ...(state.ordersList || [])],
      };
    case Types.SUBMIT_ORDER_FAILURE:
      return {
        ...state,
        loading: false,
        activeError: action.payload,
      };

    case Types.RESET_FLOW:
      return {
        ...initialState,
        errorMode: state.errorMode,
        ordersList: state.ordersList || [],
      };

    default:
      return state;
  }
};

export default prescriptionReducer;

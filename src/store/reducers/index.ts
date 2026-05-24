import { combineReducers } from 'redux';

import authReducer from './authReducer';
import prescriptionReducer from './prescriptionReducer';

const rootReducer = combineReducers({
  auth: authReducer,
  prescription: prescriptionReducer,
});

export default rootReducer;
export type RootState = ReturnType<typeof rootReducer>;

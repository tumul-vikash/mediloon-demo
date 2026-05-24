import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import * as ReduxThunk from 'redux-thunk';
import logger from 'redux-logger';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import rootReducer from './reducers';

const thunk =
  (ReduxThunk as any).thunk || (ReduxThunk as any).default || ReduxThunk;

const persistConfig = {
  key: 'mediloon-root',
  storage: AsyncStorage,
  whitelist: ['auth', 'prescription'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const middleware: any[] = [thunk];

if (__DEV__) {
  middleware.push(logger);
}

export const store = createStore(
  persistedReducer,
  applyMiddleware(...middleware),
);

export const persistor = persistStore(store);

export default store;

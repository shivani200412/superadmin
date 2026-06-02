import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import usersReducer from '../features/users/usersSlice';
import salonsReducer from '../features/salons/salonsSlice';
import featuresReducer from '../features/featureControl/featuresSlice';

export const store = configureStore({
  reducer: {
    auth:     authReducer,
    users:    usersReducer,
    salons:   salonsReducer,
    features: featuresReducer,
  },
});

export type RootState   = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

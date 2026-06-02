import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppRole } from '../../types';

interface AuthState {
  isAuthenticated: boolean;
  role: AppRole | '';
  name: string;
  email: string;
  avatar: string;
}

const initialState: AuthState = {
  isAuthenticated: true,
  role: 'superadmin',
  name: 'Super Admin',
  email: 'superadmin@example.com',
  avatar: 'SA',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<Partial<AuthState>>) => {
      state.isAuthenticated = true;
      Object.assign(state, action.payload);
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.role = '';
      state.name = '';
      state.email = '';
      state.avatar = '';
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

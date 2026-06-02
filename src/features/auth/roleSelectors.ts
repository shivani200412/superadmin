import type { RootState } from '../../store';
import type { AppRole } from '../../types';

export const selectUserRole = (state: RootState): AppRole | string => state.auth.role;

export const selectIsSuperAdmin = (state: RootState): boolean =>
  state.auth.role === 'superadmin';

export const selectIsAdmin = (state: RootState): boolean =>
  state.auth.role === 'admin' || state.auth.role === 'superadmin';

export const selectIsAuthenticated = (state: RootState): boolean =>
  state.auth.isAuthenticated;

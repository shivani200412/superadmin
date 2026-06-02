import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { mockUsers } from '../../data/mockData';
import type { User, UserStatus, UserRole } from '../../types';

interface UsersState {
  list: User[];
  searchQuery: string;
  filterRole: string;
  filterStatus: string;
}

const initialState: UsersState = {
  list: mockUsers,
  searchQuery: '',
  filterRole: 'all',
  filterStatus: 'all',
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setFilterRole: (state, action: PayloadAction<string>) => {
      state.filterRole = action.payload;
    },
    setFilterStatus: (state, action: PayloadAction<string>) => {
      state.filterStatus = action.payload;
    },
    toggleUserStatus: (state, action: PayloadAction<string>) => {
      const user = state.list.find(u => u.id === action.payload);
      if (user) {
        user.status = user.status === 'active' ? 'inactive' : 'active';
      }
    },
    changeUserRole: (state, action: PayloadAction<{ id: string; role: UserRole }>) => {
      const user = state.list.find(u => u.id === action.payload.id);
      if (user) {
        user.role = action.payload.role;
      }
    },
    banUser: (state, action: PayloadAction<string>) => {
      const user = state.list.find(u => u.id === action.payload);
      if (user) {
        user.status = 'banned' as UserStatus;
      }
    },
  },
});

export const { setSearchQuery, setFilterRole, setFilterStatus, toggleUserStatus, changeUserRole, banUser } = usersSlice.actions;
export default usersSlice.reducer;

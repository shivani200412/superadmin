import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { mockSalons } from '../../data/mockData';
import type { Salon, SalonStatus } from '../../types';

interface SalonsState {
  list: Salon[];
  selectedSalon: Salon | null;
  filterStatus: string;
}

const initialState: SalonsState = {
  list: mockSalons,
  selectedSalon: null,
  filterStatus: 'all',
};

const salonsSlice = createSlice({
  name: 'salons',
  initialState,
  reducers: {
    setSelectedSalon: (state, action: PayloadAction<Salon | null>) => {
      state.selectedSalon = action.payload;
    },
    setFilterStatus: (state, action: PayloadAction<string>) => {
      state.filterStatus = action.payload;
    },
    updateSalonStatus: (state, action: PayloadAction<{ id: string; status: SalonStatus }>) => {
      const salon = state.list.find(s => s.id === action.payload.id);
      if (salon) {
        salon.status = action.payload.status;
      }
    },
  },
});

export const { setSelectedSalon, setFilterStatus, updateSalonStatus } = salonsSlice.actions;
export default salonsSlice.reducer;

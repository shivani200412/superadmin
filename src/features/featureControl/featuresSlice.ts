import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { mockFeatures } from '../../data/mockData';
import type { Feature, FeatureRole } from '../../types';

interface FeaturesState {
  list: Feature[];
}

const initialState: FeaturesState = {
  list: mockFeatures,
};

const featuresSlice = createSlice({
  name: 'features',
  initialState,
  reducers: {
    toggleFeatureRole: (state, action: PayloadAction<{ id: string; role: FeatureRole }>) => {
      const feature = state.list.find(f => f.id === action.payload.id);
      if (feature) {
        const idx = feature.enabledFor.indexOf(action.payload.role);
        if (idx > -1) {
          feature.enabledFor.splice(idx, 1);
        } else {
          feature.enabledFor.push(action.payload.role);
        }
      }
    },
    enableAllForRole: (state, action: PayloadAction<FeatureRole>) => {
      state.list.forEach(f => {
        if (!f.enabledFor.includes(action.payload)) {
          f.enabledFor.push(action.payload);
        }
      });
    },
    disableAllForRole: (state, action: PayloadAction<FeatureRole>) => {
      state.list.forEach(f => {
        f.enabledFor = f.enabledFor.filter(r => r !== action.payload);
      });
    },
  },
});

export const { toggleFeatureRole, enableAllForRole, disableAllForRole } = featuresSlice.actions;
export default featuresSlice.reducer;

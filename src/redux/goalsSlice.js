import { createSlice } from '@reduxjs/toolkit';

const goalsSlice = createSlice({
  name: 'goals',
  initialState: [],
  reducers: {
    addGoal: (state, action) => {
      state.push(action.payload);
    },
    removeGoal: (state, action) => {
      return state.filter(goal => goal.id !== action.payload);
    },
  },
});

// Export actions
export const { addGoal, removeGoal } = goalsSlice.actions;

// Export reducer as default
export default goalsSlice.reducer;

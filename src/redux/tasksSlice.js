import { createSlice } from '@reduxjs/toolkit';

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: [],
  reducers: {
    addTask: (state, action) => {
      state.push(action.payload);
    },
    removeTask: (state, action) => {
      return state.filter(task => task.id !== action.payload);
    },
  },
});

// Export actions
export const { addTask, removeTask } = tasksSlice.actions;

// ✅ Export reducer as default
export default tasksSlice.reducer;

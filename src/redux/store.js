import { configureStore } from '@reduxjs/toolkit';
import eventsReducer from './eventsSlice';
import goalsReducer from './goalsSlice'; // if you have
import tasksReducer from './tasksSlice'; // if you have

export const store = configureStore({
  reducer: {
    events: eventsReducer,
    goals: goalsReducer,
    tasks: tasksReducer,
  },
});

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import * as api from '../api/events1'; // 👈 make sure this file exists as described earlier

const initialState = {
  events: [],
  isModalOpen: false,
  selectedCell: null,
};

// 🔁 Async actions to sync with backend
export const fetchEvents = createAsyncThunk('events/fetchEvents', async () => {
  const res = await api.fetchEvents();
  return res.data;
});

export const createEvent = createAsyncThunk('events/createEvent', async (eventData, thunkAPI) => {
  const res = await api.createEvent(eventData);
  toast.success('✅ Event created!');
  return res.data;
});

export const moveEvent = createAsyncThunk('events/moveEvent', async ({ id, newStart, newEnd }, thunkAPI) => {
  const eventToUpdate = thunkAPI.getState().events.events.find(e => e._id === id);
  if (!eventToUpdate) throw new Error('Event not found');

  const updated = { ...eventToUpdate, start: newStart, end: newEnd };
  const res = await api.updateEvent(id, updated);
  toast.info('🗓️ Event moved!');
  return res.data;
});

export const deleteEvent = createAsyncThunk('events/deleteEvent', async (id) => {
  await api.deleteEvent(id);
  toast.error('🗑️ Event deleted!');
  return id;
});

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    openModal: (state, action) => {
      state.isModalOpen = true;
      state.selectedCell = action.payload;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
      state.selectedCell = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.events = action.payload;
      })
      .addCase(createEvent.fulfilled, (state, action) => {
        state.events.push(action.payload);
        state.isModalOpen = false;
        state.selectedCell = null;
      })
      .addCase(moveEvent.fulfilled, (state, action) => {
        const index = state.events.findIndex(e => e._id === action.payload._id);
        if (index !== -1) {
          state.events[index] = action.payload;
        }
      })
      .addCase(deleteEvent.fulfilled, (state, action) => {
        state.events = state.events.filter(e => e._id !== action.payload);
      });
  }
});

export const { openModal, closeModal } = eventsSlice.actions;
export default eventsSlice.reducer;

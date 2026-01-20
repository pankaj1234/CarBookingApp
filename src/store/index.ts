import {configureStore} from '@reduxjs/toolkit';
import carsReducer from './slices/carsSlice';
import bookingsReducer from './slices/bookingsSlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    cars: carsReducer,
    bookings: bookingsReducer,
    user: userReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['bookings/addBooking'],
        // Ignore these field paths in all actions
        ignoredActionPaths: ['payload.startDate', 'payload.endDate', 'payload.createdAt'],
        // Ignore these paths in the state
        ignoredPaths: ['bookings.bookings'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

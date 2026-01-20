import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Booking, BookingStatus} from '../../types';

interface BookingsState {
  bookings: Booking[];
  loading: boolean;
  error: string | null;
}

const initialState: BookingsState = {
  bookings: [],
  loading: false,
  error: null,
};

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    addBooking: (state, action: PayloadAction<Booking>) => {
      state.bookings.unshift(action.payload);
    },
    updateBookingStatus: (
      state,
      action: PayloadAction<{bookingId: string; status: BookingStatus}>,
    ) => {
      const booking = state.bookings.find(
        b => b.id === action.payload.bookingId,
      );
      if (booking) {
        booking.status = action.payload.status;
      }
    },
    cancelBooking: (state, action: PayloadAction<string>) => {
      const booking = state.bookings.find(b => b.id === action.payload);
      if (booking) {
        booking.status = BookingStatus.CANCELLED;
      }
    },
    clearBookings: state => {
      state.bookings = [];
    },
  },
});

export const {addBooking, updateBookingStatus, cancelBooking, clearBookings} =
  bookingsSlice.actions;

export default bookingsSlice.reducer;

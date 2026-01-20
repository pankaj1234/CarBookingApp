import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Car} from '../../types';
import {MOCK_CARS} from '../../config/mockData';

interface CarsState {
  cars: Car[];
  filteredCars: Car[];
  selectedCar: Car | null;
  loading: boolean;
  error: string | null;
  filters: {
    carType: string | null;
    priceRange: {min: number; max: number};
    transmission: string | null;
    searchQuery: string;
  };
}

const initialState: CarsState = {
  cars: MOCK_CARS,
  filteredCars: MOCK_CARS,
  selectedCar: null,
  loading: false,
  error: null,
  filters: {
    carType: null,
    priceRange: {min: 0, max: 500},
    transmission: null,
    searchQuery: '',
  },
};

const carsSlice = createSlice({
  name: 'cars',
  initialState,
  reducers: {
    setSelectedCar: (state, action: PayloadAction<Car | null>) => {
      state.selectedCar = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.filters.searchQuery = action.payload;
      applyFilters(state);
    },
    setCarTypeFilter: (state, action: PayloadAction<string | null>) => {
      state.filters.carType = action.payload;
      applyFilters(state);
    },
    setTransmissionFilter: (state, action: PayloadAction<string | null>) => {
      state.filters.transmission = action.payload;
      applyFilters(state);
    },
    setPriceRangeFilter: (
      state,
      action: PayloadAction<{min: number; max: number}>,
    ) => {
      state.filters.priceRange = action.payload;
      applyFilters(state);
    },
    clearFilters: state => {
      state.filters = initialState.filters;
      state.filteredCars = state.cars;
    },
    updateCarAvailability: (
      state,
      action: PayloadAction<{carId: string; available: boolean}>,
    ) => {
      const car = state.cars.find(c => c.id === action.payload.carId);
      if (car) {
        car.available = action.payload.available;
      }
      applyFilters(state);
    },
  },
});

// Helper function to apply filters
function applyFilters(state: CarsState) {
  let filtered = [...state.cars];

  // Apply search query
  if (state.filters.searchQuery) {
    const query = state.filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      car =>
        car.name.toLowerCase().includes(query) ||
        car.brand.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query),
    );
  }

  // Apply car type filter
  if (state.filters.carType) {
    filtered = filtered.filter(car => car.type === state.filters.carType);
  }

  // Apply transmission filter
  if (state.filters.transmission) {
    filtered = filtered.filter(
      car => car.transmission === state.filters.transmission,
    );
  }

  // Apply price range filter
  filtered = filtered.filter(
    car =>
      car.pricePerDay >= state.filters.priceRange.min &&
      car.pricePerDay <= state.filters.priceRange.max,
  );

  state.filteredCars = filtered;
}

export const {
  setSelectedCar,
  setSearchQuery,
  setCarTypeFilter,
  setTransmissionFilter,
  setPriceRangeFilter,
  clearFilters,
  updateCarAvailability,
} = carsSlice.actions;

export default carsSlice.reducer;

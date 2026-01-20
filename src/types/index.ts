// Core Types for Car Booking Application

export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  type: CarType;
  transmission: 'Automatic' | 'Manual';
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  seats: number;
  pricePerDay: number;
  image: string;
  rating: number;
  available: boolean;
  features: string[];
  location: string;
}

export enum CarType {
  SEDAN = 'Sedan',
  SUV = 'SUV',
  HATCHBACK = 'Hatchback',
  LUXURY = 'Luxury',
  SPORTS = 'Sports',
}

export interface Booking {
  id: string;
  carId: string;
  car: Car;
  userId: string;
  startDate: Date;
  endDate: Date;
  totalDays: number;
  totalPrice: number;
  status: BookingStatus;
  pickupLocation: string;
  dropoffLocation: string;
  createdAt: Date;
}

export enum BookingStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  ONGOING = 'Ongoing',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
}

export interface NavigationParams extends Record<string, object | undefined> {
  Home: undefined;
  CarDetails: {carId: string};
  BookCar: {car: Car};
  BookingConfirmation: {booking: Booking};
  MyBookings: undefined;
  Profile: undefined;
  Search: undefined;
}

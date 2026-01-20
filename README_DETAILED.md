# Car Booking App - React Native CLI

A fully-featured car booking application built with React Native CLI, featuring modern architecture, state management, and beautiful UI/UX.

## 🚗 Features

- **Car Browsing**: Browse through a collection of available cars with detailed information
- **Advanced Search & Filters**: Search cars by name/brand and filter by type, transmission
- **Car Details**: View comprehensive car specifications, features, and pricing
- **Booking System**: Complete booking flow with date selection and price calculation
- **Booking Management**: View, track, and manage all bookings
- **User Profile**: Manage user profile and view booking statistics
- **Responsive Design**: Works seamlessly on both iOS and Android devices

## 🏗️ Architecture

This project follows **Clean Architecture** principles with a well-organized folder structure:

```
src/
├── components/        # Reusable UI components
│   ├── common/       # Common components (Button, etc.)
│   ├── cars/         # Car-related components
│   └── bookings/     # Booking-related components
├── screens/          # Screen components
├── navigation/       # Navigation configuration
├── store/            # Redux state management
│   ├── slices/      # Redux slices
│   └── hooks/       # Custom hooks for Redux
├── services/         # API and external services
├── utils/            # Utility functions
├── types/            # TypeScript type definitions
├── constants/        # App constants (colors, spacing, etc.)
├── config/           # App configuration and mock data
└── assets/           # Images, fonts, and other assets
```

## 🛠️ Tech Stack

- **React Native CLI** - Mobile framework
- **TypeScript** - Type safety
- **Redux Toolkit** - State management
- **React Navigation** - Navigation library
- **React Native Gesture Handler** - Gesture handling
- **React Native Reanimated** - Smooth animations
- **React Native Vector Icons** - Icon library
- **React Native Date Picker** - Date selection
- **AsyncStorage** - Local storage

## 📋 Prerequisites

- Node.js >= 18
- npm or yarn
- React Native development environment set up:
  - For iOS: Xcode (macOS only)
  - For Android: Android Studio and Android SDK

## 🚀 Getting Started

### 1. Install Dependencies

```bash
cd CarBookingApp
npm install
```

### 2. iOS Setup (macOS only)

```bash
cd ios
pod install
cd ..
```

### 3. Run the Application

#### For Android:

```bash
npm run android
```

#### For iOS:

```bash
npm run ios
```

## 📱 Available Scripts

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run lint` - Run ESLint
- `npm test` - Run tests

## 🎨 UI/UX Features

- **Modern Design**: Clean and intuitive interface
- **Smooth Animations**: Fluid transitions and interactions
- **Consistent Styling**: Using a centralized design system
- **Dark/Light Support**: Ready for theme switching
- **Responsive Layout**: Adapts to different screen sizes

## 🔧 Configuration

### Colors

Customize app colors in `src/constants/colors.ts`

### Layout & Spacing

Adjust spacing and layout constants in `src/constants/layout.ts`

### Mock Data

Modify car data in `src/config/mockData.ts`

## 📊 State Management

The app uses Redux Toolkit with three main slices:

1. **carsSlice**: Manages car data, filters, and search
2. **bookingsSlice**: Handles booking creation and management
3. **userSlice**: Manages user authentication and profile

## 🧭 Navigation Structure

```
Bottom Tabs
├── Home Stack
│   ├── Home Screen
│   ├── Car Details Screen
│   ├── Book Car Screen
│   ├── Booking Confirmation Screen
│   └── Search Screen
├── My Bookings Screen
└── Profile Screen
```

## 🎯 Key Components

- **CarCard**: Displays car information in a card format
- **BookingCard**: Shows booking details with status
- **Button**: Reusable button component with variants

## 📝 Code Style

The project follows:

- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** strict mode
- **Functional Components** with Hooks
- **Redux Toolkit** best practices

## 🐛 Troubleshooting

### Metro Bundler Issues

```bash
npm start -- --reset-cache
```

### Android Build Issues

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### iOS Build Issues

```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

## 🔐 Environment Variables

For production, create a `.env` file with:

```
API_URL=your_api_url
API_KEY=your_api_key
```

## 🚀 Future Enhancements

- [ ] User authentication with email/password
- [ ] Payment gateway integration
- [ ] Real-time car availability
- [ ] Push notifications
- [ ] Chat support
- [ ] Reviews and ratings
- [ ] Maps integration for location
- [ ] Multi-language support

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Developer

Built with ❤️ using React Native CLI

---

**Note**: This is a demonstration project. For production use, integrate with a real backend API and payment gateway.

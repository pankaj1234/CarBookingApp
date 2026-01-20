# Quick Start Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js (v18+) installed
- ✅ npm or yarn package manager
- ✅ For Android: Android Studio with SDK
- ✅ For iOS (macOS only): Xcode and CocoaPods

## Installation Steps

### 1. Navigate to Project
```bash
cd "/Users/pankajsingh/Documents/React Native/CarBookingApp"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. iOS Setup (macOS only)
```bash
cd ios
pod install
cd ..
```

## Running the App

### Android
```bash
# Method 1: Using script
npm run android

# Method 2: Manual
# Start Metro bundler in one terminal:
npm start

# In another terminal:
npm run android
```

### iOS (macOS only)
```bash
# Method 1: Using script
npm run ios

# Method 2: Specific device
npm run ios -- --simulator="iPhone 15 Pro"

# Method 3: Using Xcode
# Open ios/CarBookingApp.xcworkspace in Xcode
# Press Cmd + R to run
```

## Troubleshooting

### Metro Bundler Issues
```bash
# Clear cache and restart
npm start -- --reset-cache
```

### Android Build Failed
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### iOS Build Failed
```bash
cd ios
rm -rf Pods
rm Podfile.lock
pod install
cd ..
npm run ios
```

### Port Already in Use
```bash
# Kill process on port 8081
lsof -ti:8081 | xargs kill -9
```

## Project Features

✨ **Home Screen**: Browse available cars with categories
✨ **Search & Filter**: Find cars by name, type, and features
✨ **Car Details**: View specifications and features
✨ **Booking**: Select dates and confirm bookings
✨ **My Bookings**: Manage your bookings
✨ **Profile**: View user information and statistics

## Default Login

The app is currently in demo mode with a default user:
- Name: John Doe
- Email: john.doe@example.com

## Tech Stack

- React Native CLI
- TypeScript
- Redux Toolkit
- React Navigation
- React Native Vector Icons
- Date Picker

## File Structure

```
src/
├── components/     # Reusable UI components
├── screens/        # Screen components
├── navigation/     # Navigation setup
├── store/          # Redux state management
├── types/          # TypeScript types
├── constants/      # Colors, spacing, etc.
├── utils/          # Helper functions
└── config/         # App configuration
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Metro bundler |
| `npm run android` | Run on Android |
| `npm run ios` | Run on iOS |
| `npm run lint` | Check code quality |
| `npm test` | Run tests |

## Development Tips

1. **Hot Reload**: Shake device or press `Cmd + D` (iOS) / `Cmd + M` (Android)
2. **Debug Mode**: Enable "Debug" in the developer menu
3. **Element Inspector**: Enable "Show Inspector" to inspect UI elements
4. **Performance Monitor**: Check FPS and memory usage in developer menu

## Next Steps

1. ✅ Set up development environment
2. ✅ Run the application
3. 📱 Explore the app features
4. 🔧 Customize colors and styles (src/constants/)
5. 📝 Add more car data (src/config/mockData.ts)
6. 🔌 Integrate with backend API
7. 💳 Add payment gateway
8. 🚀 Build for production

## Getting Help

- **Documentation**: Check README_DETAILED.md and SETUP_GUIDE.md
- **App Overview**: See APP_OVERVIEW.md for architecture details
- **React Native**: https://reactnative.dev/
- **Issues**: Check common issues in SETUP_GUIDE.md

## Ready to Build?

You're all set! Start exploring the codebase and building your car booking application.

Happy Coding! 🚗💨

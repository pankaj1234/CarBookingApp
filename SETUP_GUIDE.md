# Setup Guide for Car Booking App

## Prerequisites Installation

### 1. Node.js
Download and install Node.js (v18 or later) from [nodejs.org](https://nodejs.org/)

```bash
# Verify installation
node --version
npm --version
```

### 2. Watchman (for macOS)
```bash
brew install watchman
```

### 3. React Native CLI
```bash
npm install -g react-native-cli
```

## Android Setup

### 1. Install Android Studio
- Download from [developer.android.com](https://developer.android.com/studio)
- Install Android SDK, SDK Platform, and Android Virtual Device

### 2. Configure Environment Variables

Add to your `~/.zshrc` or `~/.bash_profile`:

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Reload your shell:
```bash
source ~/.zshrc  # or source ~/.bash_profile
```

### 3. Create Android Virtual Device (AVD)
- Open Android Studio
- Go to Tools > Device Manager
- Create a new Virtual Device (recommended: Pixel 5 with Android 13)

## iOS Setup (macOS only)

### 1. Install Xcode
- Download from Mac App Store
- Install Command Line Tools:
```bash
xcode-select --install
```

### 2. Install CocoaPods
```bash
sudo gem install cocoapods
```

### 3. Setup iOS Simulator
- Open Xcode
- Go to Xcode > Preferences > Locations
- Select Command Line Tools version

## Project Setup

### 1. Navigate to Project Directory
```bash
cd "/Users/pankajsingh/Documents/React Native/CarBookingApp"
```

### 2. Install Node Modules
```bash
npm install
```

### 3. Install iOS Pods (macOS only)
```bash
cd ios
pod install
cd ..
```

## Running the Application

### Android

#### Option 1: Using Android Emulator
```bash
# Start emulator first, then run:
npm run android
```

#### Option 2: Using Physical Device
1. Enable Developer Options on your Android device
2. Enable USB Debugging
3. Connect device via USB
4. Run: `npm run android`

### iOS (macOS only)

#### Option 1: Using Simulator
```bash
npm run ios
```

#### Option 2: Specific Simulator
```bash
npm run ios -- --simulator="iPhone 15 Pro"
```

#### Option 3: Physical Device
1. Open `ios/CarBookingApp.xcworkspace` in Xcode
2. Select your device from the device menu
3. Click Run button

## Debugging

### Metro Bundler
The Metro bundler starts automatically. To start manually:
```bash
npm start
```

### Clear Cache
```bash
npm start -- --reset-cache
```

### Android Debug Menu
- Shake device or press `Cmd + M` (emulator)
- Enable "Hot Reloading" for faster development

### iOS Debug Menu
- Shake device or press `Cmd + D` (simulator)

## Common Issues and Solutions

### Issue: "Unable to load script from assets"
**Solution:**
```bash
npm start -- --reset-cache
```

### Issue: Android build failed
**Solution:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Issue: iOS build failed
**Solution:**
```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### Issue: "Command not found: pod"
**Solution:**
```bash
sudo gem install cocoapods
```

### Issue: Metro bundler port already in use
**Solution:**
```bash
npx react-native start --port=8088
# Then in another terminal:
npx react-native run-android --port=8088
```

## Development Tips

### 1. Hot Reloading
Enable hot reloading in the Debug menu for instant UI updates

### 2. Flipper Debugging
Use Flipper for advanced debugging:
```bash
brew install --cask flipper
```

### 3. React DevTools
```bash
npm install -g react-devtools
react-devtools
```

### 4. Performance Monitoring
- Use the Performance Monitor in the Debug menu
- Profile app using Xcode Instruments (iOS) or Android Profiler

## Building for Production

### Android APK
```bash
cd android
./gradlew assembleRelease
```
APK location: `android/app/build/outputs/apk/release/app-release.apk`

### Android App Bundle (for Play Store)
```bash
cd android
./gradlew bundleRelease
```

### iOS Archive (for App Store)
1. Open `ios/CarBookingApp.xcworkspace` in Xcode
2. Select "Any iOS Device" as target
3. Product > Archive
4. Follow App Store Connect upload process

## Testing

### Run Tests
```bash
npm test
```

### Run Tests with Coverage
```bash
npm test -- --coverage
```

## Additional Resources

- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [React Native Community](https://github.com/react-native-community)

## Support

For issues related to:
- **React Native**: Check [React Native Issues](https://github.com/facebook/react-native/issues)
- **Dependencies**: Check individual package repositories

---

Happy Coding! 🚀

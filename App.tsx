/**
 * Car Booking App - React Native CLI
 * 
 * A complete car booking application with Redux state management,
 * React Navigation, and modern UI/UX
 * 
 * @format
 */

import React from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';
import {store} from './src/store';
import BottomTabNavigator from './src/navigation/BottomTabNavigator';
import {COLORS} from './src/constants';

function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={COLORS.white}
        />
        <BottomTabNavigator />
      </NavigationContainer>
    </Provider>
  );
}

export default App;


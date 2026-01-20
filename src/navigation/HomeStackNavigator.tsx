import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {NavigationParams} from '../types';

// Import screens (will be created next)
import HomeScreen from '../screens/HomeScreen';
import CarDetailsScreen from '../screens/CarDetailsScreen';
import BookCarScreen from '../screens/BookCarScreen';
import BookingConfirmationScreen from '../screens/BookingConfirmationScreen';
import SearchScreen from '../screens/SearchScreen';

const Stack = createStackNavigator<NavigationParams>();

const HomeStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="CarDetails" component={CarDetailsScreen} />
      <Stack.Screen name="BookCar" component={BookCarScreen} />
      <Stack.Screen
        name="BookingConfirmation"
        component={BookingConfirmationScreen}
      />
      <Stack.Screen name="Search" component={SearchScreen} />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import PartnerWithSwiggyScreen from './PartnerWithSwiggyScreen';
import OTPVerificationScreen from './OTPVerificationScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="PartnerWithSwiggy"
          component={PartnerWithSwiggyScreen}
        />
        <Stack.Screen
          name="OTPVerification"
          component={OTPVerificationScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

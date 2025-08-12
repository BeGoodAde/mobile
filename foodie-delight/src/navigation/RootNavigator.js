
import React from 'react';
import { Text } from 'react-native';
console.log('[DEBUG] RootNavigator file loaded');
import { createStackNavigator } from '@react-navigation/stack';
import OnboardingScreen from '../screens/OnboardingScreen';
import RestaurantScreen from '../screens/RestaurantScreen';
import MainTabNavigator from './MainTabNavigator';
import PaymentScreen from '../screens/PaymentScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import { useAuth } from '../components/AuthContext';

const Stack = createStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator initialRouteName="MainTabs">
      <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
      <Stack.Screen name="MainTabs" component={MainTabNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="Restaurant" component={RestaurantScreen} />
      <Stack.Screen name="Payment" component={PaymentScreen} options={{ title: 'Payment' }} />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  console.log('[DEBUG] RootNavigator function executed');
  // DEBUG: visible text to confirm rendering
  const debugText = <Text style={{ color: 'red', fontWeight: 'bold' }}>[DEBUG] RootNavigator function rendered</Text>;
  const { user } = useAuth();
  return (
    <>
      {debugText}
      <Text style={{ color: 'red', fontWeight: 'bold' }}>[DEBUG] RootNavigator mounted, user: {JSON.stringify(!!user)}</Text>
      {user ? <AppStack /> : <AuthStack />}
    </>
  );
}

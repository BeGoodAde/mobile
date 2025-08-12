import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/CartScreen';
import OrdersScreen from '../screens/OrdersScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { useTheme } from 'react-native-paper';
import { useCart } from '../components/CartContext';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  const { colors } = useTheme();
  const { itemCount } = useCart();

  return (
    <>
      <Text style={{ color: 'red', fontWeight: 'bold' }}>[DEBUG] MainTabNavigator mounted</Text>
      <Text style={{ color: 'red', fontWeight: 'bold' }}>[DEBUG] HomeScreen import: {typeof HomeScreen}</Text>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = 'home';
            } else if (route.name === 'Cart') {
              iconName = 'cart';
            } else if (route.name === 'Orders') {
              iconName = 'history';
            } else if (route.name === 'Profile') {
              iconName = 'account';
            }
            return <MaterialCommunityIcons name={iconName} color={color} size={size} />;
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Cart" component={CartScreen} options={{ tabBarBadge: itemCount > 0 ? itemCount : undefined }} />
        <Tab.Screen name="Orders" component={OrdersScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </>
  );
}

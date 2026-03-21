import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';

import Login     from '../screens/Login';
import Dashboard from '../screens/Dashboard';
import Inventory from '../screens/Inventory';
import AddItem   from '../screens/AddItem';
import Tickets   from '../screens/Tickets';
import Settings  from '../screens/Settings';
import { colors } from '../theme';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const tabIcon = { Dashboard: '📊', Inventory: '📦', Tickets: '🎫', Settings: '⚙️' };

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor:   colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { borderTopColor: colors.border, backgroundColor: colors.card },
        tabBarIcon: ({ color, size }) => (
          <Text style={{ fontSize: size - 4 }}>{tabIcon[route.name]}</Text>
        ),
      })}
    >
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen name="Inventory" component={Inventory} />
      <Tab.Screen name="Tickets"   component={Tickets} />
      <Tab.Screen name="Settings"  component={Settings} />
    </Tab.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="AddItem"  component={AddItem} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="App"   component={AppStack} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

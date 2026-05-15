import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LocationProvider } from './app/context/LocationContext';
import { PrayerTimesProvider } from './app/context/PrayerTimesContext';
import HomeScreen from './app/screens/HomeScreen';
import SettingsScreen from './app/screens/SettingsScreen';
import { colors } from './app/utils/theme';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <LocationProvider>
        <PrayerTimesProvider>
          <NavigationContainer>
            <Tab.Navigator
              screenOptions={{
                headerShown: true,
                headerStyle: {
                  backgroundColor: colors.surface,
                },
                headerTintColor: colors.primary,
                headerTitleStyle: {
                  fontWeight: '600',
                  fontSize: 18,
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.text.tertiary,
                tabBarStyle: {
                  borderTopColor: colors.border,
                  backgroundColor: colors.surface,
                },
              }}
            >
              <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                  title: 'Prayer Times',
                  tabBarLabel: 'Times',
                }}
              />
              <Tab.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                  title: 'Settings',
                  tabBarLabel: 'Settings',
                }}
              />
            </Tab.Navigator>
          </NavigationContainer>
        </PrayerTimesProvider>
      </LocationProvider>
    </SafeAreaProvider>
  );
}

import 'react-native-gesture-handler';
import React from 'react';
import { View, Platform } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ExerciseProvider } from './src/context/ExerciseContext';
import AppNavigator from './src/navigation/AppNavigator';

const MyTheme = {
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    primary: '#3b82f6',
    background: '#0f172a',
    card: '#1e293b',
    text: '#ffffff',
    border: 'rgba(255,255,255,0.1)',
    notification: '#f43f5e',
  },
  fonts: {
    regular: { fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif', fontWeight: '400' },
    medium: { fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif-medium', fontWeight: '500' },
    bold: { fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif', fontWeight: '700' },
    heavy: { fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif', fontWeight: '900' },
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <ExerciseProvider>
        <NavigationContainer theme={MyTheme}>
          <AppNavigator />
          <StatusBar style="light" />
        </NavigationContainer>
      </ExerciseProvider>
    </SafeAreaProvider>
  );
}

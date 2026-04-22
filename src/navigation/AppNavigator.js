import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Platform } from 'react-native';
import { Home, Trophy, Info, PlusCircle, Sparkles, Dumbbell, Activity, User, Droplet, Utensils } from 'lucide-react-native';

import HomeScreen from '../screens/HomeScreen';
import ExerciseDetailScreen from '../screens/ExerciseDetailScreen';
import AddExerciseScreen from '../screens/AddExerciseScreen';
import AboutScreen from '../screens/AboutScreen';
import CompletedExercisesScreen from '../screens/CompletedExercisesScreen';
import QuotesScreen from '../screens/QuotesScreen';
import WorkoutScreen from '../screens/WorkoutScreen';
import WaterTrackerScreen from '../screens/WaterTrackerScreen';
import CaloriesTrackerScreen from '../screens/CaloriesTrackerScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import NotificationScreen from '../screens/NotificationScreen';
import PrivacySecurityScreen from '../screens/PrivacySecurityScreen';
import PersonalDetailsScreen from '../screens/PersonalDetailsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        sceneContainerStyle: { backgroundColor: '#0f172a' },
        tabBarStyle: {
          backgroundColor: '#1e293b',
          borderTopWidth: 0,
          height: Platform.OS === 'ios' ? 85 : 70,
          paddingBottom: Platform.OS === 'ios' ? 25 : 12,
          paddingTop: 12,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.2,
          shadowRadius: 10,
        },
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#64748b',
        tabBarLabelStyle: {
          fontWeight: '900',
          fontSize: 10,
          textTransform: 'uppercase',
          letterSpacing: 1,
        },
        tabBarIcon: ({ color, size, focused }) => {
          let IconComponent;
          if (route.name === 'HomeTab') IconComponent = Home;
          else if (route.name === 'WorkoutTab') IconComponent = Dumbbell;
          else if (route.name === 'ProgressTab') IconComponent = Activity;
          else if (route.name === 'ProfileTab') IconComponent = User;

          return (
            <View style={focused ? { backgroundColor: 'rgba(59,130,246,0.1)', padding: 8, borderRadius: 16 } : {}}>
              <IconComponent size={24} color={color} strokeWidth={focused ? 3 : 2} />
            </View>
          );
        },
      })}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeScreen} 
        options={{ tabBarLabel: 'Home' }} 
      />
      <Tab.Screen 
        name="WorkoutTab" 
        component={WorkoutScreen} 
        options={{ tabBarLabel: 'Workout' }} 
      />
      <Tab.Screen 
        name="ProgressTab" 
        component={ProgressScreen} 
        options={{ tabBarLabel: 'Progress' }} 
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={ProfileScreen} 
        options={{ tabBarLabel: 'Profile' }} 
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={TabNavigator} />
      <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
      <Stack.Screen name="AddExercise" component={AddExerciseScreen} />
      <Stack.Screen name="WaterTracker" component={WaterTrackerScreen} />
      <Stack.Screen name="CaloriesTracker" component={CaloriesTrackerScreen} />
      <Stack.Screen name="Completed" component={CompletedExercisesScreen} />
      <Stack.Screen name="Quotes" component={QuotesScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="Notifications" component={NotificationScreen} />
      <Stack.Screen name="PrivacySecurity" component={PrivacySecurityScreen} />
      <Stack.Screen name="PersonalDetails" component={PersonalDetailsScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;

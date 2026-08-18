import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WorkoutList from './screens/WorkoutList';
import WorkoutDetails from './screens/WorkoutDetails';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="WorkoutList" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="WorkoutList" component={WorkoutList} options={{ title: 'Workouts' }} />
        <Stack.Screen name="WorkoutDetails" component={WorkoutDetails} options={{ title: 'Details' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

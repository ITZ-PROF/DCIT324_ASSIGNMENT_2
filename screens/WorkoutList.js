import React, { useState } from 'react';
import { View, FlatList, SafeAreaView, Text } from 'react-native';
import WorkoutCard from '../components/WorkoutCard';

const image1 = require('../assets/image1.png');
const image2 = require('../assets/image2.png');

const WORKOUTS = [
  { id: '1', title: 'Full Body Strength', duration: '45 min', calories: 420, image: image1, description: 'A balanced full-body strength session.' },
  { id: '2', title: 'Morning Yoga', duration: '30 min', calories: 180, image: image2, description: 'Gentle flow to start your day.' },
  { id: '3', title: 'HIIT Burn', duration: '25 min', calories: 350, image: image1, description: 'High intensity interval training.' },
  { id: '4', title: 'Core Blast', duration: '20 min', calories: 200, image: image2, description: 'Focused core strengthening.' },
  { id: '5', title: 'Upper Body Pump', duration: '40 min', calories: 380, image: image1, description: 'Push and pull upper body routine.' },
  { id: '6', title: 'Stretch & Recover', duration: '15 min', calories: 80, image: image2, description: 'Mobility and recovery stretches.' },
];

export default function WorkoutList({ navigation }) {
  const [favs, setFavs] = useState({});

  function toggleFav(id) {
    setFavs(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function openDetails(workout) {
    navigation.navigate('WorkoutDetails', { workout });
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F7FA' }}>
      <Text style={{ fontSize: 24, fontWeight: '700', margin: 16 }}>Workouts</Text>
      <FlatList
        data={WORKOUTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <WorkoutCard
            workout={item}
            onPress={openDetails}
            isFav={!!favs[item.id]}
            onToggleFav={toggleFav}
          />
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </SafeAreaView>
  );
}

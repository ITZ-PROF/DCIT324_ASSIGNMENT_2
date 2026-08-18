import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView, StyleSheet } from 'react-native';

export default function WorkoutDetails({ route }) {
  const { workout } = route.params;
  const [started, setStarted] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={styles.container}>
        <Image source={workout.image} style={styles.image} />
        <Text style={styles.title}>{workout.title}</Text>
        <Text style={styles.meta}>{workout.duration} • {workout.calories} kcal</Text>
        <Text style={styles.description}>{workout.description}</Text>

        <TouchableOpacity
          style={[styles.button, started ? styles.buttonCompleted : styles.buttonStart]}
          onPress={() => setStarted(s => !s)}
        >
          <Text style={styles.buttonText}>{started ? 'Completed' : 'Start Workout'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'center' },
  image: { width: 200, height: 200, borderRadius: 12, backgroundColor: '#eee' },
  title: { fontSize: 22, fontWeight: '700', marginTop: 12 },
  meta: { color: '#666', marginTop: 6 },
  description: { marginTop: 12, color: '#444', textAlign: 'center' },
  button: { marginTop: 24, paddingVertical: 12, paddingHorizontal: 28, borderRadius: 8 },
  buttonStart: { backgroundColor: '#1976D2' },
  buttonCompleted: { backgroundColor: '#4CAF50' },
  buttonText: { color: '#fff', fontWeight: '700' },
});

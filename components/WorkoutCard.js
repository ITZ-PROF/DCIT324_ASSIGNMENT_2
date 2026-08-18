import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function WorkoutCard({ workout, onPress, isFav, onToggleFav }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(workout)} activeOpacity={0.8}>
      <Image source={workout.image} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title}>{workout.title}</Text>
        <Text style={styles.meta}>{workout.duration} • {workout.calories} kcal</Text>
      </View>
      <TouchableOpacity onPress={() => onToggleFav(workout.id)} style={styles.fav}>
        <MaterialIcons name={isFav ? 'favorite' : 'favorite-border'} size={24} color={isFav ? '#E91E63' : '#333'} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 2,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  meta: {
    marginTop: 4,
    color: '#666',
  },
  fav: {
    padding: 8,
  },
});

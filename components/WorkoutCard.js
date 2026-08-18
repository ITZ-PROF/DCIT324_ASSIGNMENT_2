import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function WorkoutCard({ workout, onPress, isFav, onToggleFav }) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(workout)} activeOpacity={0.85}>
      <Image source={workout.image} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.title}>{workout.title}</Text>

        <View style={styles.metaRow}>
          <View style={styles.chip}><Text style={styles.chipText}>{workout.duration}</Text></View>
          <View style={styles.chip}><Text style={styles.chipText}>{workout.calories} kcal</Text></View>
        </View>
      </View>

      <TouchableOpacity onPress={() => onToggleFav(workout.id)} style={styles.fav}>
        <MaterialIcons name={isFav ? 'favorite' : 'favorite-border'} size={22} color={isFav ? '#EC4899' : '#94A3B8'} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  image: {
    width: 88,
    height: 88,
    borderRadius: 10,
    backgroundColor: '#EEF2FF',
  },
  info: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  metaRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  chip: {
    backgroundColor: '#F1F5F9',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 999,
    marginRight: 8,
  },
  chipText: {
    fontSize: 12,
    color: '#475569',
  },
  fav: {
    padding: 8,
  },
});

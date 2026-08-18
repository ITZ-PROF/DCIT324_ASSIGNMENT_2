import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function SegmentedControl({ options = [], value, onChange }) {
  return (
    <View style={styles.container}>
      {options.map(opt => {
        const selected = value === opt.value;
        return (
          <TouchableOpacity key={opt.value} style={[styles.segment, selected && styles.selected]} onPress={() => onChange(opt.value)}>
            <Text style={[styles.label, selected && styles.labelSelected]}>{opt.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', backgroundColor: '#FEF2F6', padding: 6, borderRadius: 999, marginHorizontal: 24 },
  segment: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 999 },
  selected: { backgroundColor: '#fff' },
  label: { color: '#334155', fontWeight: '700' },
  labelSelected: { color: '#FB7185' },
});

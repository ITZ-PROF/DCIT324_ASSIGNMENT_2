import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function PromoCard({ title, subtitle, image }) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      <Image source={image} style={styles.image} resizeMode="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FB7185',
    marginHorizontal: 16,
    borderRadius: 18,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    height: 140,
  },
  left: { flex: 1 },
  title: { color: '#fff', fontSize: 26, fontWeight: '800' },
  subtitle: { color: 'rgba(255,255,255,0.95)', marginTop: 8, fontSize: 16 },
  image: { width: 140, height: 140, marginLeft: 12 },
});

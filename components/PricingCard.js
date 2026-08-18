import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PricingCard({ title, price, periodText, monthlyText, primary }) {
  return (
    <View style={[styles.container, primary && styles.primaryBorder]}>
      <View style={styles.inner}>
        <Text style={[styles.title, primary && styles.primaryTitle]}>{title}</Text>
        <Text style={styles.price}>{price} <Text style={styles.period}>{periodText}</Text></Text>
      </View>

      <View style={[styles.footer, primary && styles.primaryFooter]}>
        <Text style={[styles.footerText, primary && styles.primaryFooterText]}>{monthlyText}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginHorizontal: 20, marginTop: 18, borderRadius: 18, overflow: 'hidden', borderWidth: 1, borderColor: '#E6E6E6', backgroundColor: '#fff' },
  inner: { paddingVertical: 28, alignItems: 'center' },
  title: { fontWeight: '700', color: '#0F172A' },
  primaryTitle: { color: '#FB7185' },
  price: { marginTop: 12, fontSize: 18, fontWeight: '800', color: '#0F172A' },
  period: { fontSize: 14, fontWeight: '600', color: '#94A3B8' },
  footer: { backgroundColor: '#F3F4F6', paddingVertical: 12, alignItems: 'center' },
  footerText: { color: '#0F172A', fontWeight: '700' },
  primaryFooter: { backgroundColor: '#FB7185' },
  primaryFooterText: { color: '#fff' },
  primaryBorder: { borderColor: '#FB7185' },
});

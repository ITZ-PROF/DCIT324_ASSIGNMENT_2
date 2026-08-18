import React, { useState } from 'react';
import { View, FlatList, SafeAreaView, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import WorkoutCard from '../components/WorkoutCard';
import PromoCard from '../components/PromoCard';
import SegmentedControl from '../components/SegmentedControl';
import PricingCard from '../components/PricingCard';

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
  const [billing, setBilling] = useState('yearly');
  const [selectedPlan, setSelectedPlan] = useState('pro');

  function toggleFav(id) {
    setFavs(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function openDetails(workout) {
    navigation.navigate('WorkoutDetails', { workout });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 80 }}>
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.iconCircle}><MaterialIcons name="chevron-left" size={20} color="#0F172A"/></TouchableOpacity>
        <Text style={styles.topTitle}>Workouts</Text>
        <TouchableOpacity style={styles.iconCircle}><MaterialIcons name="more-vert" size={20} color="#0F172A"/></TouchableOpacity>
      </View>

      <PromoCard title={`Flat 50%\nDiscount`} subtitle={'Shape your body with\npump house'} image={image1} />

      <View style={styles.centerBlock}>
        <Text style={styles.unlockTitle}>Unlock Unlimited Access</Text>
        <Text style={styles.unlockSubtitle}>Activate this exercise so you can practice with your friends</Text>
      </View>

      <SegmentedControl options={[{ label: 'Yearly', value: 'yearly' }, { label: 'Monthly', value: 'monthly' }]} value={billing} onChange={setBilling} />

      <PricingCard title={'Basic'} price={'$119.00'} periodText={'/Year'} monthlyText={'$9.99 /Month billed annually'} primary={false} />
      <PricingCard title={'Pro'} price={'$239.00'} periodText={'/Year'} monthlyText={'$19.99 /Month billed annually'} primary={true} />

      <TouchableOpacity style={styles.paymentButton}><Text style={styles.paymentText}>Payment</Text></TouchableOpacity>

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
        contentContainerStyle={{ paddingBottom: 80 }}
      />
        </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18, paddingTop: 10, paddingBottom: 6 },
  iconCircle: { width: 56, height: 56, borderRadius: 28, borderWidth: 1, borderColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' },
  topTitle: { position: 'absolute', left: 0, right: 0, textAlign: 'center', fontWeight: '800', fontSize: 18, color: '#0F172A' },
  centerBlock: { alignItems: 'center', marginTop: 18, marginHorizontal: 24 },
  unlockTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  unlockSubtitle: { color: '#94A3B8', textAlign: 'center', marginTop: 10 },
  paymentButton: { marginHorizontal: 24, marginTop: 22, backgroundColor: '#FB7185', paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  paymentText: { color: '#fff', fontWeight: '800', fontSize: 16 },
});

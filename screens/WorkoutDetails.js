import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function WorkoutDetails({ route, navigation }) {
  const { workout } = route.params;
  const [started, setStarted] = useState(false);
  const [remaining, setRemaining] = useState(0);

  // sample target: 4 hours 24 minutes 1 second from now (matches screenshot feel)
  useEffect(() => {
    const target = Date.now() + (4 * 3600 + 24 * 60 + 1) * 1000;
    function tick() {
      const diff = Math.max(0, Math.floor((target - Date.now()) / 1000));
      setRemaining(diff);
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  function formatSeconds(s) {
    const hh = String(Math.floor(s / 3600)).padStart(2, '0');
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.topArea}>
        <TouchableOpacity style={styles.backCircle} onPress={() => navigation.goBack()}>
          <MaterialIcons name="chevron-left" size={20} color="#0F172A" />
        </TouchableOpacity>
        <Image source={workout.image} style={styles.portrait} />

        <View style={styles.chipsRow}>
          <View style={styles.pill}><Text style={styles.pillText}>Easy</Text></View>
          <View style={styles.pill}><Text style={styles.pillText}>{workout.duration}</Text></View>
        </View>

        <Text style={styles.headerTitle}>Start Exercising</Text>
        <Text style={styles.headerSubtitle}>Regular exercise is one of the best things</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.smallLabel}>Starting in</Text>
        <Text style={styles.countdown}>{formatSeconds(remaining)}</Text>

        <View style={styles.avatarsRow}>
          <View style={[styles.avatar, { backgroundColor: '#FDBA74' }]} />
          <View style={[styles.avatar, { backgroundColor: '#60A5FA', marginLeft: -12 }]} />
          <View style={[styles.avatar, { backgroundColor: '#A78BFA', marginLeft: -12 }]} />
          <View style={[styles.avatar, { backgroundColor: '#F472B6', marginLeft: -12 }]} />
          <View style={[styles.moreCircle, { marginLeft: -8 }]}><Text style={styles.moreText}>6</Text></View>
        </View>

        <Text style={styles.participantText}>10 People Plan to Workout</Text>

        <TouchableOpacity style={styles.joinButton} onPress={() => setStarted(s => !s)}>
          <Text style={styles.joinText}>{started ? 'Completed' : 'Start Workout'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { 
    flex: 1,
     backgroundColor: '#FFF1F3'
     },
  topArea: {
     alignItems: 'center', 
     paddingTop: 28, 
     paddingBottom: 8 },
  backCircle: { position: 'absolute', left: 20, top: 40, width: 44, height: 44, borderRadius: 22, borderWidth: 1, borderColor: 'rgba(15,23,42,0.08)', alignItems: 'center', justifyContent: 'center' },
  portrait: { width: 160, height: 160, borderRadius: 80, borderWidth: 4, borderColor: '#FFF1F3', marginTop: 6 },
  chipsRow: { flexDirection: 'row', marginTop: 12 },
  pill: { backgroundColor: '#FFFFFF', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, marginHorizontal: 6, elevation: 1 },
  pillText: { fontWeight: '700', color: '#0F172A' },
  headerTitle: { marginTop: 12, fontSize: 22, fontWeight: '800', color: '#0F172A' },
  headerSubtitle: { marginTop: 8, color: '#64748B', fontSize: 16, textAlign: 'center', width: '85%' },

  card: { backgroundColor: '#FFFFFF', marginTop: 18, marginHorizontal: 16, borderRadius: 20, padding: 20, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
  smallLabel: { color: '#94A3B8', marginTop: 6 },
  countdown: { fontSize: 36, fontWeight: '800', marginTop: 8, color: '#0F172A' },
  avatarsRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: '#FFFFFF' },
  moreCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#FFE4EE', alignItems: 'center', justifyContent: 'center' },
  moreText: { color: '#0F172A', fontWeight: '700' },
  participantText: { marginTop: 14, color: '#6B7280', fontWeight: '600' },
  joinButton: { marginTop: 18, backgroundColor: '#F973A6', paddingVertical: 16, paddingHorizontal: 42, borderRadius: 28, width: '85%', alignItems: 'center' },
  joinText: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
});

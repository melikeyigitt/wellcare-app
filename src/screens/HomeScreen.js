import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { C, FONTS } from '../styles';
import { Card, SectionLabel } from '../components/Shared';
import { BottomNav } from '../components/BottomNav';

export const HomeScreen = ({ route, navigation }) => {
  const { data, updateData } = route.params;
  const [saved, setSaved] = useState(false);
  
  const hours = new Date().getHours();
  const greeting = hours < 12 ? "Good morning" : hours < 17 ? "Good afternoon" : "Good evening";
  
  const moods = [
    { icon: "😔", label: "Low",    score: 1 },
    { icon: "😕", label: "Meh",    score: 2 },
    { icon: "😌", label: "Okay",   score: 3 },
    { icon: "🙂", label: "Good",   score: 4 },
    { icon: "😄", label: "Great",  score: 5 },
  ];
  const energies = [
    { icon: "🪫", label: "Drained", score: 1 },
    { icon: "😴", label: "Low",     score: 2 },
    { icon: "⚡", label: "Medium",  score: 3 },
    { icon: "🔋", label: "High",    score: 4 },
    { icon: "🚀", label: "Fired",   score: 5 },
  ];

  const handleSave = () => {
    if (!data.todayMood) return;
    const today = new Date().toISOString().split("T")[0];
    const newLog = {
      date: today,
      mood: data.todayMood,
      energy: data.todayEnergy || 3,
    };
    updateData({
      moodLogs: [...(data.moodLogs || []).filter(l => l.date !== today), newLog],
      streak: (data.streak || 0) + 1,
      todayLogged: true,
    });
    setSaved(true);
  };

  const nav = (screen) => navigation.replace(screen, { data, updateData });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[C.darkMid, C.darkBg]}
        style={styles.header}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
      >
        <Text style={styles.greeting}>{greeting} ✦</Text>
        <Text style={styles.name}>{data.name || "Melike"}</Text>
        <View style={styles.streakBadge}>
          <Text style={styles.streakText}>🔥 {data.streak || 0} day streak</Text>
        </View>
        <View style={styles.curve} />
      </LinearGradient>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        {saved || data.todayLogged ? (
          <Card style={styles.loggedCard}>
            <Text style={styles.loggedIcon}>✅</Text>
            <Text style={styles.loggedTitle}>Check-in complete!</Text>
            <Text style={styles.loggedSub}>Your mood has been logged. Keep the streak going tomorrow!</Text>
          </Card>
        ) : (
          <>
            <SectionLabel>Daily check-in</SectionLabel>
            <Card style={styles.moodCard}>
              <Text style={styles.question}>How are you feeling right now?</Text>
              <View style={styles.row}>
                {moods.map(m => {
                  const isSelected = data.todayMood === m.score;
                  return (
                    <TouchableOpacity 
                      key={m.score} 
                      onPress={() => updateData({ todayMood: m.score })}
                      style={[styles.moodBtn, isSelected && styles.moodBtnSelected]}
                    >
                      <Text style={{fontSize: 22}}>{m.icon}</Text>
                      <Text style={[styles.moodLabel, isSelected && styles.moodLabelSel]}>{m.label}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </Card>

            <LinearGradient colors={[C.darkMid, C.teal]} style={styles.energyCard} start={{x:0,y:0}} end={{x:1,y:1}}>
              <Text style={styles.energyLabel}>ENERGY LEVEL</Text>
              <View style={styles.row}>
                {energies.map(e => {
                  const isE = data.todayEnergy === e.score;
                  return (
                    <TouchableOpacity 
                      key={e.score} 
                      onPress={() => updateData({ todayEnergy: e.score })}
                      style={[styles.energyBtn, isE && styles.energyBtnSel]}
                    >
                      <Text style={{fontSize: 16}}>{e.icon}</Text>
                      <Text style={styles.energyIconLabel}>{e.label}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </LinearGradient>

            <TouchableOpacity 
              onPress={handleSave} 
              activeOpacity={data.todayMood ? 0.7 : 1}
              style={[styles.saveBtn, !data.todayMood && styles.saveBtnDisabled]}
            >
              <Text style={[styles.saveBtnText, !data.todayMood && styles.saveBtnTextDisabled]}>
                {data.todayMood ? "Save check-in" : "Select your mood first"}
              </Text>
            </TouchableOpacity>
          </>
        )}

        <SectionLabel style={{marginTop: 4}}>Quick access</SectionLabel>
        {[
          { icon: "🎯", bg: C.lavenderBg, title: "Today's micro goal", sub: data.todayGoal || "No goal set — tap to add one", screen: "Goals" },
          { icon: "📖", bg: C.sageBg,     title: "Wellbeing tip",      sub: "Sleep & recovery · NICE", screen: "Learn" },
          { icon: "📈", bg: C.tealBg,     title: "Your progress",      sub: `${(data.moodLogs || []).length} entries logged`, screen: "Progress" },
        ].map(({ icon, bg, title, sub, screen }) => (
          <Card key={title} onPress={() => nav(screen)} style={styles.quickCard}>
            <View style={[styles.quickIconBg, { backgroundColor: bg }]}>
              <Text style={{fontSize: 20}}>{icon}</Text>
            </View>
            <View style={{flex: 1}}>
              <Text style={styles.quickTitle}>{title}</Text>
              <Text style={styles.quickSub}>{sub}</Text>
            </View>
            <Text style={{color: C.textSoft, fontSize: 18}}>›</Text>
          </Card>
        ))}
      </ScrollView>

      <BottomNav active="home" onNavigate={nav} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 48,
    position: 'relative',
    overflow: 'hidden'
  },
  greeting: { fontSize: 11, fontWeight: '600', color: "rgba(255,255,255,0.5)", letterSpacing: 0.8, marginBottom: 4 },
  name: { fontFamily: FONTS.serif, fontSize: 24, fontWeight: "400", color: C.white, marginBottom: 16 },
  streakBadge: {
    backgroundColor: "rgba(255,255,255,0.12)",
    alignSelf: 'flex-start',
    paddingVertical: 7, paddingHorizontal: 14,
    borderRadius: 100,
  },
  streakText: { fontSize: 13, fontWeight: "600", color: C.white },
  curve: {
    position: "absolute", bottom: -48, left: -24, right: -24,
    height: 80, backgroundColor: C.bg, borderRadius: 100,
  },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: 20, paddingTop: 30, paddingBottom: 100 },
  loggedCard: { padding: 24, marginBottom: 16, alignItems: 'center' },
  loggedIcon: { fontSize: 48, marginBottom: 12 },
  loggedTitle: { fontFamily: FONTS.serif, fontSize: 20, color: C.text, marginBottom: 6 },
  loggedSub: { fontSize: 13, color: C.textSoft, textAlign: 'center' },
  moodCard: { padding: 20, marginBottom: 14 },
  question: { fontFamily: FONTS.serif, fontSize: 17, color: C.text, marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 6 },
  moodBtn: {
    flex: 1, aspectRatio: 1, borderRadius: 14, backgroundColor: C.bg,
    borderWidth: 2, borderColor: "transparent",
    alignItems: 'center', justifyContent: 'center', gap: 4
  },
  moodBtnSelected: { backgroundColor: C.tealBg, borderColor: C.teal },
  moodLabel: { fontSize: 9, fontWeight: '600', color: C.textSoft, fontFamily: FONTS.sans },
  moodLabelSel: { color: C.tealDark },
  energyCard: { borderRadius: 18, padding: 20, marginBottom: 14 },
  energyLabel: { fontSize: 11, color: "rgba(255,255,255,0.6)", fontWeight: '600', letterSpacing: 0.8, marginBottom: 8 },
  energyBtn: {
    flex: 1, paddingVertical: 8, paddingHorizontal: 4, borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.08)", borderWidth: 1.5, borderColor: "transparent",
    alignItems: 'center', gap: 3
  },
  energyBtnSel: { backgroundColor: "rgba(255,255,255,0.25)", borderColor: "rgba(255,255,255,0.6)" },
  energyIconLabel: { fontSize: 8, fontWeight: '600', color: "rgba(255,255,255,0.7)", fontFamily: FONTS.sans },
  saveBtn: {
    width: "100%", paddingVertical: 16, backgroundColor: C.teal,
    borderRadius: 18, alignItems: 'center', marginBottom: 20,
    elevation: 4, shadowColor: C.teal, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 24
  },
  saveBtnDisabled: { backgroundColor: "rgba(61,191,184,0.25)", elevation: 0, shadowOpacity: 0 },
  saveBtnText: { color: C.white, fontFamily: FONTS.sans, fontSize: 15, fontWeight: "600" },
  saveBtnTextDisabled: { color: C.textSoft },
  quickCard: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 14, marginBottom: 10 },
  quickIconBg: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  quickTitle: { fontSize: 14, fontWeight: '600', color: C.text },
  quickSub: { fontSize: 12, color: C.textSoft, marginTop: 2 }
});

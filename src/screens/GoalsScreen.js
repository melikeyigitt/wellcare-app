import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { C, FONTS } from '../styles';
import { Card, SectionLabel } from '../components/Shared';
import { BottomNav } from '../components/BottomNav';

export const GoalsScreen = ({ route, navigation }) => {
  const { data, updateData } = route.params;
  const [customGoal, setCustomGoal] = useState("");
  const [showInput, setShowInput] = useState(false);

  const nav = (screen) => navigation.replace(screen, { data, updateData });

  const suggestions = [
    { icon: "🚶", bg: "rgba(168,230,227,0.25)", text: "Go for a 10 minute walk", sub: "Movement · 10 min" },
    { icon: "📞", bg: "rgba(249,212,204,0.4)",  text: "Call a friend or family member", sub: "Connection · 15 min" },
    { icon: "🧘", bg: "rgba(196,181,244,0.25)", text: "5 minutes of breathing exercises", sub: "Mindfulness · 5 min" },
    { icon: "💧", bg: "rgba(168,197,160,0.3)",  text: "Drink 8 glasses of water", sub: "Hydration · All day" },
    { icon: "📖", bg: "rgba(255,241,118,0.3)",  text: "Read for 15 minutes", sub: "Mental wellness · 15 min" },
    { icon: "🌿", bg: "rgba(168,197,160,0.25)", text: "Go outside and get fresh air", sub: "Nature · 10 min" },
  ];

  const setGoal = (text) => {
    updateData({ todayGoal: text, goalDone: false });
    setShowInput(false);
    setCustomGoal("");
  };

  const completeGoal = () => updateData({ goalDone: true, completedGoals: (data.completedGoals || 0) + 1 });

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#3A2E6E", "#6B58BE"]}
        style={styles.header}
        start={{x:0, y:0}} end={{x:1, y:1}}
      >
        <Text style={styles.headerEyebrow}>DAILY FOCUS</Text>
        <Text style={styles.title}>Micro Goals</Text>
        <Text style={styles.subtitle}>{data.completedGoals || 0} goal{(data.completedGoals !== 1) ? "s" : ""} completed in total</Text>
      </LinearGradient>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        {data.todayGoal ? (
          <Card style={[styles.todayCard, { borderLeftColor: C.lavenderDark, borderLeftWidth: 4 }]}>
            <Text style={styles.cardEyebrow}>TODAY'S GOAL</Text>
            <Text style={styles.goalText}>{data.todayGoal}</Text>
            {data.goalDone ? (
              <View style={styles.doneRow}>
                <View style={styles.checkCircleFill}><Text style={styles.checkText}>✓</Text></View>
                <Text style={styles.doneText}>Goal completed! 🎉</Text>
              </View>
            ) : (
              <View style={styles.actionsRow}>
                <TouchableOpacity onPress={completeGoal} style={styles.completeBtn}>
                  <View style={styles.checkCircleOutline}><Text style={styles.checkOutlineText}>✓</Text></View>
                  <Text style={styles.completeBtnText}>Mark as complete</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => updateData({ todayGoal: null, goalDone: false })} style={styles.changeBtn}>
                  <Text style={styles.changeBtnText}>Change</Text>
                </TouchableOpacity>
              </View>
            )}
          </Card>
        ) : (
          <Card style={styles.emptyCard}>
            <Text style={{fontSize: 32, marginBottom: 8}}>🎯</Text>
            <Text style={styles.emptyTitle}>No goal set today</Text>
            <Text style={styles.emptySub}>Pick one below or add your own</Text>
          </Card>
        )}

        {showInput ? (
          <Card style={styles.inputCard}>
            <TextInput
              value={customGoal}
              onChangeText={setCustomGoal}
              placeholder="Type your own goal..."
              style={styles.input}
              onSubmitEditing={() => customGoal && setGoal(customGoal)}
              autoFocus
              returnKeyType="done"
            />
            <View style={styles.inputActionRow}>
              <TouchableOpacity onPress={() => customGoal && setGoal(customGoal)} style={styles.setGoalBtn}>
                <Text style={styles.setGoalBtnText}>Set goal</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowInput(false)} style={styles.cancelBtn}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </Card>
        ) : (
          <TouchableOpacity onPress={() => setShowInput(true)} style={styles.writeCustomBtn}>
            <Text style={styles.writeCustomText}>+ Write your own goal</Text>
          </TouchableOpacity>
        )}

        <SectionLabel>Suggested goals</SectionLabel>
        {suggestions.map((s, i) => {
          const isSelected = data.todayGoal === s.text && !data.goalDone;
          return (
            <Card key={i} onPress={() => (!data.todayGoal || data.goalDone) ? setGoal(s.text) : null} style={[styles.suggestionCard, isSelected && { opacity: 0.5 }]}>
              <View style={[styles.suggestionIconBg, { backgroundColor: s.bg }]}>
                <Text style={{fontSize: 18}}>{s.icon}</Text>
              </View>
              <View style={{flex: 1}}>
                <Text style={styles.suggestionTitle}>{s.text}</Text>
                <Text style={styles.suggestionSub}>{s.sub}</Text>
              </View>
              <View style={styles.addBtn}>
                 <Text style={styles.addBtnText}>+</Text>
              </View>
            </Card>
          );
        })}
      </ScrollView>

      <BottomNav active="goals" onNavigate={nav} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { paddingHorizontal: 22, paddingTop: 52, paddingBottom: 28 },
  headerEyebrow: { fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: 1, fontWeight: '700', marginBottom: 6 },
  title: { fontFamily: FONTS.serif, fontSize: 26, color: C.white, fontWeight: "400", marginBottom: 4 },
  subtitle: { fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: '300' },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 100 },
  todayCard: { padding: 20, marginBottom: 18 },
  cardEyebrow: { fontSize: 10, fontWeight: '700', letterSpacing: 1, color: C.lavenderDark, marginBottom: 8 },
  goalText: { fontSize: 15, fontWeight: '500', color: C.text, marginBottom: 14, lineHeight: 21 },
  doneRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  checkCircleFill: { width: 28, height: 28, borderRadius: 14, backgroundColor: C.teal, alignItems: 'center', justifyContent: 'center' },
  checkText: { color: C.white, fontSize: 14, fontWeight: '700' },
  doneText: { fontSize: 14, fontWeight: '600', color: C.tealDark },
  actionsRow: { flexDirection: 'row', gap: 8 },
  completeBtn: { 
    flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 10, paddingHorizontal: 16,
    backgroundColor: C.lavenderBg, borderRadius: 12
  },
  checkCircleOutline: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: C.lavenderDark, alignItems: 'center', justifyContent: 'center' },
  checkOutlineText: { fontSize: 11, color: C.lavenderDark, fontWeight: '700' },
  completeBtnText: { fontSize: 13, fontWeight: '600', color: C.lavenderDark, fontFamily: FONTS.sans },
  changeBtn: { paddingVertical: 10, paddingHorizontal: 14, backgroundColor: C.bg, borderRadius: 12, justifyContent: 'center' },
  changeBtnText: { fontSize: 12, color: C.textSoft, fontFamily: FONTS.sans },
  emptyCard: { padding: 20, marginBottom: 18, alignItems: 'center', borderWidth: 2, borderColor: C.lavender, borderStyle: 'dashed' },
  emptyTitle: { fontFamily: FONTS.serif, fontSize: 16, color: C.text, marginBottom: 6 },
  emptySub: { fontSize: 13, color: C.textSoft, fontWeight: '300' },
  inputCard: { padding: 16, marginBottom: 14 },
  input: {
    width: "100%", paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12,
    borderWidth: 1.5, borderColor: C.lavender, fontFamily: FONTS.sans,
    fontSize: 14, color: C.text, backgroundColor: C.bg, marginBottom: 10
  },
  inputActionRow: { flexDirection: 'row', gap: 8 },
  setGoalBtn: { flex: 1, padding: 11, backgroundColor: C.lavenderDark, borderRadius: 12, alignItems: 'center' },
  setGoalBtnText: { color: C.white, fontFamily: FONTS.sans, fontSize: 13, fontWeight: '600' },
  cancelBtn: { paddingVertical: 11, paddingHorizontal: 16, backgroundColor: C.bg, borderRadius: 12, alignItems: 'center' },
  cancelBtnText: { color: C.textSoft, fontFamily: FONTS.sans, fontSize: 13 },
  writeCustomBtn: {
    width: "100%", padding: 13, backgroundColor: C.lavenderBg,
    borderWidth: 1.5, borderColor: C.lavender, borderStyle: 'dashed',
    borderRadius: 14, alignItems: 'center', marginBottom: 16
  },
  writeCustomText: { color: C.lavenderDark, fontFamily: FONTS.sans, fontSize: 13, fontWeight: '600' },
  suggestionCard: { paddingVertical: 14, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  suggestionIconBg: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  suggestionTitle: { fontSize: 13, fontWeight: '500', color: C.text },
  suggestionSub: { fontSize: 11, color: C.textSoft, marginTop: 2 },
  addBtn: { width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, borderColor: C.textSoft, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
  addBtnText: { fontSize: 16, color: C.textSoft, includeFontPadding: false }
});

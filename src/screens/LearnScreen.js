import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { C, FONTS } from '../styles';
import { Card } from '../components/Shared';
import { BottomNav } from '../components/BottomNav';

export const LearnScreen = ({ route, navigation }) => {
  const { data, updateData } = route.params;
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);

  const tips = [
    {
      icon: "🌙", category: "Sleep", tag: "NICE GUIDELINES",
      colors: [C.darkMid, C.teal], catColor: C.tealDark,
      title: "A consistent sleep schedule improves mood stability",
      body: "Going to bed and waking at the same time each day regulates your circadian rhythm. This can significantly reduce anxiety levels and improve emotional regulation throughout the day.",
    },
    {
      icon: "🌿", category: "Stress", tag: "NHS",
      colors: ["#3A2E6E", "#6B58BE"], catColor: C.lavenderDark,
      title: "Mindful breathing activates your rest response",
      body: "Slow, deep breathing triggers the parasympathetic nervous system — your body's 'rest and digest' mode. Even 5 minutes of deep breathing can reduce cortisol levels measurably.",
    },
    {
      icon: "🚶", category: "Movement", tag: "NICE GUIDELINES",
      colors: ["#4A6340", "#A8C5A0"], catColor: "#5A7A50",
      title: "Even light movement boosts mood significantly",
      body: "A 10-minute walk outdoors can improve mood and self-esteem. Regular physical activity is linked to a 30% lower risk of depression according to NHS guidance.",
    },
    {
      icon: "💧", category: "Wellness", tag: "NHS",
      colors: ["#2A4E6A", "#5BA8D4"], catColor: "#2A6A8A",
      title: "Hydration directly affects your mood and energy",
      body: "Even mild dehydration (1-2% body weight) can impair concentration, increase fatigue, and worsen mood. Aim for 6-8 glasses of water per day as recommended by NHS guidelines.",
    },
    {
      icon: "🤝", category: "Connection", tag: "NHS",
      colors: ["#6A3A2A", "#D48A5B"], catColor: "#7A4A2A",
      title: "Social connection is a fundamental wellbeing need",
      body: "Feeling connected to others helps protect against depression and anxiety. Even brief positive interactions — a call, a message — can measurably lift mood and reduce loneliness.",
    },
    {
      icon: "📝", category: "Mood", tag: "NICE GUIDELINES",
      colors: ["#5A2A4A", "#C46A9A"], catColor: "#8A3A7A",
      title: "Journalling helps process and understand emotions",
      body: "Writing about your thoughts and feelings for just 15 minutes a day can help reduce stress and improve emotional clarity. Mood tracking is a form of structured journalling.",
    },
  ];

  const categories = ["All", "Sleep", "Stress", "Movement", "Wellness", "Connection", "Mood"];
  const filtered = filter === "All" ? tips : tips.filter(t => t.category === filter);
  
  const nav = (screen) => navigation.replace(screen, { data, updateData });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Learn & Explore</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs} contentContainerStyle={{paddingBottom: 2}}>
          {categories.map(cat => (
            <TouchableOpacity key={cat} onPress={() => setFilter(cat)} style={[styles.tabBtn, filter === cat && styles.tabBtnActive]}>
              <Text style={[styles.tabText, filter === cat && styles.tabTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        {filtered.map((tip, i) => (
          <Card key={i} onPress={() => setExpanded(expanded === i ? null : i)} style={styles.tipCard}>
            <LinearGradient
              colors={tip.colors}
              style={styles.tipBanner}
              start={{x:0, y:0}} end={{x:1, y:1}}
            >
              <Text style={{fontSize: 30}}>{tip.icon}</Text>
              <View style={styles.tagBadge}>
                <Text style={styles.tagText}>{tip.tag}</Text>
              </View>
            </LinearGradient>
            <View style={styles.tipContent}>
              <Text style={[styles.tipCat, {color: tip.catColor}]}>{tip.category}</Text>
              <Text style={[styles.tipTitle, expanded === i && {marginBottom: 10}]}>{tip.title}</Text>
              {expanded === i && (
                <Text style={styles.tipBody}>{tip.body}</Text>
              )}
              <Text style={styles.expandHint}>
                {expanded === i ? "Tap to collapse ▲" : "Tap to read more ▼"}
              </Text>
            </View>
          </Card>
        ))}
      </ScrollView>

      <BottomNav active="learn" onNavigate={nav} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { 
    backgroundColor: C.card, paddingHorizontal: 22, paddingTop: 52, paddingBottom: 18,
    elevation: 4, shadowColor: C.text, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 12
  },
  title: { fontFamily: FONTS.serif, fontSize: 26, fontWeight: "400", marginBottom: 14, color: C.text },
  tabs: { flexDirection: 'row' },
  tabBtn: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 100, backgroundColor: C.bg, marginRight: 7 },
  tabBtnActive: { backgroundColor: C.teal },
  tabText: { fontSize: 12, fontWeight: '600', color: C.textSoft, fontFamily: FONTS.sans },
  tabTextActive: { color: C.white },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: 18, paddingTop: 18, paddingBottom: 100 },
  tipCard: { overflow: 'hidden', marginBottom: 14 },
  tipBanner: { height: 68, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  tagBadge: { backgroundColor: "rgba(0,0,0,0.2)", paddingVertical: 3, paddingHorizontal: 8, borderRadius: 6 },
  tagText: { fontSize: 9, fontWeight: '700', letterSpacing: 0.8, color: "rgba(255,255,255,0.9)" },
  tipContent: { paddingVertical: 14, paddingHorizontal: 16 },
  tipCat: { fontSize: 10, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 },
  tipTitle: { fontSize: 14, fontWeight: '600', color: C.text, lineHeight: 19 },
  tipBody: { fontSize: 12, color: C.textMid, lineHeight: 19, fontWeight: '300' },
  expandHint: { marginTop: 8, fontSize: 11, color: C.textSoft, fontWeight: '500' }
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { LinearGradient } from 'expo-linear-gradient';
import { C, FONTS } from '../styles';
import { Card, SectionLabel } from '../components/Shared';
import { BottomNav } from '../components/BottomNav';

const screenWidth = Dimensions.get("window").width;

export const ProgressScreen = ({ route, navigation }) => {
  const { data, updateData } = route.params;
  const [range, setRange] = useState("7");
  const logs = data.moodLogs || [];

  const nav = (screen) => navigation.replace(screen, { data, updateData });

  const chartData = (type) => {
    const days = parseInt(range);
    const today = new Date();
    const pts = [];
    const labels = [];
    
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split("T")[0];
      const log = logs.find(l => l.date === key);
      pts.push(log ? (type === "mood" ? log.mood : log.energy) : null);
      
      if (days <= 7 || i % Math.ceil(days / 7) === 0) {
        labels.push(i === 0 ? "Today" : d.toLocaleDateString("en-GB", { weekday: "short" }));
      } else {
        labels.push(""); 
      }
    }
    
    // Filter out nulls for basic line chart (react-native-chart-kit doesn't handle null well without custom logic, so we clean it)
    // For MVP we just pass values we have. If empty, mock it to avoid crash
    return {
      labels: labels,
      datasets: [{
        data: pts.every(p => p === null) ? pts.map(() => 1) : pts.map(p => p === null ? 0 : p)
      }]
    };
  };

  const MiniChart = ({ type, color }) => {
    const chart = chartData(type);
    
    // Check if we have real data (not all 0s from fallback)
    const hasData = chart.datasets[0].data.some(d => d > 0) && logs.length > 1;

    if (!hasData) {
      return (
        <View style={{ height: 80, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ color: C.textSoft, fontSize: 12 }}>Log more days to see your chart</Text>
        </View>
      );
    }

    return (
      <LineChart
        data={chart}
        width={screenWidth - 76} 
        height={100}
        withInnerLines={false}
        withOuterLines={false}
        withVerticalLabels={true}
        withHorizontalLabels={false}
        chartConfig={{
          backgroundColor: C.card,
          backgroundGradientFrom: C.card,
          backgroundGradientTo: C.card,
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(${color === C.teal ? "61, 191, 184" : "155, 137, 224"}, ${opacity})`,
          labelColor: (opacity = 1) => C.textSoft,
          style: { borderRadius: 16 },
          propsForDots: { r: "4", strokeWidth: "2", stroke: color }
        }}
        bezier
        style={{ marginVertical: 8, marginLeft: -10 }}
      />
    );
  };

  const avg = (type) => {
    if (!logs.length) return "–";
    const vals = logs.map(l => type === "mood" ? l.mood : l.energy).filter(Boolean);
    return vals.length ? (vals.reduce((a,b) => a+b,0) / vals.length).toFixed(1) : "–";
  };

  const weekDots = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().split("T")[0];
    const found = logs.find(l => l.date === key);
    return { key, logged: !!found, isToday: i === 6 };
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your progress</Text>
        <Text style={styles.subtitle}>Mood & energy trends</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs}>
          {[["7","7 days"],["14","14 days"],["30","30 days"]].map(([val, label]) => (
            <TouchableOpacity key={val} onPress={() => setRange(val)} style={[styles.tabBtn, range === val && styles.tabBtnActive]}>
              <Text style={[styles.tabText, range === val && styles.tabTextActive]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        {/* Streak card */}
        <LinearGradient
          colors={["#F4A98A", "#F9D4CC"]}
          style={styles.streakCard}
          start={{x:0, y:0}} end={{x:1, y:1}}
        >
          <Text style={{fontSize: 40, marginRight: 16}}>🔥</Text>
          <View style={{flex: 1}}>
            <Text style={styles.streakNum}>{data.streak || 0} day{data.streak !== 1 ? "s" : ""}</Text>
            <Text style={styles.streakLabel}>Current streak</Text>
            <View style={{flexDirection: 'row', gap: 5}}>
              {weekDots.map((dot, i) => (
                <View key={i} style={[
                  styles.dot, 
                  { backgroundColor: dot.logged ? "#F4A98A" : dot.isToday ? "transparent" : "rgba(120,70,40,0.12)" },
                  dot.isToday && !dot.logged && { borderWidth: 1.5, borderColor: "#F4A98A" }
                ]}/>
              ))}
            </View>
          </View>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: "Avg Mood", val: avg("mood"), icon: "😊" },
            { label: "Avg Energy", val: avg("energy"), icon: "⚡" },
            { label: "Days Logged", val: logs.length, icon: "📅" },
          ].map(s => (
            <Card key={s.label} style={styles.statCard}>
              <Text style={{fontSize: 20, marginBottom: 4}}>{s.icon}</Text>
              <Text style={styles.statVal}>{s.val}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </Card>
          ))}
        </View>

        {/* Charts */}
        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Mood over {range} days</Text>
          <MiniChart type="mood" color={C.teal} />
        </Card>

        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Energy over {range} days</Text>
          <MiniChart type="energy" color={C.lavenderDark} />
        </Card>

        {/* Recent logs */}
        {logs.length > 0 && (
          <>
            <SectionLabel>Recent entries</SectionLabel>
            {[...logs].reverse().slice(0, 5).map((log, i) => {
              const moodEmojis = ["","😔","😕","😌","🙂","😄"];
              const energyEmojis = ["","🪫","😴","⚡","🔋","🚀"];
              return (
                <Card key={i} style={styles.logItem}>
                  <Text style={styles.logDate}>
                    {new Date(log.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).toUpperCase()}
                  </Text>
                  <View style={{flexDirection: 'row', gap: 10}}>
                     <Text style={{fontSize: 22}}>{moodEmojis[log.mood]}</Text>
                     <Text style={{fontSize: 22}}>{energyEmojis[log.energy]}</Text>
                  </View>
                </Card>
              );
            })}
          </>
        )}
      </ScrollView>

      <BottomNav active="progress" onNavigate={nav} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { 
    backgroundColor: C.card, paddingHorizontal: 22, paddingTop: 52, paddingBottom: 20,
    elevation: 4, shadowColor: C.text, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 12
  },
  title: { fontFamily: FONTS.serif, fontSize: 26, fontWeight: "400", marginBottom: 4, color: C.text },
  subtitle: { fontSize: 13, color: C.textSoft },
  tabs: { flexDirection: 'row', marginTop: 14 },
  tabBtn: { paddingVertical: 7, paddingHorizontal: 16, borderRadius: 100, backgroundColor: C.bg, marginRight: 8 },
  tabBtnActive: { backgroundColor: C.teal },
  tabText: { fontSize: 12, fontWeight: '600', color: C.textSoft, fontFamily: FONTS.sans },
  tabTextActive: { color: C.white },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 100 },
  streakCard: {
    borderRadius: 18, paddingVertical: 18, paddingHorizontal: 20, flexDirection: 'row',
    alignItems: 'center', gap: 16, marginBottom: 14
  },
  streakNum: { fontFamily: FONTS.serif, fontSize: 26, color: "#7A3010" },
  streakLabel: { fontSize: 12, color: "#B05030", fontWeight: '500', marginBottom: 10 },
  dot: { flex: 1, height: 5, borderRadius: 3 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  statCard: { flex: 1, paddingVertical: 14, paddingHorizontal: 10, alignItems: 'center' },
  statVal: { fontFamily: FONTS.serif, fontSize: 22, fontWeight: "400", color: C.text },
  statLabel: { fontSize: 10, color: C.textSoft, fontWeight: '600', marginTop: 2 },
  chartCard: { padding: 18, marginBottom: 14 },
  chartTitle: { fontSize: 13, fontWeight: '600', color: C.textMid, marginBottom: 14 },
  logItem: { paddingVertical: 12, paddingHorizontal: 16, marginBottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  logDate: { fontSize: 10, fontWeight: '700', color: C.textSoft, letterSpacing: 0.6 },
});

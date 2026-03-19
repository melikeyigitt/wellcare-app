import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Switch, Alert } from 'react-native';
import { C, FONTS } from '../styles';
import { Card, SectionLabel } from '../components/Shared';
import { BottomNav } from '../components/BottomNav';
import { clearData } from '../store';

export const SettingsScreen = ({ route, navigation }) => {
  const { data, updateData } = route.params;
  const [notifOn, setNotifOn] = useState(data.notifOn ?? true);
  const [nameEdit, setNameEdit] = useState(false);
  const [nameVal, setNameVal] = useState(data.name || "Melike");

  const nav = (screen) => navigation.replace(screen, { data, updateData });

  const handleReset = () => {
    Alert.alert("Clear Data", "Are you sure you want to delete all your progress?", [
      { text: "Cancel", style: "cancel" },
      { text: "Reset", style: "destructive", onPress: async () => {
          await clearData();
          navigation.replace("Onboarding");
      }}
    ]);
  };

  const Row = ({ icon, label, children, danger }) => (
    <View style={styles.row}>
      <Text style={{ fontSize: 20, marginRight: 14 }}>{icon}</Text>
      <Text style={[styles.rowLabel, danger && { color: "#D05050" }]}>{label}</Text>
      {children}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <SectionLabel>Profile</SectionLabel>
        <Card style={styles.cardGroup}>
          <Row icon="👤" label="Display name">
            {nameEdit ? (
               <View style={styles.nameEditRow}>
                 <TextInput 
                   value={nameVal} 
                   onChangeText={setNameVal}
                   style={styles.nameInput}
                   autoFocus
                 />
                 <TouchableOpacity onPress={() => { updateData({ name: nameVal }); setNameEdit(false); }} style={styles.saveBtn}>
                   <Text style={styles.saveBtnText}>Save</Text>
                 </TouchableOpacity>
               </View>
            ) : (
               <TouchableOpacity onPress={() => setNameEdit(true)}>
                 <Text style={styles.nameVal}>{data.name || "Melike"}</Text>
               </TouchableOpacity>
            )}
          </Row>
          <Row icon="🔐" label="Account type">
            <View style={styles.accountBadge}>
              <Text style={styles.accountText}>{data.accountType || "Anonymous"}</Text>
            </View>
          </Row>
        </Card>

        <SectionLabel>Notifications</SectionLabel>
        <Card style={styles.cardGroup}>
          <Row icon="🔔" label="Daily reminders">
            <Switch 
              value={notifOn} 
              onValueChange={(val) => { setNotifOn(val); updateData({ notifOn: val }); }}
              trackColor={{ false: "#D0D8D7", true: C.teal }}
              thumbColor={C.white}
            />
          </Row>
          {notifOn && (
            <Row icon="🕐" label="Reminder time">
               {/* Simplified time picker placeholder for MVP */}
               <Text style={styles.timeVal}>{data.notifTime || "09:00"}</Text>
            </Row>
          )}
        </Card>

        <SectionLabel>About WellCare</SectionLabel>
        <Card style={styles.cardGroup}>
          <Row icon="📋" label="Sources & guidelines">
            <Text style={styles.linkText}>NICE · NHS ›</Text>
          </Row>
          <Row icon="🔒" label="Privacy policy">
            <Text style={styles.linkText}>View ›</Text>
          </Row>
          <Row icon="⚠️" label="Disclaimer">
             <Text style={styles.linkText}>View ›</Text>
          </Row>
          <Row icon="ℹ️" label="Version">
             <Text style={styles.linkText}>1.0.0</Text>
          </Row>
        </Card>

        <View style={styles.disclaimerBox}>
          <Text style={styles.disclaimerTitle}>⚠️ IMPORTANT DISCLAIMER</Text>
          <Text style={styles.disclaimerBody}>
            WellCare is a wellbeing tracking tool and is not a substitute for professional medical advice, diagnosis, or treatment. If you are experiencing a mental health crisis, please contact your GP or call 999.
          </Text>
        </View>

        <SectionLabel>Data</SectionLabel>
        <Card style={styles.cardGroup}>
           <Row icon="🗑️" label="Clear all data" danger>
             <TouchableOpacity onPress={handleReset} style={styles.resetBtn}>
               <Text style={styles.resetText}>Reset</Text>
             </TouchableOpacity>
           </Row>
        </Card>
      </ScrollView>

      <BottomNav active="settings" onNavigate={nav} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { 
    backgroundColor: C.card, paddingHorizontal: 22, paddingTop: 52, paddingBottom: 20,
    elevation: 4, shadowColor: C.text, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 12
  },
  title: { fontFamily: FONTS.serif, fontSize: 26, fontWeight: "400", color: C.text },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 100 },
  cardGroup: { paddingHorizontal: 16, paddingBottom: 4, marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "rgba(0,0,0,0.05)" },
  rowLabel: { flex: 1, fontSize: 14, fontWeight: '500', color: C.text },
  nameEditRow: { flexDirection: 'row', gap: 6 },
  nameInput: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8, borderWidth: 1, borderColor: C.teal, fontFamily: FONTS.sans, fontSize: 13, width: 90 },
  saveBtn: { paddingVertical: 6, paddingHorizontal: 12, backgroundColor: C.teal, borderRadius: 8 },
  saveBtnText: { color: C.white, fontFamily: FONTS.sans, fontSize: 12 },
  nameVal: { fontSize: 13, color: C.teal, fontWeight: '600', fontFamily: FONTS.sans },
  accountBadge: { backgroundColor: C.bg, paddingVertical: 4, paddingHorizontal: 10, borderRadius: 8 },
  accountText: { fontSize: 12, color: C.textSoft, fontWeight: '500' },
  timeVal: { fontFamily: FONTS.sans, fontSize: 13, color: C.text },
  linkText: { fontSize: 12, color: C.textSoft },
  disclaimerBox: { backgroundColor: "rgba(61,191,184,0.08)", borderRadius: 14, paddingVertical: 14, paddingHorizontal: 16, marginBottom: 16, borderWidth: 1, borderColor: C.tealBg },
  disclaimerTitle: { fontSize: 11, fontWeight: '700', color: C.tealDark, marginBottom: 6, letterSpacing: 0.6 },
  disclaimerBody: { fontSize: 12, color: C.textMid, lineHeight: 19, fontWeight: '300' },
  resetBtn: { paddingVertical: 6, paddingHorizontal: 14, backgroundColor: "rgba(208,80,80,0.1)", borderRadius: 10 },
  resetText: { color: "#D05050", fontFamily: FONTS.sans, fontSize: 12, fontWeight: '600' }
});

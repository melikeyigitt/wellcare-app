import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { C, FONTS } from '../styles';

export const BottomNav = ({ active, onNavigate }) => {
  const items = [
    { id: "home",     icon: "🏠", label: "Home"     },
    { id: "progress", icon: "📈", label: "Progress" },
    { id: "goals",    icon: "🎯", label: "Goals"    },
    { id: "learn",    icon: "📚", label: "Learn"    },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];
  return (
    <View style={styles.container}>
      {items.map(it => {
        const isActive = active === it.id;
        return (
          <TouchableOpacity 
            key={it.id} 
            onPress={() => onNavigate(it.id)} 
            style={styles.btn}
            activeOpacity={0.6}
          >
            <Text style={[styles.icon, isActive && styles.iconActive]}>{it.icon}</Text>
            <Text style={[styles.label, isActive && styles.labelActive]}>{it.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 72,
    backgroundColor: C.card,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingBottom: 8,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.06)",
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  btn: {
    flex: 1,
    alignItems: "center",
    paddingTop: 10,
  },
  icon: {
    fontSize: 20,
    lineHeight: 24,
  },
  iconActive: {
    textShadowColor: `${C.teal}88`,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
  label: {
    fontSize: 9,
    fontWeight: "700",
    fontFamily: FONTS.sans,
    color: C.textSoft,
    marginTop: 3,
  },
  labelActive: {
    color: C.teal,
  }
});

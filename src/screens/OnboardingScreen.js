import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { C, FONTS } from '../styles';

export const OnboardingScreen = ({ navigation }) => {
  const [step, setStep] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [step]);

  const slides = [
    {
      emoji: "🌟",
      headline: "Your daily space to feel better",
      sub: "Track moods, set small goals, and build habits that actually stick.",
    },
    {
      emoji: "📈",
      headline: "See your patterns over time",
      sub: "Beautiful charts show your mood and energy trends, helping you spot what helps.",
    },
    {
      emoji: "🎯",
      headline: "Small goals, big changes",
      sub: "Set one micro goal a day. Built on NICE & NHS guidelines, not guesswork.",
    },
  ];
  const s = slides[step];

  const handleComplete = (type) => {
    // Assuming we pass complete behavior back or navigate to Home inside the screen wrapper
    navigation.replace('Main', { accountType: type });
  };

  return (
    <LinearGradient
      colors={[C.darkBg, C.darkMid, C.darkBg]}
      style={styles.container}
      locations={[0, 0.6, 1]}
    >
      <View style={styles.orbContainer}>
        {/* Simplified Orb logic for RN without complex CSS animations for MVP */}
        <View style={styles.orb}>
          <Text style={styles.orbEmoji}>{s.emoji}</Text>
        </View>
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <Text style={styles.headline}>{s.headline}</Text>
        <Text style={styles.sub}>{s.sub}</Text>

        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View key={i} style={[styles.dot, i === step && styles.dotActive]} />
          ))}
        </View>

        {step < slides.length - 1 ? (
          <View style={{width: '100%'}}>
            <TouchableOpacity style={styles.btnPrimary} onPress={() => {
              fadeAnim.setValue(0);
              setStep(prev => prev + 1);
            }}>
              <Text style={styles.btnPrimaryText}>Next</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSecondary} onPress={() => handleComplete('anon')}>
              <Text style={styles.btnSecondaryText}>Skip intro</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={{width: '100%'}}>
            <TouchableOpacity style={styles.btnPrimary} onPress={() => handleComplete('register')}>
              <Text style={styles.btnPrimaryText}>Create account</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnSecondary} onPress={() => handleComplete('anon')}>
              <Text style={styles.btnSecondaryText}>Continue without account</Text>
            </TouchableOpacity>
          </View>
        )}
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingHorizontal: 28,
    paddingBottom: 36,
  },
  orbContainer: {
    position: 'absolute',
    top: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orb: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: C.teal,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: C.teal,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.4,
    shadowRadius: 60,
    elevation: 10,
  },
  orbEmoji: {
    fontSize: 64,
  },
  content: {
    alignItems: "center",
    width: "100%",
  },
  headline: {
    fontFamily: FONTS.serif,
    fontSize: 28,
    fontWeight: "400",
    color: C.white,
    lineHeight: 35,
    marginBottom: 12,
    textAlign: "center"
  },
  sub: {
    fontSize: 13,
    color: "rgba(255,255,255,0.55)",
    fontWeight: "300",
    lineHeight: 21,
    marginBottom: 28,
    textAlign: "center"
  },
  dots: {
    flexDirection: "row",
    gap: 6,
    justifyContent: "center",
    marginBottom: 28,
  },
  dot: {
    height: 5,
    width: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  dotActive: {
    backgroundColor: C.teal,
    width: 22,
  },
  btnPrimary: {
    width: "100%",
    paddingVertical: 16,
    backgroundColor: C.teal,
    borderRadius: 18,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: C.teal,
    shadowOpacity: 0.25,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  btnPrimaryText: {
    color: C.white,
    fontFamily: FONTS.sans,
    fontSize: 15,
    fontWeight: "600",
  },
  btnSecondary: {
    width: "100%",
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnSecondaryText: {
    color: "rgba(255,255,255,0.5)",
    fontFamily: FONTS.sans,
    fontSize: 14,
  }
});

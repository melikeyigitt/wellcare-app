import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ProgressScreen } from './src/screens/ProgressScreen';
import { GoalsScreen } from './src/screens/GoalsScreen';
import { LearnScreen } from './src/screens/LearnScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';

import { loadData, saveData } from './src/store';
import { C } from './src/styles';

const Stack = createNativeStackNavigator();

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData().then(d => {
      setData(d);
      setLoading(false);
    });
  }, []);

  const updateData = (patch) => {
    setData(prev => {
      const next = { ...prev, ...patch };
      saveData(next);
      return next;
    });
  };

  if (loading || !data) {
    return (
      <View style={{ flex: 1, backgroundColor: C.darkBg, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={C.teal} />
      </View>
    );
  }

  // Determine initial route based on whether user has an account type setup yet.
  // We check if accountType exists and is not 'Anonymous' as a proxy for completed onboarding.
  // If it's pure anonymous it might still be skipping - assuming if they haven't seen ONB they have not set even Anonymous
  // For the MVP logic from the UI design, we will just use a simple check: if we have some mood logs, skip onboarding. But there's no flag.
  // A better way: check if first time open. 
  // Let's just default to Onboarding always as it handles routing to Home. In real app, we'd persist a flag like hasSeenOnboarding.

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Onboarding">
        <Stack.Screen name="Onboarding">
          {(props) => <OnboardingScreen {...props} route={{...props.route, params: { ...props.route?.params, updateData }}} />}
        </Stack.Screen>
        <Stack.Screen name="Main">
           {(props) => <HomeScreen {...props} route={{...props.route, params: { ...props.route?.params, data, updateData }}} />}
        </Stack.Screen>
        <Stack.Screen name="Home">
           {(props) => <HomeScreen {...props} route={{...props.route, params: { ...props.route?.params, data, updateData }}} />}
        </Stack.Screen>
        <Stack.Screen name="Progress">
           {(props) => <ProgressScreen {...props} route={{...props.route, params: { ...props.route?.params, data, updateData }}} />}
        </Stack.Screen>
        <Stack.Screen name="Goals">
           {(props) => <GoalsScreen {...props} route={{...props.route, params: { ...props.route?.params, data, updateData }}} />}
        </Stack.Screen>
        <Stack.Screen name="Learn">
           {(props) => <LearnScreen {...props} route={{...props.route, params: { ...props.route?.params, data, updateData }}} />}
        </Stack.Screen>
        <Stack.Screen name="Settings">
           {(props) => <SettingsScreen {...props} route={{...props.route, params: { ...props.route?.params, data, updateData }}} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

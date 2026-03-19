import AsyncStorage from '@react-native-async-storage/async-storage';

const STORE_KEY = '@wellcare_core_data';

const defaultData = {
  name: "Melike",
  streak: 0,
  moodLogs: [],
  todayMood: null,
  todayEnergy: null,
  todayLogged: false,
  todayGoal: null,
  goalDone: false,
  completedGoals: 0,
  notifOn: true,
  notifTime: "09:00",
  accountType: "Anonymous",
};

export const loadData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORE_KEY);
    return jsonValue != null ? { ...defaultData, ...JSON.parse(jsonValue) } : defaultData;
  } catch (e) {
    console.error("Failed to load data", e);
    return defaultData;
  }
};

export const saveData = async (data) => {
  try {
    const jsonValue = JSON.stringify(data);
    await AsyncStorage.setItem(STORE_KEY, jsonValue);
  } catch (e) {
    console.error("Failed to save data", e);
  }
};

export const clearData = async () => {
  try {
    await AsyncStorage.removeItem(STORE_KEY);
  } catch(e) {
    console.error("Failed to clear data", e);
  }
};

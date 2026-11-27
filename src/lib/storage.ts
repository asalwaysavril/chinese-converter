import AsyncStorage from '@react-native-async-storage/async-storage';

export type HistoryItem = {
  id: string;
  catId: string;
  fromId: string;
  toId: string;
  value: number;
};

const THEME_KEY = 'theme';
const HISTORY_KEY = 'history';

export async function loadTheme(): Promise<'light' | 'dark' | null> {
  try {
    const v = await AsyncStorage.getItem(THEME_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

export async function saveTheme(mode: 'light' | 'dark') {
  try { await AsyncStorage.setItem(THEME_KEY, mode); } catch {}
}

export async function loadHistory(): Promise<HistoryItem[]> {
  try {
    const v = await AsyncStorage.getItem(HISTORY_KEY);
    return v ? JSON.parse(v) : [];
  } catch {
    return [];
  }
}

export async function saveHistory(items: HistoryItem[]) {
  try { await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(items)); } catch {}
}
export type RatesCache = { rates: Record<string, number>; updated: number };

const RATES_KEY = 'rates';

export async function loadRates(): Promise<RatesCache | null> {
  try {
    const v = await AsyncStorage.getItem(RATES_KEY);
    return v ? JSON.parse(v) : null;
  } catch {
    return null;
  }
}

export async function saveRates(c: RatesCache) {
  try { await AsyncStorage.setItem(RATES_KEY, JSON.stringify(c)); } catch {}
}
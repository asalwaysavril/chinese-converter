import React, { useEffect, useState } from 'react';
import {
  SafeAreaView, View, Text, TextInput, ScrollView, StyleSheet,
  KeyboardAvoidingView, Platform, TouchableOpacity, useColorScheme,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Chips from './src/components/Chips';
import { CATEGORIES } from './src/data/units';
import { convert, fmt } from './src/lib/convert';
import { light, dark } from './src/theme';
import {
  HistoryItem, loadTheme, saveTheme, loadHistory, saveHistory,
} from './src/lib/storage';
import CurrencyConverter from './src/components/CurrencyConverter';

const label = (u: { label: string; zh?: string }) =>
  u.zh ? `${u.zh} ${u.label}` : u.label;

const MAX_HISTORY = 10;

export default function App() {
  const system = useColorScheme();
  const [override, setOverride] = useState<'light' | 'dark' | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<'units' | 'currency'>('units');

  const mode = override ?? system ?? 'light';
  const t = mode === 'dark' ? dark : light;

  const [catId, setCatId] = useState('weight');
  const cat = CATEGORIES.find((c) => c.id === catId)!;
  const [fromId, setFromId] = useState('jin');
  const [toId, setToId] = useState('kg');
  const [input, setInput] = useState('1');

  // Load saved theme + history once
  useEffect(() => {
    (async () => {
      const [theme, hist] = await Promise.all([loadTheme(), loadHistory()]);
      if (theme) setOverride(theme);
      setHistory(hist);
      setReady(true);
    })();
  }, []);

  const from = cat.units.find((u) => u.id === fromId) ?? cat.units[0];
  const to = cat.units.find((u) => u.id === toId) ?? cat.units[1];
  const value = parseFloat(input) || 0;

  const toggleTheme = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setOverride(next);
    saveTheme(next);
  };

  const changeCategory = (id: string) => {
    const c = CATEGORIES.find((x) => x.id === id)!;
    setCatId(id);
    setFromId(c.units.find((u) => u.system === 'chinese')!.id);
    setToId(c.units.find((u) => u.system === 'metric')!.id);
  };

  const swap = () => {
    setFromId(to.id);
    setToId(from.id);
    setInput(fmt(convert(value, from, to)).replace(/,/g, ''));
  };

  const updateHistory = (items: HistoryItem[]) => {
    setHistory(items);
    saveHistory(items);
  };

  const saveToHistory = () => {
    const item: HistoryItem = {
      id: Date.now().toString(),
      catId, fromId: from.id, toId: to.id, value,
    };
    const rest = history.filter(
      (h) => !(h.catId === item.catId && h.fromId === item.fromId &&
               h.toId === item.toId && h.value === item.value),
    );
    updateHistory([item, ...rest].slice(0, MAX_HISTORY));
  };

  const restore = (h: HistoryItem) => {
    setCatId(h.catId);
    setFromId(h.fromId);
    setToId(h.toId);
    setInput(String(h.value));
  };

  if (!ready) return null;

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: t.bg }]}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={s.container} keyboardShouldPersistTaps="handled">
          <View style={s.header}>
            <View>
              <Text style={[s.title, { color: t.text }]}>单位换算</Text>
              <Text style={[s.sub, { color: t.sub }]}>Chinese Unit Converter</Text>
            </View>
            <TouchableOpacity onPress={toggleTheme} style={[s.themeBtn, { backgroundColor: t.chip }]}>
              <Text style={{ fontSize: 20 }}>{mode === 'dark' ? '☀️' : '🌙'}</Text>
            </TouchableOpacity>
          </View>

          {/* Tab switcher */}
          <Chips
            theme={t}
            items={[
              { id: 'units', text: '📏 Units' },
              { id: 'currency', text: '💴 RMB' },
            ]}
            selected={tab}
            onSelect={(id) => setTab(id as 'units' | 'currency')}
          />

          {tab === 'currency' ? (
            <CurrencyConverter theme={t} />
          ) : (
            <>
              <Chips
                theme={t}
                items={CATEGORIES.map((c) => ({ id: c.id, text: `${c.zh} ${c.label}` }))}
                selected={catId}
                onSelect={changeCategory}
              />

              <Text style={[s.label, { color: t.sub }]}>From</Text>
              <Chips
                theme={t}
                items={cat.units.map((u) => ({ id: u.id, text: label(u) }))}
                selected={from.id}
                onSelect={setFromId}
              />

              <TextInput
                style={[s.input, { color: t.text, borderColor: t.accent }]}
                value={input}
                onChangeText={setInput}
                keyboardType="decimal-pad"
                placeholder="0"
                placeholderTextColor={t.sub}
              />

              <TouchableOpacity onPress={swap} style={[s.swap, { backgroundColor: t.accent }]}>
                <Text style={s.swapText}>⇅  Swap</Text>
              </TouchableOpacity>

              <Text style={[s.label, { color: t.sub }]}>To</Text>
              <Chips
                theme={t}
                items={cat.units.map((u) => ({ id: u.id, text: label(u) }))}
                selected={to.id}
                onSelect={setToId}
              />

              <View style={[s.result, { backgroundColor: t.card }]}>
                <Text style={[s.resultNum, { color: t.accent }]}>{fmt(convert(value, from, to))}</Text>
                <Text style={[s.resultUnit, { color: t.sub }]}>{label(to)}</Text>
                <TouchableOpacity onPress={saveToHistory} style={[s.saveBtn, { borderColor: t.accent }]}>
                  <Text style={{ color: t.accent, fontWeight: '600' }}>★ Save</Text>
                </TouchableOpacity>
              </View>

              {history.length > 0 && (
                <>
                  <View style={s.recentHead}>
                    <Text style={[s.label, { color: t.sub, marginTop: 0, marginBottom: 0 }]}>Recent</Text>
                    <TouchableOpacity onPress={() => updateHistory([])}>
                      <Text style={{ color: t.accent }}>Clear</Text>
                    </TouchableOpacity>
                  </View>
                  {history.map((h) => {
                    const c = CATEGORIES.find((x) => x.id === h.catId);
                    const f = c?.units.find((u) => u.id === h.fromId);
                    const o = c?.units.find((u) => u.id === h.toId);
                    if (!f || !o) return null;
                    return (
                      <TouchableOpacity
                        key={h.id}
                        onPress={() => restore(h)}
                        style={[s.row, { borderColor: t.border }]}
                      >
                        <Text style={[s.rowUnit, { color: t.text }]}>
                          {fmt(h.value)} {label(f)}
                        </Text>
                        <Text style={[s.rowVal, { color: t.text }]}>
                          {fmt(convert(h.value, f, o))} {label(o)}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </>
              )}

              <Text style={[s.label, { color: t.sub, marginTop: 20 }]}>All conversions</Text>
              {cat.units
                .filter((u) => u.id !== from.id)
                .map((u) => (
                  <View key={u.id} style={[s.row, { borderColor: t.border }]}>
                    <Text style={[s.rowUnit, { color: t.text }]}>{label(u)}</Text>
                    <Text style={[s.rowVal, { color: t.text }]}>{fmt(convert(value, from, u))}</Text>
                  </View>
                ))}
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1 },
  container: { padding: 20, paddingTop: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  title: { fontSize: 32, fontWeight: '700' },
  sub: {},
  themeBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 13, marginBottom: 6, marginTop: 8, textTransform: 'uppercase' },
  input: { fontSize: 32, borderBottomWidth: 2, paddingVertical: 8, marginBottom: 16 },
  swap: { alignSelf: 'center', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 24, marginBottom: 12 },
  swapText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  result: { borderRadius: 16, padding: 20, marginVertical: 12, alignItems: 'center' },
  resultNum: { fontSize: 36, fontWeight: '700' },
  resultUnit: { fontSize: 18, marginTop: 4 },
  saveBtn: { marginTop: 14, borderWidth: 1.5, borderRadius: 20, paddingHorizontal: 18, paddingVertical: 6 },
  recentHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, marginBottom: 4 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowUnit: { fontSize: 16 },
  rowVal: { fontSize: 16, fontWeight: '600' },
});
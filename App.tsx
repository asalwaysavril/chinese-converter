import React, { useState } from 'react';
import {
  SafeAreaView, View, Text, TextInput, ScrollView, StyleSheet,
  KeyboardAvoidingView, Platform, TouchableOpacity, useColorScheme,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Chips from './src/components/Chips';
import { CATEGORIES } from './src/data/units';
import { convert, fmt } from './src/lib/convert';
import { light, dark } from './src/theme';

const label = (u: { label: string; zh?: string }) =>
  u.zh ? `${u.zh} ${u.label}` : u.label;

export default function App() {
  const system = useColorScheme();
  const [override, setOverride] = useState<'light' | 'dark' | null>(null);
  const mode = override ?? system ?? 'light';
  const t = mode === 'dark' ? dark : light;

  const [catId, setCatId] = useState('weight');
  const cat = CATEGORIES.find((c) => c.id === catId)!;
  const [fromId, setFromId] = useState('jin');
  const [toId, setToId] = useState('kg');
  const [input, setInput] = useState('1');

  const from = cat.units.find((u) => u.id === fromId) ?? cat.units[0];
  const to = cat.units.find((u) => u.id === toId) ?? cat.units[1];
  const value = parseFloat(input) || 0;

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
            <TouchableOpacity
              onPress={() => setOverride(mode === 'dark' ? 'light' : 'dark')}
              style={[s.themeBtn, { backgroundColor: t.chip }]}
            >
              <Text style={{ fontSize: 20 }}>{mode === 'dark' ? '☀️' : '🌙'}</Text>
            </TouchableOpacity>
          </View>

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
          </View>

          <Text style={[s.label, { color: t.sub }]}>All conversions</Text>
          {cat.units
            .filter((u) => u.id !== from.id)
            .map((u) => (
              <View key={u.id} style={[s.row, { borderColor: t.border }]}>
                <Text style={[s.rowUnit, { color: t.text }]}>{label(u)}</Text>
                <Text style={[s.rowVal, { color: t.text }]}>{fmt(convert(value, from, u))}</Text>
              </View>
            ))}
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
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowUnit: { fontSize: 16 },
  rowVal: { fontSize: 16, fontWeight: '600' },
});
import React, { useState } from 'react';
import {
  SafeAreaView, View, Text, TextInput, ScrollView, StyleSheet,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Chips from './src/components/Chips';
import { CATEGORIES } from './src/data/units';
import { convert, fmt } from './src/lib/convert';

const label = (u: { label: string; zh?: string }) =>
  u.zh ? `${u.zh} ${u.label}` : u.label;

export default function App() {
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

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={s.container} keyboardShouldPersistTaps="handled">
          <Text style={s.title}>单位换算</Text>
          <Text style={s.sub}>Chinese Unit Converter</Text>

          <Chips
            items={CATEGORIES.map((c) => ({ id: c.id, text: `${c.zh} ${c.label}` }))}
            selected={catId}
            onSelect={changeCategory}
          />

          <Text style={s.label}>From</Text>
          <Chips
            items={cat.units.map((u) => ({ id: u.id, text: label(u) }))}
            selected={from.id}
            onSelect={setFromId}
          />

          <TextInput
            style={s.input}
            value={input}
            onChangeText={setInput}
            keyboardType="decimal-pad"
            placeholder="0"
          />

          <Text style={s.label}>To</Text>
          <Chips
            items={cat.units.map((u) => ({ id: u.id, text: label(u) }))}
            selected={to.id}
            onSelect={setToId}
          />

          <View style={s.result}>
            <Text style={s.resultNum}>{fmt(convert(value, from, to))}</Text>
            <Text style={s.resultUnit}>{label(to)}</Text>
          </View>

          <Text style={s.label}>All conversions</Text>
          {cat.units
            .filter((u) => u.id !== from.id)
            .map((u) => (
              <View key={u.id} style={s.row}>
                <Text style={s.rowUnit}>{label(u)}</Text>
                <Text style={s.rowVal}>{fmt(convert(value, from, u))}</Text>
              </View>
            ))}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20, paddingTop: 40 },
  title: { fontSize: 32, fontWeight: '700' },
  sub: { color: '#777', marginBottom: 20 },
  label: { fontSize: 13, color: '#777', marginBottom: 6, marginTop: 8, textTransform: 'uppercase' },
  input: {
    fontSize: 32, borderBottomWidth: 2, borderColor: '#c8102e',
    paddingVertical: 8, marginBottom: 16,
  },
  result: {
    backgroundColor: '#fff4f4', borderRadius: 16, padding: 20,
    marginVertical: 12, alignItems: 'center',
  },
  resultNum: { fontSize: 36, fontWeight: '700', color: '#c8102e' },
  resultUnit: { fontSize: 18, color: '#555', marginTop: 4 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#ccc',
  },
  rowUnit: { fontSize: 16 },
  rowVal: { fontSize: 16, fontWeight: '600' },
});
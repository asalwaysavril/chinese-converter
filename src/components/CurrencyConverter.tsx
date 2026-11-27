import React, { useCallback, useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet, Linking,
} from 'react-native';
import CurrencyPicker from './CurrencyPicker';
import { Theme } from '../theme';
import { loadRates, saveRates, RatesCache } from '../lib/storage';
import { fmt } from '../lib/convert';
import { nameOf } from '../data/currencyNames';

const POPULAR = ['CNY', 'USD', 'EUR', 'GBP', 'ZAR', 'ZWG', 'SGD', 'HKD', 'JPY', 'KRW'];
const URL = 'https://open.er-api.com/v6/latest/CNY';

export default function CurrencyConverter({ theme: t }: { theme: Theme }) {
  const [data, setData] = useState<RatesCache | null>(null);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);
  const [from, setFrom] = useState('CNY');
  const [to, setTo] = useState('USD');
  const [input, setInput] = useState('100');
  const [picking, setPicking] = useState<'from' | 'to' | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(URL);
      const json = await res.json();
      if (json.result !== 'success') throw new Error('bad response');
      const fresh: RatesCache = {
        rates: json.rates,
        updated: (json.time_last_update_unix ?? Date.now() / 1000) * 1000,
      };
      setData(fresh);
      setOffline(false);
      saveRates(fresh);
    } catch {
      const cached = await loadRates();
      if (cached) setData(cached);
      setOffline(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const value = parseFloat(input) || 0;
  const conv = (amt: number, a: string, b: string) =>
    data ? (amt / data.rates[a]) * data.rates[b] : NaN;

  const swap = () => { setFrom(to); setTo(from); };

  if (!data && loading) return <ActivityIndicator style={{ marginTop: 40 }} color={t.accent} />;

  if (!data) {
    return (
      <View style={{ alignItems: 'center', marginTop: 40 }}>
        <Text style={{ color: t.sub, marginBottom: 12 }}>Couldn't load rates. Check your connection.</Text>
        <TouchableOpacity onPress={refresh} style={[s.btn, { backgroundColor: t.accent }]}>
          <Text style={s.btnText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const codes = Object.keys(data.rates);
  const updatedText = `Rates from ${new Date(data.updated).toLocaleDateString()}${offline ? ' (offline)' : ''}`;

  const Selector = ({ code, which }: { code: string; which: 'from' | 'to' }) => (
    <TouchableOpacity
      onPress={() => setPicking(which)}
      style={[s.selector, { backgroundColor: t.chip }]}
    >
      <View>
        <Text style={{ color: t.text, fontSize: 18, fontWeight: '700' }}>{code}</Text>
        {!!nameOf(code) && <Text style={{ color: t.sub, fontSize: 12 }}>{nameOf(code)}</Text>}
      </View>
      <Text style={{ color: t.sub, fontSize: 16 }}>▾</Text>
    </TouchableOpacity>
  );

  return (
    <View>
      <Text style={[s.label, { color: t.sub }]}>From</Text>
      <Selector code={from} which="from" />

      <TextInput
        style={[s.input, { color: t.text, borderColor: t.accent }]}
        value={input}
        onChangeText={setInput}
        keyboardType="decimal-pad"
        placeholder="0"
        placeholderTextColor={t.sub}
      />

      <TouchableOpacity onPress={swap} style={[s.btn, { backgroundColor: t.accent, alignSelf: 'center' }]}>
        <Text style={s.btnText}>⇅  Swap</Text>
      </TouchableOpacity>

      <Text style={[s.label, { color: t.sub }]}>To</Text>
      <Selector code={to} which="to" />

      <View style={[s.result, { backgroundColor: t.card }]}>
        <Text style={[s.resultNum, { color: t.accent }]}>{fmt(conv(value, from, to))}</Text>
        <Text style={[s.resultUnit, { color: t.sub }]}>{to}</Text>
      </View>

      <Text style={[s.label, { color: t.sub }]}>1 {from} =</Text>
      {POPULAR.filter((c) => c !== from && data.rates[c]).map((c) => (
        <View key={c} style={[s.row, { borderColor: t.border }]}>
          <Text style={{ color: t.text, fontSize: 16 }}>{c}</Text>
          <Text style={{ color: t.text, fontSize: 16, fontWeight: '600' }}>{fmt(conv(1, from, c))}</Text>
        </View>
      ))}

      <View style={s.footer}>
        <Text style={{ color: t.sub, fontSize: 12 }}>{updatedText}</Text>
        <TouchableOpacity onPress={refresh} disabled={loading}>
          <Text style={{ color: t.accent }}>{loading ? 'Updating…' : '↻ Refresh'}</Text>
        </TouchableOpacity>
      </View>
      <Text
        style={{ color: t.sub, fontSize: 11, marginTop: 6 }}
        onPress={() => Linking.openURL('https://www.exchangerate-api.com')}
      >
        Rates by Exchange Rate API. Mid-market rates, not what banks or Alipay charge.
      </Text>

      <CurrencyPicker
        visible={picking !== null}
        codes={codes}
        selected={picking === 'from' ? from : to}
        theme={t}
        onClose={() => setPicking(null)}
        onSelect={(c) => {
          if (picking === 'from') setFrom(c); else setTo(c);
          setPicking(null);
        }}
      />
    </View>
  );
}

const s = StyleSheet.create({
  label: { fontSize: 13, marginBottom: 6, marginTop: 8, textTransform: 'uppercase' },
  selector: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12,
  },
  input: { fontSize: 32, borderBottomWidth: 2, paddingVertical: 8, marginVertical: 16 },
  btn: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 24, marginBottom: 12 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  result: { borderRadius: 16, padding: 20, marginVertical: 12, alignItems: 'center' },
  resultNum: { fontSize: 36, fontWeight: '700' },
  resultUnit: { fontSize: 18, marginTop: 4 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth,
  },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
});
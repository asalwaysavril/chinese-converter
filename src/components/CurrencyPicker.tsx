import React, { useMemo, useState } from 'react';
import {
  Modal, View, Text, TextInput, FlatList, TouchableOpacity,
  SafeAreaView, StyleSheet, Platform,
} from 'react-native';
import { Theme } from '../theme';
import { nameOf } from '../data/currencyNames';

type Props = {
  visible: boolean;
  codes: string[];
  selected: string;
  theme: Theme;
  onSelect: (code: string) => void;
  onClose: () => void;
};

export default function CurrencyPicker({
  visible, codes, selected, theme: t, onSelect, onClose,
}: Props) {
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const sorted = [...codes].sort((a, b) => {
      // named currencies first, then alphabetical
      const an = nameOf(a) ? 0 : 1;
      const bn = nameOf(b) ? 0 : 1;
      return an - bn || a.localeCompare(b);
    });
    if (!needle) return sorted;
    return sorted.filter(
      (c) => c.toLowerCase().includes(needle) || nameOf(c).toLowerCase().includes(needle),
    );
  }, [codes, q]);

  const close = () => { setQ(''); onClose(); };
  const pick = (c: string) => { setQ(''); onSelect(c); };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle={Platform.OS === 'ios' ? 'pageSheet' : undefined}
      onRequestClose={close}
    >
      <SafeAreaView style={{ flex: 1, backgroundColor: t.bg }}>
        <View style={s.head}>
          <TextInput
            style={[s.search, { backgroundColor: t.chip, color: t.text }]}
            value={q}
            onChangeText={setQ}
            placeholder="Search code or name"
            placeholderTextColor={t.sub}
            autoCapitalize="none"
            autoCorrect={false}
            autoFocus
          />
          <TouchableOpacity onPress={close} style={{ paddingLeft: 12 }}>
            <Text style={{ color: t.accent, fontSize: 16 }}>Cancel</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={list}
          keyExtractor={(c) => c}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <Text style={{ color: t.sub, textAlign: 'center', marginTop: 30 }}>No matches</Text>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => pick(item)}
              style={[s.row, { borderColor: t.border }]}
            >
              <View>
                <Text style={{ color: t.text, fontSize: 17, fontWeight: '600' }}>{item}</Text>
                {!!nameOf(item) && (
                  <Text style={{ color: t.sub, fontSize: 13 }}>{nameOf(item)}</Text>
                )}
              </View>
              {item === selected && (
                <Text style={{ color: t.accent, fontSize: 18 }}>✓</Text>
              )}
            </TouchableOpacity>
          )}
        />
      </SafeAreaView>
    </Modal>
  );
}

const s = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  search: { flex: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, fontSize: 16 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
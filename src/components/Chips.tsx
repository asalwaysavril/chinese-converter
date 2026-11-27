import React from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Theme } from '../theme';

type Item = { id: string; text: string };

export default function Chips({
  items, selected, onSelect, theme,
}: { items: Item[]; selected: string; onSelect: (id: string) => void; theme: Theme }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.row}>
      {items.map((it) => {
        const active = it.id === selected;
        return (
          <TouchableOpacity
            key={it.id}
            onPress={() => onSelect(it.id)}
            style={[s.chip, { backgroundColor: active ? theme.accent : theme.chip }]}
          >
            <Text style={[s.text, { color: active ? '#fff' : theme.chipText }, active && s.bold]}>
              {it.text}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  row: { flexGrow: 0, marginBottom: 12 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, marginRight: 8 },
  text: { fontSize: 15 },
  bold: { fontWeight: '600' },
});
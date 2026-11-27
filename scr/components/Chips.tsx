import React from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Item = { id: string; text: string };

export default function Chips({
  items, selected, onSelect,
}: { items: Item[]; selected: string; onSelect: (id: string) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.row}>
      {items.map((it) => {
        const active = it.id === selected;
        return (
          <TouchableOpacity
            key={it.id}
            onPress={() => onSelect(it.id)}
            style={[s.chip, active && s.chipActive]}
          >
            <Text style={[s.text, active && s.textActive]}>{it.text}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  row: { flexGrow: 0, marginBottom: 12 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#eee', marginRight: 8,
  },
  chipActive: { backgroundColor: '#c8102e' },
  text: { fontSize: 15, color: '#333' },
  textActive: { color: '#fff', fontWeight: '600' },
});
export type Unit = {
  id: string;
  label: string;
  zh?: string;
  factor: number; // to base unit
  system: 'chinese' | 'metric' | 'imperial';
};

export type Category = {
  id: string;
  label: string;
  zh: string;
  units: Unit[];
};

export const CATEGORIES: Category[] = [
  {
    id: 'length', label: 'Length', zh: '长度',
    units: [ // base: metre
      { id: 'li', label: 'li', zh: '里', factor: 500, system: 'chinese' },
      { id: 'zhang', label: 'zhang', zh: '丈', factor: 10 / 3, system: 'chinese' },
      { id: 'chi', label: 'chi', zh: '尺', factor: 1 / 3, system: 'chinese' },
      { id: 'cun', label: 'cun', zh: '寸', factor: 1 / 30, system: 'chinese' },
      { id: 'km', label: 'km', factor: 1000, system: 'metric' },
      { id: 'm', label: 'm', factor: 1, system: 'metric' },
      { id: 'cm', label: 'cm', factor: 0.01, system: 'metric' },
      { id: 'mi', label: 'mile', factor: 1609.344, system: 'imperial' },
      { id: 'ft', label: 'ft', factor: 0.3048, system: 'imperial' },
      { id: 'in', label: 'in', factor: 0.0254, system: 'imperial' },
    ],
  },
  {
    id: 'weight', label: 'Weight', zh: '重量',
    units: [ // base: gram
      { id: 'jin', label: 'jin', zh: '斤', factor: 500, system: 'chinese' },
      { id: 'liang', label: 'liang', zh: '两', factor: 50, system: 'chinese' },
      { id: 'qian', label: 'qian', zh: '钱', factor: 5, system: 'chinese' },
      { id: 'kg', label: 'kg', factor: 1000, system: 'metric' },
      { id: 'g', label: 'g', factor: 1, system: 'metric' },
      { id: 'lb', label: 'lb', factor: 453.59237, system: 'imperial' },
      { id: 'oz', label: 'oz', factor: 28.349523125, system: 'imperial' },
    ],
  },
  {
    id: 'area', label: 'Area', zh: '面积',
    units: [ // base: m²
      { id: 'qing', label: 'qing', zh: '顷', factor: 10000 / 0.15, system: 'chinese' },
      { id: 'mu', label: 'mu', zh: '亩', factor: 10000 / 15, system: 'chinese' },
      { id: 'ha', label: 'hectare', factor: 10000, system: 'metric' },
      { id: 'm2', label: 'm²', factor: 1, system: 'metric' },
      { id: 'acre', label: 'acre', factor: 4046.8564224, system: 'imperial' },
      { id: 'ft2', label: 'ft²', factor: 0.09290304, system: 'imperial' },
    ],
  },
  {
    id: 'volume', label: 'Volume', zh: '容量',
    units: [ // base: litre
      { id: 'dou', label: 'dou', zh: '斗', factor: 10, system: 'chinese' },
      { id: 'sheng', label: 'sheng', zh: '升', factor: 1, system: 'chinese' },
      { id: 'l', label: 'L', factor: 1, system: 'metric' },
      { id: 'ml', label: 'mL', factor: 0.001, system: 'metric' },
      { id: 'gal', label: 'gal (US)', factor: 3.785411784, system: 'imperial' },
      { id: 'floz', label: 'fl oz (US)', factor: 0.0295735295625, system: 'imperial' },
    ],
  },
];
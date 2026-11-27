export type Theme = {
  bg: string; text: string; sub: string; chip: string; chipText: string;
  accent: string; card: string; border: string;
};

export const light: Theme = {
  bg: '#ffffff', text: '#111111', sub: '#777777', chip: '#eeeeee',
  chipText: '#333333', accent: '#c8102e', card: '#fff4f4', border: '#cccccc',
};

export const dark: Theme = {
  bg: '#121212', text: '#f2f2f2', sub: '#9a9a9a', chip: '#2a2a2a',
  chipText: '#dddddd', accent: '#ff4d5e', card: '#2a1a1c', border: '#3a3a3a',
};
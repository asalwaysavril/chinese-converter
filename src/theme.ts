export type Theme = {
  bg: string; text: string; sub: string; chip: string; chipText: string;
  accent: string; card: string; border: string;
};

export const light: Theme = {
  bg: '#faf6f1', text: '#2b2420', sub: '#8a7f76', chip: '#efe7df',
  chipText: '#4a403a', accent: '#c8102e', card: '#fbe9e7', border: '#e3d9cf',
};

export const dark: Theme = {
  bg: '#121212', text: '#f2f2f2', sub: '#9a9a9a', chip: '#2a2a2a',
  chipText: '#dddddd', accent: '#ff4d5e', card: '#2a1a1c', border: '#3a3a3a',
};
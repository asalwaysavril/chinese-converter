import { Unit } from '../data/units';

export const convert = (value: number, from: Unit, to: Unit) =>
  (value * from.factor) / to.factor;

export const fmt = (n: number) => {
  if (!isFinite(n)) return '–';
  if (n !== 0 && (Math.abs(n) < 0.0001 || Math.abs(n) >= 1e9)) {
    return n.toExponential(4);
  }
  return parseFloat(n.toPrecision(8)).toLocaleString('en-US', {
    maximumFractionDigits: 6,
  });
};
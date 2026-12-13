import { describe, expect, it } from 'vitest';
import {
  movementStock,
  normalizeDB,
  number,
  stockStatus,
  toCSV,
} from '../src/lib/utils';

describe('regras de estoque', () => {
  it('soma entrada e subtrai saída', () => {
    expect(movementStock(20, 'Entrada', 10)).toBe(30);
    expect(movementStock(20, 'Saída', 10)).toBe(10);
  });
  it('ajuste define o saldo absoluto', () =>
    expect(movementStock(99, 'Ajuste', 7)).toBe(7));
  it('aceita decimal com vírgula', () => expect(number('10,5')).toBe(10.5));
  it('classifica mínimo e crítico', () => {
    expect(stockStatus({ estoque: 0, minimo: 5 })).toBe('Crítico');
    expect(stockStatus({ estoque: 5, minimo: 5 })).toBe('Baixo');
    expect(stockStatus({ estoque: 6, minimo: 5 })).toBe('OK');
  });
  it('normaliza backup incompleto', () =>
    expect(normalizeDB({ items: [1] })).toEqual({
      items: [1],
      movements: [],
      conferences: [],
    }));
  it('protege aspas no CSV', () =>
    expect(toCSV([{ x: 'A "B"' }], [{ label: 'Nome', value: 'x' }])).toContain(
      '"A ""B"""',
    ));
});

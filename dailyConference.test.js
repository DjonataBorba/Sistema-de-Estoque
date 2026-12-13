import { describe, expect, it } from 'vitest';
import { selectDailyConference } from '../src/lib/dailyConference';

const items = [
  { id: '1', codigo: 'A', descricao: 'A' },
  { id: '2', codigo: 'B', descricao: 'B' },
  { id: '3', codigo: 'C', descricao: 'C' },
  { id: '4', codigo: 'D', descricao: 'D' },
];

describe('selectDailyConference', () => {
  it('retorna somente três materiais e prioriza atividade recente', () => {
    const movements = Array.from({ length: 10 }, (_, index) => ({
      id: String(index),
      codigo: 'D',
      data: '2026-09-14',
      qtd: 100,
    }));
    const result = selectDailyConference(
      { items, movements, conferences: [] },
      '2026-09-15',
    );
    expect(result).toHaveLength(3);
    expect(result[0].codigo).toBe('D');
  });

  it('marca o material que já foi conferido na data', () => {
    const result = selectDailyConference(
      {
        items: items.slice(0, 3),
        movements: [],
        conferences: [{ codigo: 'A', data: '2026-09-15' }],
      },
      '2026-09-15',
    );
    expect(result.find((item) => item.codigo === 'A')?.checkedToday).toBe(true);
  });
});

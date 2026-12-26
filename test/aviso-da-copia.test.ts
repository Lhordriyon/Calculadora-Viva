import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { CHAVE_DO_AVISO, pedirACopia, respostaAoPedido } from '../src/jogo/aviso-da-copia.ts';

const DIA = 24 * 60 * 60 * 1000;
beforeEach(() => {
  const m = new Map<string, string>();
  vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

it('o pedido da cópia só vem no app, com uma vida em andamento', () => {
  expect([pedirACopia(false, true), pedirACopia(true, false), pedirACopia(true, true)]).toEqual([false, false, true]);
});

it('"agora não" volta em uma semana; com a cópia guardada, nunca mais', () => {
  const t = 1_800_000_000_000;
  respostaAoPedido(false, t);
  expect(pedirACopia(true, true, t + 6 * DIA)).toBe(false);
  expect(pedirACopia(true, true, t + 7 * DIA)).toBe(true);
  respostaAoPedido(true, t);
  expect(localStorage.getItem(CHAVE_DO_AVISO)).toBe('feito');
  expect(pedirACopia(true, true, t + 900 * DIA)).toBe(false);
});

it('no app, só diz que guardou depois que o Android gravou o arquivo', async () => {
  vi.stubGlobal('location', { protocol: 'https:', hostname: 'localhost' });
  let resposta: () => Promise<{ guardado: boolean }> = async () => ({ guardado: true });
  const pedidos: unknown[][] = [];
  vi.stubGlobal('Capacitor', { nativePromise: (...a: unknown[]) => (pedidos.push(a), resposta()) });
  const { exportarSave, NAO_GUARDOU } = await import('../src/ui/exportar.ts');
  expect(await exportarSave('o save')).toMatch(/^Save guardado no arquivo trajetoria-save-/);
  expect(pedidos[0]).toMatchObject(['Arquivo', 'guardar', { texto: 'o save' }]);
  resposta = async () => ({ guardado: false });
  expect(await exportarSave('o save')).toBeNull();
  resposta = () => Promise.reject(new Error('cheio'));
  expect(await exportarSave('o save')).toBe(NAO_GUARDOU);
});

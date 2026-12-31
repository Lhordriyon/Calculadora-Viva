import { bensDe } from '../motor/campos.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { PES, RODAPE } from './base.ts';
import { carro } from './fora.ts';
import * as m from './moveis.ts';
import type { Onde } from './onde.ts';
import { Quadro, sorte } from './quadro.ts';

/** O bicho da casa: cachorro ou gato, pelo nome, com o rabo que balança. */
export function bicho(nome: string, t: number, pula = false): Quadro {
  const q = new Quadro(26, 22);
  const gato = sorte(nome, 'especie') < 0.35;
  const [c, l, s] = [[11, 10, 12], [6, 6, 4], [1, 2, 0], [19, 20, 18], [4, 5, 3]][Math.floor(sorte(nome, 'pelo') * 5)]! as [number, number, number];
  const r = Math.floor(t / 2) % 2;
  const y = pula ? 0 : 3;
  q.ret(5, 8 + y, 13, 7, c); q.ret(6, 13 + y, 11, 2, l);
  for (const [i, k] of [[5, 0], [8, 1], [13, 1], [16, 0]] as const) q.ret(i, 14 + y, 2, pula ? 3 : 4 + (k && 0), s);
  if (gato) { q.ret(3, 2 + y + r, 2, 9, c); q.ret(16, 3 + y, 8, 7, c); q.ret(16, 1 + y, 2, 2, c); q.ret(22, 1 + y, 2, 2, c); q.px(18, 6 + y, 23); q.px(22, 6 + y, 23); q.px(20, 7 + y, 31); }
  else { q.ret(2, 5 + y - r, 3, 2, c); q.ret(3, 7 + y - r, 3, 2, c); q.ret(15, 3 + y, 8, 8, c); q.ret(21, 7 + y, 4, 3, l); q.ret(14, 4 + y, 2, 6, s); q.px(20, 5 + y, 0); q.px(24, 7 + y, 0); if (pula) q.ret(22, 10 + y, 2, 2, 17); }
  q.ret(15, 10 + y, 6, 1, 16);
  q.contorno();
  return q;
}

/** O que a pessoa comprou ou conquistou aparece no lugar onde fica. */
export function posses(q: Quadro, onde: Onde, vida: EstadoVida, t: number): void {
  const eu = vida.entidades['eu']!;
  const modelos = new Set(bensDe(vida).map((b) => b.t['modelo'] ?? ''));
  if (onde === 'casa') {
    const parede = [22, 160, 60, 124].map((x) => x);
    let i = 0;
    const pendura = (w: number, h: number, g: (o: Quadro) => void): void => { const x = parede[i++]; if (x !== undefined) m.objeto(q, x, 34, w, h, g); };
    if (eu.q['formado']) pendura(18, 13, (o) => { o.ret(0, 0, 18, 13, 12); o.ret(2, 2, 14, 9, 6); o.ret(4, 4, 10, 1, 3); o.ret(4, 6, 7, 1, 3); o.elipse(13, 8, 1, 1, 16); });
    if (modelos.has('arte')) pendura(22, 18, (o) => { o.ret(0, 0, 22, 18, 19); o.ret(2, 2, 18, 14, 25); o.elipse(8, 7, 3, 3, 20); o.linha(2, 13, 10, 9, 16); o.linha(10, 9, 19, 14, 29); });
    if (eu.q['medalhista'] || eu.q['campea_do_carnaval']) pendura(12, 16, (o) => { o.ret(2, 0, 8, 7, 19); o.ret(0, 1, 2, 4, 18); o.ret(10, 1, 2, 4, 18); o.ret(5, 7, 2, 5, 18); o.ret(2, 12, 8, 4, 12); });
    if (eu.q['musico'] || eu.q['musica_cedo']) m.objeto(q, 118, RODAPE - 34, 13, 36, (o) => { o.elipse(6, 27, 6, 7, 11); o.elipse(6, 19, 4, 4, 11); o.elipse(6, 25, 2, 2, 0); o.ret(5, 0, 3, 20, 13); });
    if (Object.keys(vida.entidades).some((k) => k.startsWith('filho') && vida.entidades[k]!.vivo !== false && vida.ano - (vida.entidades[k]!.nascimento ?? 0) < 3)) m.objeto(q, 150, RODAPE - 18, 36, 28, (o) => { o.ret(0, 4, 36, 4, 6); o.ret(0, 20, 36, 5, 6); for (let k = 0; k < 36; k += 5) o.ret(k, 4, 2, 24, 6); o.ret(4, 14, 28, 6, 28); });
    if (modelos.has('joias') || modelos.has('relogio')) m.objeto(q, 60, RODAPE - 10, 15, 12, (o) => { o.ret(0, 4, 15, 8, 15); o.ret(1, 3, 13, 3, 25); o.elipse(5, 3, 2, 2, 19); o.ret(10, 1 + (t % 12 < 3 ? 1 : 0), 2, 3, 28); });
  }
  if (onde === 'rua' || onde === 'praia') {
    const c = ['superesportivo', 'esportivo', 'suv', 'carro_popular'].find((x) => modelos.has(x));
    if (onde === 'rua' && c) carro(q, 18, 156, c === 'superesportivo' ? 16 : c === 'esportivo' ? 19 : c === 'suv' ? 1 : 27, c === 'superesportivo' ? 15 : c === 'esportivo' ? 18 : c === 'suv' ? 0 : 26, false, c === 'superesportivo' || c === 'esportivo' ? 'esporte' : 'carro');
    else if (onde === 'rua' && modelos.has('moto')) carro(q, 24, 154, 16, 15, false, 'moto');
    if (modelos.has('helicoptero')) { const x = 150 - ((t * 0.7) % 220); m.objeto(q, Math.round(x), 38 + Math.round(Math.sin(t / 6) * 2), 34, 13, (o) => { o.elipse(9, 7, 8, 5, 16); o.elipse(6, 6, 4, 3, 28); o.ret(16, 5, 16, 2, 16); o.ret(30, 1, 2, 7, 15); o.ret(3, 12, 13, 1, 0); }); q.ret(Math.round(x) - 6 + (t % 2) * 4, 36 + Math.round(Math.sin(t / 6) * 2), 26, 1, 4); }
    if (modelos.has('jatinho')) { const x = ((t * 2.4) % 380) - 60; m.objeto(q, Math.round(x), 30, 40, 11, (o) => { o.ret(4, 4, 32, 5, 6); o.ret(34, 5, 5, 3, 6); o.ret(4, 0, 5, 5, 26); o.ret(14, 8, 10, 3, 4); for (let k = 14; k < 32; k += 4) o.px(k, 5, 26); }); }
    if (modelos.has('iate') && onde === 'praia') m.objeto(q, 86, 70, 48, 18, (o) => { for (let j = 0; j < 7; j++) o.ret(j, 11 + j, 46 - j * 2, 1, 6); o.ret(8, 6, 26, 5, 5); o.ret(12, 1, 16, 5, 6); for (let k = 12; k < 32; k += 5) o.ret(k, 7, 3, 2, 26); });
    if (modelos.has('cavalo') && onde === 'rua') m.objeto(q, 156, PES - 32, 34, 30, (o) => { o.ret(8, 11, 18, 9, 11); o.ret(22, 3, 6, 12, 11); o.ret(26, 4, 7, 5, 11); o.ret(22, 2, 2, 9, 13); for (const k of [8, 12, 20, 24]) o.ret(k, 20, 2, 10, 12); o.ret(5, 11, 3, 10, 13); o.px(29, 5, 0); });
  }
}

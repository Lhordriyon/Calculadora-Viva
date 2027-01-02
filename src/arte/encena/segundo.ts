/**
 * O segundo momento de uma escolha: o primeiro desenho mostra o ato, e este mostra o que veio dele, com a página que vira no meio.
 * Cada final tem o seu, tirado do texto do resultado. Quem não está aqui já se transforma na própria cena.
 */
import { perguntaConforme, primeiroConforme, segundoConforme } from './conforme.ts';
import { LARGURA } from '../base.ts';
import { Quadro, VAZIO } from '../quadro.ts';
import { ato } from './atos.ts';
import { DEPOIS1 } from './depois1.ts';
import { DEPOIS2 } from './depois2.ts';
import { DEPOIS3 } from './depois3.ts';
import { DEPOIS4 } from './depois4.ts';
import { DEPOIS6 } from './depois6.ts';
import { DEPOIS7 } from './depois7.ts';
import { NOVAS0 } from './novas0.ts';
import { NOVAS1 } from './novas1.ts';
import { NOVAS2 } from './novas2.ts';
import { NOVAS3 } from './novas3.ts';
import { NOVAS4 } from './novas4.ts';
import { NOVAS5 } from './novas5.ts';
import { NOVAS6 } from './novas6.ts';
import { NOVAS7 } from './novas7.ts';
import { NOVAS8 } from './novas8.ts';
import { NOVAS9 } from './novas9.ts';
import { NOVAS10 } from './novas10.ts';
import { DEPOIS8, depoisDe } from './sodotexto.ts';
import { DEPOIS5 } from './voltaram.ts';
import type { Passo } from './kit.ts';
import type { Cenario } from './pecas.ts';

const DEPOIS: Record<string, Record<string, Passo>> = {};
for (const parte of [DEPOIS1, DEPOIS2, DEPOIS3, DEPOIS4, DEPOIS5, DEPOIS6, DEPOIS7, DEPOIS8, ...[NOVAS0, NOVAS1, NOVAS2, NOVAS3, NOVAS4, NOVAS5, NOVAS6, NOVAS7, NOVAS8, NOVAS9, NOVAS10].map(depoisDe)]) for (const [id, finais] of Object.entries(parte)) DEPOIS[id] = { ...DEPOIS[id], ...finais };
/** Quatro segundos e pouco do ato, e a página vira em meio segundo. */
export const VIRA = 34;
const VIRADA = 5;
export const segundoDe = (id: string, escolha: number, certo: boolean): Passo | undefined => DEPOIS[id]?.[`${escolha}${certo ? '' : 'x'}`];
export const comSegundo = (id: string, cena: Cenario): Cenario => (DEPOIS[id] ? (q, e) => {
  const acabou = e.quando === 'depois';
  const primeiro = acabou ? primeiroConforme(id, e.escolha, e.certo, e.resultado) : perguntaConforme(id, e.texto);
  const antes: Cenario = primeiro ? ato(primeiro) : cena;
  const passo = acabou && e.t >= VIRA ? (segundoConforme(id, e.escolha, e.certo, e.resultado) ?? segundoDe(id, e.escolha, e.certo)) : undefined;
  if (!passo) return antes(q, e);
  const e2 = { ...e, t: e.t - VIRA };
  if (e2.t >= VIRADA) return ato(passo)(q, e2);
  antes(q, e);
  const nova = new Quadro(q.w, q.h, 9);
  const partes = ato(passo)(nova, e2);
  const ate = Math.round((LARGURA * (e2.t + 1)) / (VIRADA + 1));
  for (let y = 0; y < q.h; y++) { for (let x = 0; x < ate; x++) { const cor = nova.ler(x, y); if (cor !== VAZIO) q.px(x, y, cor); } q.ret(ate, y, 2, 1, 6); q.px(ate + 2, y, 0); }
  return partes;
} : cena);

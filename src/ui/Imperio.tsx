import { useMemo, useState } from 'preact/hooks';
import { ALTURA_DO_PAINEL, LARGURA_DO_PAINEL, painelDoImperio, type Torre } from '../arte/imperio.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { idadeDe } from '../motor/campos.ts';
import { anoDoTopoDe, defDoRival, forcaDe, imperioDe, jeitoDe, memoriaCurta, perdasDoLivro, picoDe, pretendentes, querDe, rivaisDe, TOPO } from '../motor/topo.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { Folha } from './Folha.tsx';
import { formatarDinheiro } from '../motor/texto.ts';
import { Desenho, Rosto } from './Rosto.tsx';

const ALVO: Record<string, string> = { paises: 'os seus países', fortuna: 'a sua fortuna', pesquisas: 'as suas pesquisas', aliados: 'quem está do seu lado', familia: 'a sua casa' };
const parte = (agora: number, pico: number): number => (pico > 0 ? Math.max(0, Math.min(1, agora / pico)) : 0);
const pct = (x: number): string => `${Math.round(x * 100)}%`;

/** O painel do império: o que está de pé e o que já foi, quem quer tirar o resto e quem vai ficar com ele. */
export function Imperio({ vida, conteudo, aoFechar }: { vida: EstadoVida; conteudo: Conteudo; aoFechar: () => void }) {
  const tamanho = useMemo(() => Math.min(480, (typeof innerWidth === 'number' ? innerWidth : 390) - 32), []);
  const [aberto, setAberto] = useState<string | null>(null);
  const imp = imperioDe(vida, conteudo);
  const pico = picoDe(vida);
  const colunas = [
    { id: 'paises', nome: 'Países', curto: 'PAISES', agora: imp.paises, pico: Math.max(pico.paises, imp.paises), dinheiro: false },
    { id: 'pesquisas', nome: 'Pesquisas', curto: 'CIENCIA', agora: imp.pesquisas, pico: Math.max(pico.pesquisas, imp.pesquisas), dinheiro: false },
    { id: 'fortuna', nome: 'Fortuna', curto: 'FORTUNA', agora: imp.fortuna, pico: Math.max(pico.fortuna, imp.fortuna), dinheiro: true },
    { id: 'aliados', nome: 'Aliados', curto: 'ALIADOS', agora: imp.aliados, pico: Math.max(pico.aliados, imp.aliados), dinheiro: false },
    { id: 'familia', nome: 'Família', curto: 'FAMILIA', agora: imp.familia, pico: Math.max(pico.familia, imp.familia), dinheiro: false },
  ];
  const torres: Torre[] = colunas.map((c) => ({ nome: c.curto, dePe: parte(c.agora, c.pico), tem: c.pico > 0 }));
  const comTorre = torres.filter((t) => t.tem);
  const dePe = comTorre.length > 0 ? comTorre.reduce((s, t) => s + t.dePe, 0) / comTorre.length : 1;
  const rivais = rivaisDe(vida);
  const herdeiros = pretendentes(vida);
  const perdas = perdasDoLivro(vida, conteudo);
  const eu = vida.entidades['eu']!;
  const sucessao = eu.q['sucessor_nomeado']
    ? `Sucessor nomeado em ${eu.q['sucessor_nomeado'].ano}: o império vai inteiro para uma pessoa.`
    : eu.q['imperio_dividido']
      ? `Dividido em ${eu.q['imperio_dividido'].ano}: cada herdeiro leva uma parte dos países.`
      : eu.q['disputa_aberta']
        ? `Em disputa desde ${eu.q['disputa_aberta'].ano}: enquanto ninguém for nomeado, cada um trabalha para si.`
        : vida.idade >= TOPO.idadeDaSucessao
          ? 'Ninguém decidiu ainda. A conversa vem.'
          : `Ninguém fala disso antes dos seus ${TOPO.idadeDaSucessao} anos.`;
  const valor = (n: number, dinheiro: boolean): string => (dinheiro ? formatarDinheiro(n) : String(n));
  return (
    <Folha id="titulo-imperio" titulo="Império" classe="imperio" aoFechar={aoFechar}>
      <Desenho w={LARGURA_DO_PAINEL} h={ALTURA_DO_PAINEL} tamanho={tamanho} classe="painel-imperio" desenhar={(t) => painelDoImperio(torres, t, vida.sobrenome)} rotulo={`O império: ${pct(dePe)} de pé`} />
      <p class="imperio-resumo">
        <b>{pct(dePe)} de pé</b>
        {dePe < 1 ? ` · ${pct(1 - dePe)} já foi` : ' · nada perdido'} · no topo desde {anoDoTopoDe(vida)}
      </p>
      <ul class="imperio-colunas">
        {colunas.map((c) => {
          const foi = c.pico - c.agora;
          return (
            <li key={c.id} class={c.pico === 0 ? 'vazia' : foi > 0 ? 'perdeu' : 'inteira'}>
              <span class="nome">{c.nome}</span>
              <b>{valor(c.agora, c.dinheiro)}</b>
              <span class="de">{c.pico === 0 ? 'nunca teve' : foi > 0 ? `já teve ${valor(c.pico, c.dinheiro)}` : 'o maior que já teve'}</span>
              {c.pico > 0 && (
                <span class="barra" aria-hidden="true">
                  <i style={{ width: pct(parte(c.agora, c.pico)) }} />
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <h3>Quem quer o que é seu</h3>
      <ul class="rivais">
        {rivais.map((x) => {
          const d = defDoRival(conteudo, x);
          const acordo = x.q['acordo'];
          const tregua = acordo && vida.ano - acordo.ano < TOPO.tregua ? TOPO.tregua - (vida.ano - acordo.ano) : 0;
          const f = forcaDe(x);
          return (
            <li key={x.id} class={aberto === x.id ? 'aberto' : ''}>
              <button type="button" class="rival" aria-expanded={aberto === x.id} onClick={() => setAberto(aberto === x.id ? null : x.id)}>
                <Rosto vida={vida} id={x.id} tamanho={56} />
                <span class="quem">
                  <b>{x.nome}</b>
                  <span class="estilo">
                    {d?.estilo}, {idadeDe(vida, x)} anos
                  </span>
                  <span class="quer">Quer {ALVO[d?.alvo ?? 'fortuna']}</span>
                  <span class="forca" role="img" aria-label={`Força ${f} de 100`}>
                    <i style={{ width: `${f}%` }} class={f >= 62 ? 'forte' : f <= 38 ? 'fraca' : ''} />
                  </span>
                </span>
              </button>
              {aberto === x.id && (
                <div class="rival-mais">
                  <p>{d?.retrato}</p>
                  <p>{d?.jeito}</p>
                  <p class="memoria">
                    <b>O que guarda de você:</b> {memoriaCurta(x)}.{tregua > 0 ? ` O acordo segura por mais ${tregua} ${tregua === 1 ? 'ano' : 'anos'}.` : ''}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <h3>Quem fica com isso</h3>
      <p class="meta">{sucessao}</p>
      {herdeiros.length > 0 ? (
        <ul class="herdeiros">
          {herdeiros.map((x) => (
            <li key={x.id}>
              <Rosto vida={vida} id={x.id} tamanho={48} />
              <span class="quem">
                <b>{x.nome}</b>
                <span class="estilo">{jeitoDe(x)}</span>
                <span class="quer">{querDe(x)}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p class="meta">Ninguém na fila. Sem herdeiro, o império acaba com você.</p>
      )}

      <h3>O que já foi</h3>
      {perdas.length > 0 ? (
        <ul class="perdas">
          {perdas.map((p, i) => (
            <li key={i} class={p.cedeu ? 'cedeu' : ''}>
              <span class="ano">{p.ano}</span>
              <span>
                Você {p.texto}.{p.cedeu ? ' Sem defender.' : ''}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p class="meta">Nada ainda. Eles estão escolhendo por onde começar.</p>
      )}
    </Folha>
  );
}

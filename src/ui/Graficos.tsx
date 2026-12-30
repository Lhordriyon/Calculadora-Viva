import { useMemo, useState } from 'preact/hooks';
import type { EstadoVida } from '../motor/tipos.ts';
import { curva, DA_VIDA, DO_PAIS, escalaDe, marcasDeAno, type Curva, type Unidade } from './curvas.ts';
import { Folha } from './Folha.tsx';
import { anos, dinheiroCurto } from './formato.ts';
import './graficos.css';

const L = 320;
const A = 96;

const numero = (v: number, casas = 1): string => v.toFixed(casas).replace('.', ',').replace(/^-/, '−');

export function valorDito(v: number, unidade: Unidade): string {
  return unidade === 'reais' ? dinheiroCurto(v) : unidade === 'pontos' ? String(Math.round(v)) : `${numero(v)}%`;
}

function variacaoDita(d: number, unidade: Unidade): string {
  const sinal = d > 0 ? '+' : '';
  if (unidade === 'reais') return Math.abs(d) < 0.5 ? 'igual' : `${sinal}${dinheiroCurto(d)}`;
  if (unidade === 'pontos') return Math.abs(d) < 0.5 ? 'igual' : `${sinal}${numero(d, 0)}`;
  return Math.abs(d) < 0.05 ? 'igual' : `${sinal}${numero(d)} p.p.`;
}

/** A história do ano, curta: a frase inteira quando cabe, senão cortada numa palavra. */
function curto(texto: string, max = 220): string {
  if (texto.length <= max) return texto;
  const corte = texto.lastIndexOf(' ', max);
  return `${texto.slice(0, corte > 80 ? corte : max).replace(/[,;:.]$/, '')}…`;
}

function Grafico({ c, i, aoEscolher }: { c: Curva; i: number; aoEscolher: (i: number) => void }) {
  const n = c.pontos.length;
  const { min, max } = escalaDe(c);
  const x = (k: number): number => (n <= 1 ? L / 2 : (k / (n - 1)) * L);
  const y = (v: number): number => A - 4 - ((v - min) / (max - min)) * (A - 8);
  const linha = c.pontos.map((p, k) => `${k === 0 ? 'M' : 'L'}${x(k).toFixed(1)} ${y(p.valor).toFixed(1)}`).join('');
  const p = c.pontos[i]!;
  const antes = c.pontos[i - 1];
  const marcas = marcasDeAno(c.pontos);

  function tocar(e: PointerEvent) {
    const caixa = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const parte = (e.clientX - caixa.left) / Math.max(1, caixa.width);
    aoEscolher(Math.max(0, Math.min(n - 1, Math.round(parte * (n - 1)))));
  }
  function tecla(e: KeyboardEvent) {
    const passo = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
    if (!passo) return;
    e.preventDefault();
    aoEscolher(Math.max(0, Math.min(n - 1, i + passo)));
  }

  return (
    <section class="grafico" style={{ '--cor': `var(${c.cor})` }} data-indicador={c.id}>
      <div class="grafico-topo">
        <h3>{c.nome}</h3>
        <span class="grafico-faixa">
          de {valorDito(Math.min(...c.pontos.map((q) => q.valor)), c.unidade)} a {valorDito(Math.max(...c.pontos.map((q) => q.valor)), c.unidade)}
        </span>
      </div>
      <div
        class="grafico-tela"
        role="slider"
        tabIndex={0}
        aria-label={`${c.nome}, ano a ano`}
        aria-valuemin={c.pontos[0]!.ano}
        aria-valuemax={c.pontos[n - 1]!.ano}
        aria-valuenow={p.ano}
        aria-valuetext={`${p.ano}: ${valorDito(p.valor, c.unidade)}`}
        onPointerDown={(e) => {
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
          tocar(e);
        }}
        onPointerMove={(e) => (e.buttons || e.pointerType === 'touch') && tocar(e)}
        onKeyDown={tecla}
      >
        <svg viewBox={`0 0 ${L} ${A}`} preserveAspectRatio="none" aria-hidden="true">
          {min < 0 && max > 0 && <line class="grafico-zero" x1="0" x2={L} y1={y(0)} y2={y(0)} />}
          {marcas.map((m) => (
            <line class="grafico-grade" key={m.ano} x1={x(m.idade)} x2={x(m.idade)} y1="0" y2={A} />
          ))}
          <line class="grafico-mira" x1={x(i)} x2={x(i)} y1="0" y2={A} />
          <path class="grafico-linha" d={linha} />
        </svg>
        <span class="grafico-ponto" style={{ left: `${(x(i) / L) * 100}%`, top: `${(y(p.valor) / A) * 100}%` }} />
      </div>
      <div class="grafico-anos" aria-hidden="true">
        {marcas.map((m) => (
          <span key={m.ano} style={{ left: `${(x(m.idade) / L) * 100}%` }} class={m.idade === 0 ? 'primeiro' : m.idade === n - 1 ? 'ultimo' : ''}>
            {m.ano}
          </span>
        ))}
      </div>
      <div class="grafico-leitura">
        <button type="button" class="grafico-passo" aria-label="Ano anterior" disabled={i === 0} onClick={() => aoEscolher(i - 1)}>
          ‹
        </button>
        <p aria-live="polite">
          <b>
            {p.ano} · {anos(p.idade)}
          </b>
          <span class="grafico-valor">
            {valorDito(p.valor, c.unidade)}
            {c.id === 'divida' ? ' do PIB' : ''}
          </span>
          {antes && <span class="grafico-variacao">{variacaoDita(p.valor - antes.valor, c.unidade)} no ano</span>}
        </p>
        <button type="button" class="grafico-passo" aria-label="Ano seguinte" disabled={i === n - 1} onClick={() => aoEscolher(i + 1)}>
          ›
        </button>
      </div>
      <p class="grafico-historia">{p.entrada ? curto(p.entrada.texto) : 'O livro não conta nada deste ano.'}</p>
    </section>
  );
}

/** Os gráficos da vida e do país (I-80, I-119): uma linha por indicador, e o toque num ponto conta o ano. */
export function Graficos({ vida, aoFechar }: { vida: EstadoVida; aoFechar: () => void }) {
  const [aba, setAba] = useState<'vida' | 'pais'>('vida');
  const curvas = useMemo(() => (aba === 'vida' ? DA_VIDA : DO_PAIS).map((id) => curva(vida, id)), [vida, aba]);
  const [escolhido, setEscolhido] = useState<number | null>(null);
  const i = Math.min(escolhido ?? vida.idade, vida.idade);
  return (
    <Folha id="titulo-graficos" titulo="Gráficos" classe="graficos" aoFechar={aoFechar}>
      <div class="graficos-abas">
        <button type="button" aria-pressed={aba === 'vida'} onClick={() => setAba('vida')}>
          A sua vida
        </button>
        <button type="button" aria-pressed={aba === 'pais'} onClick={() => setAba('pais')}>
          O país
        </button>
      </div>
      <p class="meta">Toque numa curva para ver o ano, o valor e o que aconteceu ali. Os valores em reais são de hoje.</p>
      {curvas.map((c) => (
        <Grafico key={c.id} c={c} i={i} aoEscolher={setEscolhido} />
      ))}
    </Folha>
  );
}

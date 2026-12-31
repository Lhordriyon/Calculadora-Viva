import { useEffect, useRef } from 'preact/hooks';
import { aparenciaDe, chaveDoRosto } from '../arte/elenco.ts';
import { retrato, type Aparencia } from '../arte/gente.ts';
import { bicho } from '../arte/objetos.ts';
import { Quadro, sorte } from '../arte/quadro.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { pintar, pontosDaTela, semMovimento } from './pintar.ts';
import { gravarRostos, rostos } from './rostos.ts';

/** Um desenho que se mexe, na escala inteira mais perto do tamanho pedido. */
export function Desenho({ w, h, tamanho, desenhar, passo = 160, classe = '', rotulo }: { w: number; h: number; tamanho: number; desenhar: (t: number) => Quadro; passo?: number; classe?: string; rotulo?: string }) {
  const tela = useRef<HTMLCanvasElement>(null);
  const atual = useRef(desenhar);
  atual.current = desenhar;
  const k = Math.max(1, Math.round((tamanho * pontosDaTela()) / w)) / pontosDaTela();
  useEffect(() => {
    const c = tela.current;
    if (!c) return;
    let t = 0;
    const quadro = (): void => pintar(c, atual.current(t));
    quadro();
    if (semMovimento()) return;
    let visivel = true;
    const olho = typeof IntersectionObserver === 'function' ? new IntersectionObserver(([e]) => (visivel = e?.isIntersecting ?? true)) : null;
    olho?.observe(c);
    const relogio = setInterval(() => {
      t++;
      if (visivel && !document.hidden) quadro();
    }, passo);
    return () => {
      clearInterval(relogio);
      olho?.disconnect();
    };
  }, [passo]);
  useEffect(() => {
    if (tela.current) pintar(tela.current, desenhar(0));
  }, [desenhar]);
  return <canvas ref={tela} class={`desenho ${classe}`.trim()} style={{ width: `${w * k}px`, height: `${h * k}px` }} {...(rotulo ? { role: 'img', 'aria-label': rotulo } : { 'aria-hidden': 'true' })} />;
}

/** O retrato de uma pessoa: pisca, respira e envelhece com ela. */
export function Retrato({ aparencia, tamanho = 48, semente = '', fundo = 25 }: { aparencia: Aparencia; tamanho?: number; semente?: string; fundo?: number }) {
  const fase = Math.floor(sorte(semente, 'pisca') * 24);
  return <Desenho w={32} h={32} tamanho={tamanho} classe="retrato" desenhar={(t) => retrato(aparencia, { pisca: (t + fase) % 25 === 0, respira: ((t + fase) >> 3) % 2 }, fundo)} />;
}

export function Rosto({ vida, id, tamanho = 48 }: { vida: EstadoVida; id: string; tamanho?: number }) {
  const en = vida.entidades[id];
  useEffect(gravarRostos);
  if (!en) return null;
  if (en.tipo === 'animal') {
    return <Desenho w={26} h={22} tamanho={tamanho * 0.82} classe="retrato" desenhar={(t) => comFundo(bicho(en.nome, t))} />;
  }
  const morto = en.vivo === false;
  return (
    <span class={`rosto${morto ? ' partiu' : ''}`}>
      <Retrato aparencia={aparenciaDe(vida, id, rostos)} semente={chaveDoRosto(en)} tamanho={tamanho} fundo={morto ? 3 : ['eu'].includes(id) ? 26 : 25} />
    </span>
  );
}

function comFundo(b: Quadro): Quadro {
  const q = new Quadro(b.w, b.h, 25);
  q.colar(b, 0, 0);
  return q;
}

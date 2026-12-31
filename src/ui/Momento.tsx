import { useEffect, useMemo, useRef } from 'preact/hooks';
import { aparenciaDe } from '../arte/elenco.ts';
import type { Epoca } from '../arte/epoca.ts';
import { retrato, type Aparencia } from '../arte/gente.ts';
import { ALTURA_DO_MOMENTO, MOMENTOS, pintarMomento, type Elenco, type Momento } from '../arte/momentos.ts';
import { nivelDaCasa } from '../arte/onde.ts';
import type { Chegou } from '../arte/quando.ts';
import { Quadro } from '../arte/quadro.ts';
import { noGenero } from '../motor/carreira.ts';
import { cargoDe } from '../motor/poder.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { eraDe } from '../motor/eras.ts';
import { nacaoOndeMora } from '../motor/fora.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { Desenho } from './Rosto.tsx';
import { rostos } from './rostos.ts';
import { vibrar } from './vibrar.ts';

const anos = (n: number): string => (n === 1 ? '1 ano' : `${n} anos`);
const primeiro = (nome: string): string => nome.split(' ')[0] ?? nome;
const oa = (vida: EstadoVida, o: string, a: string): string => (vida.entidades['eu']!.genero === 'f' ? a : o);

/** O título e a frase de cada momento, tirados do estado: nada aqui é sorteado. */
export function dizer(m: Chegou, vida: EstadoVida, c: Conteudo): { titulo: string; frase: string } {
  const e = vida.entidades; const eu = e['eu']!;
  const quem = m.quem ? e[m.quem] : undefined;
  const nome = quem ? primeiro(quem.nome) : '';
  switch (m.id) {
    case 'casamento': return { titulo: 'Casamento', frase: nome ? `Você e ${nome}. Daqui em diante, a vida é contada no plural.` : 'Daqui em diante, a vida é contada no plural.' };
    case 'prisao': return { titulo: oa(vida, 'Preso', 'Presa'), frase: 'A porta fechou por fora. Lá fora, a vida segue sem você.' };
    case 'fama': return { titulo: 'Fama', frase: 'O país sabe o seu nome. Quem não gosta de você, também.' };
    case 'falencia': return { titulo: 'Falência', frase: 'As portas fecharam. O letreiro ainda fica lá uns meses.' };
    case 'morte': return { titulo: primeiro(eu.nome), frase: `${eu.nascimento ?? vida.ano - vida.idade}–${vida.ano}. A história continua em quem ficou.` };
    case 'filho': return { titulo: nome || 'Chegou', frase: 'A casa nunca mais vai ficar em silêncio.' };
    case 'formatura': return { titulo: 'Formatura', frase: 'O diploma traz o seu nome inteiro, escrito sem erro.' };
    case 'luto': return { titulo: nome || 'Luto', frase: `${quem?.nascimento ? `${quem.nascimento}–${vida.ano}. ` : ''}O que ficou por dizer fica com você.` };
    case 'posse': { const cargo = cargoDe(vida, c); return { titulo: 'Posse', frase: `Você agora é ${cargo ? noGenero(cargo.nome, eu.genero) : 'quem manda'}. A cadeira é sua; a conta também.` }; }
    case 'milhao': return { titulo: 'Um milhão', frase: 'O patrimônio passou de R$ 1 milhão. O segundo vem mais fácil.' };
    case 'partida': { const la = nacaoOndeMora(vida, c); return { titulo: la?.nome ?? 'Partida', frase: `Uma mala, um passaporte e ${la?.cidade ?? 'uma cidade nova'}. Começa tudo de novo.` }; }
    case 'aposentadoria': return { titulo: 'Aposentadoria', frase: 'Último dia de trabalho. Amanhã o despertador não toca.' };
  }
}
/** Quem aparece e como se veste em cada momento. */
export function elencoDe(m: Chegou, vida: EstadoVida, c: Conteudo): Elenco {
  const e = vida.entidades; const eu = e['eu']!;
  const mulher = eu.genero === 'f';
  const base = aparenciaDe(vida, 'eu', rostos, false);
  const roupas: Partial<Record<Momento, Partial<Aparencia>>> = {
    casamento: { roupa: mulher ? 'noiva' : 'noivo', estado: 'feliz' }, prisao: { roupa: 'preso', estado: 'preso' }, fama: { roupa: 'palco', estado: 'famoso' }, formatura: { roupa: 'beca', estado: 'feliz' },
    posse: { roupa: e['eu']!.q['monarca'] || e['eu']!.q['principe'] ? 'realeza' : 'presidente', estado: 'feliz' }, milhao: { roupa: 'terno', estado: 'feliz' }, aposentadoria: { roupa: 'linho', estado: 'feliz' }, filho: { estado: 'feliz' }, luto: { roupa: 'luto', estado: 'luto' }, morte: { estado: 'saudavel' },
  };
  const veste = roupas[m.id] ?? {};
  const semTinta = veste.roupa ? { tinta: undefined } : {};
  const amor = e['amor'] && e['amor'].vivo !== false ? aparenciaDe(vida, 'amor', rostos, false) : undefined;
  const par = m.id === 'casamento' && amor ? { ...amor, roupa: e['amor']!.genero === 'f' ? ('noiva' as const) : ('noivo' as const), estado: 'feliz' as const, tinta: undefined } : m.id === 'filho' && amor ? { ...amor, estado: 'feliz' as const } : undefined;
  const quem = m.quem && e[m.quem] ? aparenciaDe(vida, m.quem, rostos, true) : undefined;
  let foto: Quadro | undefined;
  if (m.id === 'luto' && quem) { foto = new Quadro(16, 16, 255); foto.colar(retrato(quem, {}), -8, -10, false); }
  return { eu: { ...base, ...veste, ...semTinta }, par, bebe: m.id === 'filho' && quem ? { ...quem, idade: 0, roupa: 'body' } : undefined, foto, nome: primeiro(eu.nome), iso: nacaoOndeMora(vida, c)?.iso, nivel: nivelDaCasa(vida), era: eraDe(vida, c).id as Epoca, semente: vida.semente };
}

const CHAVE = 'trajetoria.momentos';
const ler = (chave: string): string | null => { try { return localStorage.getItem(chave); } catch { return null; } };
const gravar = (chave: string, valor: string): void => { try { localStorage.setItem(chave, valor); } catch { /* sem espaço: o momento só aparece de novo */ } };
/** A chave do menu: quem prefere a vida sem pausas desliga as telas cheias. */
export const momentosLigados = (): boolean => ler(CHAVE) !== '0';
export const ligarMomentos = (sim: boolean): void => gravar(CHAVE, sim ? '1' : '0');
/** Os que só valem uma vez na vida ficam anotados no aparelho, por vida: sair e voltar não repete a festa. */
const vistos = (vida: EstadoVida): string => `${CHAVE}.${vida.semente}.${vida.entidades['eu']?.nascimento ?? 0}`;
export const momentoJaVisto = (vida: EstadoVida, id: Momento): boolean => (ler(vistos(vida)) ?? '').split(',').includes(id);
export const marcarMomento = (vida: EstadoVida, id: Momento): void => gravar(vistos(vida), [...(ler(vistos(vida)) ?? '').split(',').filter(Boolean), id].join(','));
/** A régua da tela e a tela de novidades abrem um momento pelo endereço: `#momento=casamento`. */
export function momentoDeTeste(): Chegou[] {
  const m = typeof location === 'object' ? /#momento=([a-z]+)(?::([a-z0-9]+))?/.exec(location.hash) : null;
  return m && (MOMENTOS as readonly string[]).includes(m[1]!) ? [{ id: m[1] as Momento, ...(m[2] ? { quem: m[2] } : {}) }] : [];
}

/** O momento grande: a tela inteira, a cena que se mexe, uma frase e um botão. */
export function TelaDoMomento({ momento, vida, conteudo, aoFechar }: { momento: Chegou & { previa?: boolean }; vida: EstadoVida; conteudo: Conteudo; aoFechar: () => void }) {
  const elenco = useMemo(() => elencoDe(momento, vida, conteudo), [momento, vida, conteudo]);
  const fala = useMemo(() => dizer(momento, vida, conteudo), [momento, vida, conteudo]);
  const largura = typeof innerWidth === 'number' ? Math.min(innerWidth, 560) : 390;
  const botao = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    vibrar(momento.id === 'morte' || momento.id === 'luto' ? 'morte' : 'marco');
    botao.current?.focus();
  }, []);
  // A cena inteira tem 200 de largura: a tela mostra o meio, e o que sobra dos lados some sem deixar faixa vazia.
  const desenhar = useMemo(() => (t: number): Quadro => {
    const q = new Quadro(200, ALTURA_DO_MOMENTO, 9);
    pintarMomento(q, momento.id, t, elenco);
    return q;
  }, [momento, elenco]);
  return (
    <div class="momento" data-momento={momento.id} role="dialog" aria-modal="true" aria-labelledby="titulo-momento">
      <div class="momento-cena">
        <Desenho w={200} h={ALTURA_DO_MOMENTO} tamanho={largura * 1.25} desenhar={desenhar} passo={125} />
      </div>
      <div class="momento-texto">
        <div class="momento-fala">
          <p class="momento-quando">
            {momento.previa ? 'Prévia · ainda não aconteceu' : `${vida.ano} · ${anos(vida.idade)}`}
          </p>
          <h2 id="titulo-momento">{fala.titulo}</h2>
          <p>{fala.frase}</p>
        </div>
        <button ref={botao} class="botao" type="button" onClick={aoFechar}>
          {momento.previa ? 'Voltar' : 'Continuar'}
        </button>
      </div>
    </div>
  );
}

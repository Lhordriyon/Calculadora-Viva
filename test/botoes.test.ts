/**
 * Nenhum toque fica sem resposta (I-311, I-314): nas folhas, o botão que não pode agora é `aria-disabled` e diz por quê; o
 * `disabled` do navegador engole o toque calado. E o que só diz como o conselho deve agir vale com a pergunta do ano aberta.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { empresasDe } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { cadeira } from '../src/motor/laboratorio.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
/** Onde o desligado do navegador é certo: a criação da vida, o cartão do fim e as opções do palco, que mostram o motivo ao lado. */
const PODEM = ['Abertura.tsx', 'CartaoVida.tsx', 'Palco.tsx'];

describe('todo toque responde', () => {
  it('nenhuma folha tem botão que engole o toque', () => {
    const mudos = readdirSync('src/ui')
      .filter((f) => f.endsWith('.tsx') && !PODEM.includes(f))
      .filter((f) => /\sdisabled[={\s]/.test(readFileSync(`src/ui/${f}`, 'utf8')));
    expect(mudos).toEqual([]);
  });

  it('com a pergunta do ano aberta, as preferências do conselho valem e o dinheiro espera, com o motivo', () => {
    const e = nascer(c, { semente: 7, ano: 2026 });
    while (e.vivo && e.idade < 30) {
      avancarAno(e, c);
      while (e.vivo && e.pendente) escolher(e, c, e.pendente!.opcoes.findIndex((o) => o.disponivel));
    }
    const eu = e.entidades['eu']!;
    const falta = 2_000_000 - eu.n['dinheiro']!;
    eu.n['dinheiro'] = 2_000_000;
    e.entidades['mercado']!.n['dinheiro']! -= falta;
    operar(e, c, { tipo: 'abrir', setor: 'servicos', valor: 500_000 } as Operacao);
    for (let i = 0; i < 20 && e.vivo && !e.pendente; i++) avancarAno(e, c);
    expect(e.pendente).not.toBeNull();
    expect(empresasDe(e).length).toBeGreaterThan(0);
    const faz = (op: Operacao): void => {
      expect(motivoParaNaoOperar(e, c, op)).toBeNull();
      operar(e, c, op);
    };
    faz({ tipo: 'sisic', ativo: true, completo: true, parcial: false });
    faz({ tipo: 'horizonte', acao: 'controle', meta: 75 });
    faz({ tipo: 'horizonte', acao: 'prioridade', via: 'crescer' });
    faz({ tipo: 'horizonte', acao: 'cadeira', pasta: 'auditoria' });
    expect(cadeira(e, 'auditoria')).toBe(true);
    expect(motivoParaNaoOperar(e, c, { tipo: 'aplicar', valor: 1000 } as Operacao)).toMatch(/pergunta do ano/);
    expect(e.pendente).not.toBeNull();
    escolher(e, c, e.pendente!.opcoes.findIndex((o) => o.disponivel));
  });
});

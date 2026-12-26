/** O que a empresa paga a quem é dono (salario.ts), os negócios que ela pode abrir (negocios.ts) e a porta para a Expansão. */
import { useState } from 'preact/hooks';
import { donaDe, empresasDe } from '../motor/campos.ts';
import { livreDe, num, operadora } from '../motor/frentes.ts';
import { custoDoNegocio, estruturaDoNegocio, negociosDo, quantosNegocios, temNegocio } from '../motor/negocios.ts';
import { bonusNaMesa, RESPOSTAS_AO_BONUS, salarioDoDono, SALARIOS_DO_DONO, type RespostaAoBonus } from '../motor/salario.ts';
import { formatarDinheiro as reais } from '../motor/texto.ts';
import type { Entidade, EstadoVida } from '../motor/tipos.ts';
import { Escolha, Fazer, type PropsDaFrente } from './Fazer.tsx';

/** O salário do último ano que a empresa pagou a quem joga. */
function ultimoSalario(vida: EstadoVida): number {
  for (let i = vida.historico.length - 1; i >= 0 && vida.historico[i]!.ano >= vida.ano - 1; i--) {
    const v = (vida.historico[i]!.mudancas ?? []).reduce((s, m) => s + (m.c === 'eu.dinheiro' && m.r === 'pro_labore' ? (m.d ?? 0) : 0), 0);
    if (v > 0) return v;
  }
  return 0;
}

export function SalarioDoDono(p: PropsDaFrente) {
  const { vida } = p;
  if (vida.idade < 18 || !empresasDe(vida).some((x) => donaDe(x) === 'eu')) return null;
  const parte = salarioDoDono(vida);
  const veio = ultimoSalario(vida);
  return (
    <fieldset class="grupo">
      <legend>O seu salário de dono</legend>
      <Escolha
        {...p}
        titulo="Parte do lucro que vira salário"
        atual={parte}
        opcoes={SALARIOS_DO_DONO.map((v) => ({ valor: v as number, nome: v === 0 ? 'Nada' : `${v}%` }))}
        op={(v) => ({ acao: 'salario', parte: v })}
        frase={`${veio > 0 ? `O último foi de ${reais(veio)}. ` : ''}Sai do caixa só depois da reserva da empresa, e só em ano de lucro. O que você não tira fica para ela crescer.`}
      />
    </fieldset>
  );
}

/** A oferta de bônus, no topo da aba: vale só neste ano. */
export function BonusDoDono(p: PropsDaFrente) {
  const bonus = bonusNaMesa(p.vida);
  if (!bonus) return null;
  return (
        <div class="confirmar">
          <p>
            <b>{bonus.empresa.nome} oferece um bônus de {reais(bonus.valor)}.</b> Foi o melhor ano dela. A oferta vale até o fim do ano; sem resposta, o dinheiro fica no caixa.
          </p>
          {(Object.keys(RESPOSTAS_AO_BONUS) as RespostaAoBonus[]).map((r) => (
            <div key={r}>
              <Fazer {...p} op={{ acao: 'bonus', resposta: r }} secundario={r !== 'aceitar'}>
                {RESPOSTAS_AO_BONUS[r].nome}
              </Fazer>
              <p class="nota">{RESPOSTAS_AO_BONUS[r].frase}</p>
            </div>
          ))}
        </div>
  );
}

export function NegociosDaEmpresa({ emp, ...p }: PropsDaFrente & { emp: Entidade }) {
  const { vida, conteudo } = p;
  const [tudo, setTudo] = useState(false);
  const lista = negociosDo(conteudo, emp.t['setor']);
  if (emp.q['holding'] || lista.length === 0) return null;
  const abertos = quantosNegocios(emp);
  // Os três próximos que ela ainda não tem, do mais barato para cima: a lista inteira só quando se pede.
  const faltam = lista.map((d, i) => ({ d, i })).filter((x) => !temNegocio(emp, x.i)).sort((a, b) => a.d.custo - b.d.custo);
  const livre = livreDe(vida, emp);
  const cabem = faltam.filter((x) => custoDoNegocio(vida, x.d) <= livre).slice(-3);
  const mostra = tudo ? faltam : cabem.length > 0 ? cabem : faltam.slice(0, 1);
  return (
    <section class="negocios">
      <h4>
        Novos negócios · {abertos} de {lista.length}
      </h4>
      {abertos > 0 && <p class="nota">Já faz: {lista.filter((_, i) => temNegocio(emp, i)).map((d) => d.nome.charAt(0).toLowerCase() + d.nome.slice(1)).join(', ')}.</p>}
      {mostra.map(({ d }) => (
        <div class="bem-meu" key={d.id}>
          <p>
            <b>{d.nome}</b> · {reais(custoDoNegocio(vida, d))}
          </p>
          <p class="nota">
            {d.frase} Dá para vender até {reais(estruturaDoNegocio(vida, conteudo, emp, d))} a mais por ano.
          </p>
          <Fazer {...p} op={{ acao: 'negocio', empresa: emp.id, id: d.id }} secundario>
            Abrir
          </Fazer>
        </div>
      ))}
      {faltam.length > mostra.length && (
        <button type="button" class="chip-origem" onClick={() => setTudo(true)}>
          Ver os {faltam.length}
        </button>
      )}
    </section>
  );
}

/** A porta da Expansão: diz o que há lá em uma linha. */
export function PortalDaExpansao({ vida, abrir }: { vida: EstadoVida; abrir: () => void }) {
  if (!vida.vivo || vida.idade < 18) return null;
  const x = operadora(vida);
  const feitos = num(vida, 'feitos');
  return (
    <button type="button" class="hz-portal expansao-portal" onClick={abrir}>
      <span>
        <b>Expansão</b>
        <small>{x ? `Outros países, ciência e espaço${feitos > 0 ? ', e os seus feitos' : ''}` : 'O que dá para fazer com muito dinheiro'}</small>
      </span>
      <span aria-hidden="true">›</span>
    </button>
  );
}

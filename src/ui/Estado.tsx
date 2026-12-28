/** O Estado por dentro (os ministérios e as autarquias) e as licitações, para a folha País. */
import { useState } from 'preact/hooks';
import { ANOS_DE_CONTRATO, chanceDoLance, contratoAte, editaisDoAno, ehAutonoma, emContrato, fiadora, MINISTERIOS, ministroDe, PERFIS_DE_MINISTRO, PRECOS_DO_LANCE, type PerfilDeMinistro, type PrecoDoLance } from '../motor/estado.ts';
import { empresasDe, refDaEmpresa } from '../motor/campos.ts';
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import { num, orgao, txt } from '../motor/frentes.ts';
import { motivoParaNaoGovernar } from '../motor/pais.ts';
import { formatarDinheiro as reais } from '../motor/texto.ts';
import { Escolha, Fazer, type PropsDaFrente } from './Fazer.tsx';

/** Como o órgão anda, em palavra. */
function andamento(v: number): string {
  return v >= 0.6 ? 'funciona muito bem' : v >= 0.2 ? 'funciona bem' : v > -0.1 ? 'funciona como sempre' : 'funciona mal';
}

export function Ministerios(p: PropsDaFrente) {
  const { vida, conteudo } = p;
  const governa = motivoParaNaoGovernar(vida, conteudo) === null;
  const [aberto, setAberto] = useState<string | null>(null);
  return (
    <>
      <p class="nota ensina">
        {governa
          ? 'Você nomeia quem cuida de cada área. O técnico entrega mais, o político dá votos, o de confiança obedece. Uma autarquia autônoma continua boa depois que você sai.'
          : 'Quem governa nomeia os ministros. As autarquias autônomas não trocam de mãos com a eleição.'}
      </p>
      <ul class="vagas" aria-label="Ministérios">
        {MINISTERIOS.map((m) => {
          const perfil = ministroDe(vida, m.id);
          const livre = ehAutonoma(vida, m.id);
          return (
            <li key={m.id}>
              <button type="button" class="vaga" aria-expanded={aberto === m.id} onClick={() => setAberto(aberto === m.id ? null : m.id)}>
                <b>{m.nome}</b>
                <small>
                  {andamento(orgao(vida, m.id))}
                  {perfil ? ` · ministro ${{ tecnico: 'técnico', politico: 'político', aliado: 'de confiança' }[perfil]}` : ''}
                  {livre ? ' · autarquia autônoma' : ''}
                </small>
              </button>
              {aberto === m.id && (
                <div class="empresa-cartao">
                  <p class="nota">
                    Secretarias: {m.secretarias.join(' e ')}. Autarquia: {m.autarquia}. Muda {m.muda}.
                  </p>
                  {governa && (
                    <>
                      <Escolha
                        {...p}
                        titulo="Quem você põe no ministério"
                        atual={perfil}
                        opcoes={(Object.keys(PERFIS_DE_MINISTRO) as PerfilDeMinistro[]).map((k) => ({ valor: k as PerfilDeMinistro | '', nome: PERFIS_DE_MINISTRO[k].nome }))}
                        op={(v) => ({ acao: 'ministro', orgao: m.id, perfil: v as PerfilDeMinistro })}
                        frase={perfil ? PERFIS_DE_MINISTRO[perfil].frase : 'Ainda sem nomeação sua.'}
                      />
                      <Escolha
                        {...p}
                        titulo={m.autarquia}
                        atual={livre ? 'sim' : 'nao'}
                        opcoes={[
                          { valor: 'nao', nome: 'Responde a você' },
                          { valor: 'sim', nome: 'Autônoma' },
                        ]}
                        op={(v) => ({ acao: 'autonomia', orgao: m.id, sim: v === 'sim' })}
                        frase="Com autonomia, muda um pouco menos com o seu ministro e guarda o que conquistou no próximo governo."
                      />
                    </>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function Licitacoes(p: PropsDaFrente) {
  const { vida, conteudo } = p;
  const [preco, setPreco] = useState<PrecoDoLance>('justo');
  const [pedidos, setPedidos] = useState<string[]>([]);
  const editais = editaisDoAno(vida, conteudo);
  const contratos = conteudo.frentes.obras.filter((o) => emContrato(vida, o.id));
  const ficaram = editais.filter((x) => pedidos.includes(x.obra.id) && num(vida, `lance_${x.obra.id}`) !== vida.ano);
  const abertos = editais.filter((x) => motivoParaNaoOperar(vida, conteudo, { tipo: 'frente', acao: 'lance', id: x.obra.id, preco }) === null);
  return (
    <>
      <p class="nota ensina">
        O governo paga empresas para fazer o que falta ao país. Quem ganha recebe por {ANOS_DE_CONTRATO} anos, e a concorrência perde espaço enquanto o contrato durar. A obra entregue melhora o país.
      </p>
      {contratos.length > 0 && (
        <fieldset class="grupo">
          <legend>Os seus contratos</legend>
          {contratos.map((o) => (
            <p key={o.id}>
              <b>{o.nome}</b> · {empresasDe(vida).find((x) => refDaEmpresa(x) === txt(vida, `licd_${o.id}`))?.nome ?? 'a empresa'} recebe {reais(num(vida, `licv_${o.id}`))} por ano, até {contratoAte(vida, o.id)}
            </p>
          ))}
        </fieldset>
      )}
      <div class="escolha-unica">
        <h4>O seu preço</h4>
        <div class="escolhas-origem" role="group" aria-label="O seu preço">
          {(Object.keys(PRECOS_DO_LANCE) as PrecoDoLance[]).map((k) => (
            <button type="button" class="chip-origem" key={k} aria-pressed={preco === k} onClick={() => setPreco(k)}>
              {PRECOS_DO_LANCE[k].nome}
            </button>
          ))}
        </div>
        <p class="nota">{PRECOS_DO_LANCE[preco].frase}</p>
      </div>
      {abertos.length < 2 && editais.length > 1 && (
        <p class="nota">Quando houver mais de um edital ao seu alcance, aparece aqui o botão que disputa todos de uma vez. Hoje {abertos.length === 1 ? 'só um está' : 'nenhum está'} ao alcance; o motivo dos outros vem embaixo de cada um.</p>
      )}
      {abertos.length > 1 && (
        <button type="button" class="botao" style="margin-bottom: 10px" onClick={() => (setPedidos(abertos.map((x) => x.obra.id)), p.aoOperar(abertos.map((x): Operacao => ({ tipo: 'frente', acao: 'lance', id: x.obra.id, preco }))))}>
          Disputar os {abertos.length} de uma vez
        </button>
      )}
      {ficaram.length > 0 && (
        <p class="aviso" role="status">
          {pedidos.length - ficaram.length} de {pedidos.length} disputados. Ficou de fora: {ficaram.map((x) => `${x.obra.nome} (${motivoParaNaoOperar(vida, conteudo, { tipo: 'frente', acao: 'lance', id: x.obra.id, preco }) ?? 'ainda dá para disputar'})`).join('; ')}.
        </p>
      )}
      {editais.map((x) => (
        <div class="bem-meu" key={x.obra.id}>
          <p>
            <b>{x.obra.nome}</b>
            {x.empresa && <> · {reais(x.valor)} por ano</>}
          </p>
          <p class="nota">
            Para acabar com {x.obra.falta}.{x.empresa ? ` ${x.empresa.nome} disputa, com ${Math.round(chanceDoLance(vida, conteudo, x.empresa, preco) * 100)}% de chance. Garantia de ${reais(x.garantia)}, posta por ${fiadora(vida, x.empresa, x.garantia)?.nome ?? x.empresa.nome}; quem perde deixa um quinto dela em papelada.` : ''}
          </p>
          <Fazer {...p} op={{ acao: 'lance', id: x.obra.id, preco }} secundario>
            Disputar
          </Fazer>
        </div>
      ))}
    </>
  );
}

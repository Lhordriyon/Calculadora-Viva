/** Publica a mesma lista da Oficina sem copiar 3.000 fichas para o save. */
import { readFileSync, writeFileSync } from 'node:fs';
import { projeto, PRESSOES, TOTAL } from '../src/motor/atlas.ts';
import { ensaio, RAMOS } from '../src/motor/fronteiras.ts';

const linhas: string[] = [];
const nomes = new Set<string>();
function linha(...itens:(string|number)[]) {
  linhas.push(itens.map(v => '"' + String(v).replaceAll('"','""') + '"').join(','));
}
linha('Código','Área','Pesquisa','Público','Técnica','Sinal de demanda','Requisitos','Operação','Custo-base em R$','Preço-base em R$','Efeito','Hipótese','Método');
for (let id=1;id<=TOTAL;id++) {
  const p=projeto(id)!;
  if (nomes.has(p.nome)) throw Error('Projeto duplicado '+id);
  nomes.add(p.nome);
  linha(id,p.area,p.titulo,p.publico,p.forma,PRESSOES[p.nicho]![0],
    p.precisa.map(k=>ensaio(k)!.nome).join(' + '),RAMOS[p.ramo].nome,p.custo,p.preco,p.efeito,p.teste,p.objetivo);
}
const csv=linhas.join('\n')+'\n';
const arquivo='docs/oficina.csv';
if (process.argv.includes('--conferir')) {
  if (readFileSync(arquivo,'utf8')!==csv) throw Error('Atualize o catálogo com node scripts/catalogo.ts');
} else writeFileSync(arquivo,csv);
console.log(nomes.size+' fichas distintas · '+arquivo);

/**
 * A jogada de verdade (I-308): vidas inteiras jogadas na build, no navegador, tocando os botões que a pessoa toca, e o
 * que apareceu na linha do tempo guardado linha por linha. `npm run panteao -- --telas=PASTA` confere essas telas com o
 * livro da vida e conta de cada lei o que foi visto. A build tem de estar no ar (`npx vite build && npx vite preview`).
 *
 * `node scripts/jogada.cjs URL PASTA [familias] [gerações]`
 */
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const [url, pasta, familias = '8', geracoes = '2'] = process.argv.slice(2);
if (!url || !pasta) throw new Error('uso: node scripts/jogada.cjs URL PASTA [familias] [gerações]');
fs.mkdirSync(pasta, { recursive: true });

/** Um sorteio próprio, para a mesma jogada poder ser repetida. */
function sorteio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

async function familia(navegador, f) {
  const r = sorteio(1000 + f);
  const p = await navegador.newPage({ viewport: { width: 360, height: 780 } });
  const erros = [];
  p.on('pageerror', (e) => erros.push(String(e)));
  p.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
  await p.goto(url);
  await p.getByRole('button', { name: /^Nascer|Nascer/ }).first().click();
  for (let g = 0; g < Number(geracoes); g++) {
    const tela = {};
    const jogo = p.locator('.palco');
    await jogo.first().waitFor({ timeout: 15000 });
    let parado = 0;
    for (let passo = 0; passo < 9000; passo++) {
      const feito = await p.evaluate(({ a, b }) => {
        const linhas = [...document.querySelectorAll('.linha-do-tempo li.ano')].slice(-14).map((li) => [li.dataset.id, li.innerText]);
        const visivel = (x) => !x.disabled && x.getClientRects().length > 0;
        // Um aviso ou uma folha por cima: fecha.
        const folha = [...document.querySelectorAll('[role=dialog] button, .folha button')].find((x) => visivel(x) && /Fechar|Entendi|Continuar jogando|Agora não/.test(x.innerText + (x.getAttribute('aria-label') ?? '')));
        if (folha) return folha.click(), { linhas, tocou: 'fechar' };
        const palco = document.querySelector('.palco');
        if (!palco) return { linhas, tocou: null };
        const opcoes = [...palco.querySelectorAll('.opcoes .opcao, .opcoes-acao .verbo')].filter(visivel);
        if (opcoes.length > 0) return opcoes[Math.floor(a * opcoes.length)].click(), { linhas, tocou: 'opcao' };
        if ([...palco.querySelectorAll('button')].some((x) => /cartão da vida/.test(x.innerText))) return { linhas, fim: true };
        const responder = [...palco.querySelectorAll('button')].find((x) => visivel(x) && x.innerText.startsWith('Responder:'));
        if (responder && b < 0.5) return responder.click(), { linhas, tocou: 'responder' };
        const verbos = [...palco.querySelectorAll('.verbos .verbo')].filter(visivel);
        if (verbos.length > 0 && b < 0.75) return verbos[Math.floor(a * verbos.length)].click(), { linhas, tocou: 'verbo' };
        const viver = palco.querySelector('.viver');
        if (viver) return viver.click(), { linhas, tocou: 'viver' };
        const qualquer = [...palco.querySelectorAll('button')].filter(visivel)[0];
        if (qualquer) qualquer.click();
        return { linhas, tocou: qualquer ? 'outro' : null };
      }, { a: r(), b: r() });
      for (const [id, texto] of feito.linhas) if (id !== undefined) tela[id] = texto;
      if (feito.fim) break;
      parado = feito.tocou ? 0 : parado + 1;
      if (parado > 40) throw new Error(`família ${f}: nada para tocar`);
      await p.waitForTimeout(ESPERA);
    }
    await p.waitForTimeout(1500);
    const save = await p.evaluate(() => localStorage.getItem('trajetoria'));
    fs.writeFileSync(path.join(pasta, `f${f}-g${g}.json`), JSON.stringify({ save, tela, erros }));
    console.log(`família ${f}, geração ${g + 1}: ${Object.keys(tela).length} linhas na tela, ${erros.length} erros`);
    const seguir = p.getByRole('button', { name: /^Continuar como/ });
    if (!(await seguir.count())) break;
    await seguir.first().click();
    await p.waitForTimeout(600);
  }
  await p.close();
}
const ESPERA = 110;

(async () => {
  const navegador = await chromium.launch();
  const fila = Array.from({ length: Number(familias) }, (_, i) => i);
  let falhas = 0;
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (fila.length > 0) await familia(navegador, fila.shift()).catch((e) => (falhas++, console.error(String(e))));
  }));
  await navegador.close();
  if (falhas > 0) process.exit(1);
})();

import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// No GitHub Pages o jogo mora em /<repositório>/; o workflow passa BASE_PATH.
// O app Android (ALVO=android) leva os arquivos dentro do APK: caminhos relativos e sem service worker.
const android = process.env['ALVO'] === 'android';
const base = android ? './' : (process.env['BASE_PATH'] ?? '/');

/**
 * O que a página publicada pode carregar: só o que é dela. Um texto estranho num save importado não vira programa, e nada
 * sai do aparelho para outro endereço. Só no site: no app, a ponte do Capacitor entra na página por um script embutido.
 */
const POLITICA = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";
const politica = {
  name: 'politica-de-conteudo',
  apply: 'build' as const,
  transformIndexHtml: (html: string) => html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${POLITICA}" />`),
};

export default defineConfig({
  base,
  oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
  build: {
    target: 'es2022',
    outDir: android ? 'dist-android' : 'dist',
    // O acervo é estável entre atualizações do motor. Mantê-lo em um
    // arquivo próprio permite reaproveitar o cache e jogar sem conexão.
    rolldownOptions: {
      output: {
        // Em quatro partes: o aparelho só guarda para jogar sem internet o arquivo de até 2 MiB, e o acervo cresce (I-511).
        codeSplitting: {
          groups: [
            ...[['a', '[0-5]'], ['b', '[67]'], ['c', '8|9[0-4]'], ['d', '9[5-9]|[^0-9]']].map(([parte, comeco]) => ({
              name: `historias-${parte}`,
              test: new RegExp(`[\\\\/]conteudo[\\\\/]storylets[\\\\/](${comeco})`),
            })),
            // Os desenhos também: com as cenas da infância, o arquivo principal passou dos 2 MiB.
            { name: 'arte-historias', test: /[\\/]src[\\/]arte[\\/]encena[\\/](novas|depois)/ },
            { name: 'arte', test: /[\\/]src[\\/]arte[\\/]/ },
          ],
        },
      },
    },
  },
  plugins: [
    !android && politica,
    !android &&
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'script-defer',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Trajetória',
        short_name: 'Trajetória',
        description: 'Uma vida inteira em poucos minutos. Cada escolha deixa marca, e algumas voltam décadas depois.',
        lang: 'pt-BR',
        dir: 'ltr',
        start_url: '.',
        scope: '.',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#1a1322',
        background_color: '#1a1322',
        categories: ['games', 'entertainment'],
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});

/** A paleta única do jogo: 32 cores. O índice é a cor; `VAZIO` é o transparente. */
export const PALETA = [
  '#1a1322', '#2f2740', '#51486a', '#7d7690', '#aeaaba', '#dcd9dc', '#fdf8ec', // 0-6: o contorno, os cinzas e o branco
  '#fcdfc4', '#f2c19b', '#dd9f75', '#c17f55', '#a2623d', '#80492b', '#5f3422', '#43241b', // 7-14: a pele e a madeira
  '#8a2238', '#cc3a40', '#f0705a', // 15-17: vermelhos
  '#ef8d38', '#f8c747', '#fdeca0', // 18-20: laranja, ouro, creme
  '#1c463f', '#2f7a4c', '#69b04f', '#b8dc6b', // 21-24: verdes
  '#1e2d5a', '#2f60a8', '#509fdb', '#a6e0ef', // 25-28: azuis
  '#2b8f8e', '#7b3f91', '#e581ae', // 29-31: turquesa, roxo, rosa
] as const;
export const VAZIO = 255;

/** Um desenho em pixels: cada casa guarda o índice da cor. */
export class Quadro {
  w: number;
  h: number;
  p: Uint8Array;
  /** Onde está a cabeça de cada pessoa desenhada, para a câmera enquadrar (só quando alguém pede). */
  cabecas?: [number, number][];
  /** De onde a onde cada corpo vai, com as mãos e os pés: a câmera usa para não cortar ninguém na beira. */
  corpos?: [number, number][];
  /** As cores do sofá da casa de quem joga (encena/pecas.ts › sala). */
  sofa?: readonly [number, number, number] | undefined;
  constructor(w: number, h: number, cor: number = VAZIO) {
    this.w = w;
    this.h = h;
    this.p = new Uint8Array(w * h).fill(cor);
  }
  ler(x: number, y: number): number {
    return x < 0 || y < 0 || x >= this.w || y >= this.h ? VAZIO : this.p[y * this.w + x]!;
  }
  px(x: number, y: number, c: number): void {
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.p[(y | 0) * this.w + (x | 0)] = c;
  }
  ret(x: number, y: number, w: number, h: number, c: number): void {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c);
  }
  /** Pinta só onde já há desenho (a sombra que não sai do contorno). */
  sobre(x: number, y: number, w: number, h: number, c: number): void {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (this.ler(x + i, y + j) !== VAZIO) this.px(x + i, y + j, c);
  }
  moldura(x: number, y: number, w: number, h: number, dentro: number, borda = 0): void {
    this.ret(x, y, w, h, borda);
    this.ret(x + 1, y + 1, w - 2, h - 2, dentro);
  }
  elipse(cx: number, cy: number, rx: number, ry: number, c: number): void {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) if (((x - cx) / (rx + 0.3)) ** 2 + ((y - cy) / (ry + 0.3)) ** 2 <= 1) this.px(x, y, c);
  }
  linha(x0: number, y0: number, x1: number, y1: number, c: number): void {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) this.px(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
  }
  /** Um desenho em letras: cada letra é uma cor do mapa, o ponto é vazio. */
  letras(linhas: readonly string[], mapa: Record<string, number>, x: number, y: number, espelho = false): void {
    linhas.forEach((l, j) => {
      for (let i = 0; i < l.length; i++) {
        const c = mapa[l[espelho ? l.length - 1 - i : i]!];
        if (c !== undefined) this.px(x + i, y + j, c);
      }
    });
  }
  /** Dois tons em xadrez: a passagem de um para o outro. */
  trama(x: number, y: number, w: number, h: number, c: number, passo = 2): void {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((x + i + (y + j) * (passo === 2 ? 1 : 2)) % passo === 0) this.px(x + i, y + j, c);
  }
  colar(q: Quadro, x: number, y: number, espelho = false): void {
    for (let j = 0; j < q.h; j++) for (let i = 0; i < q.w; i++) {
      const c = q.p[j * q.w + (espelho ? q.w - 1 - i : i)]!;
      if (c !== VAZIO) this.px(x + i, y + j, c);
    }
  }
  recorte(x: number, y: number, w: number, h: number): Quadro {
    const r = new Quadro(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) r.p[j * w + i] = this.ler(x + i, y + j);
    return r;
  }
  /** O contorno escuro de 1 px em volta do que foi desenhado. */
  contorno(c = 0): void {
    const a = this.p.slice();
    const cheio = (x: number, y: number): boolean => x >= 0 && y >= 0 && x < this.w && y < this.h && a[y * this.w + x] !== VAZIO;
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (!cheio(x, y) && (cheio(x - 1, y) || cheio(x + 1, y) || cheio(x, y - 1) || cheio(x, y + 1))) this.px(x, y, c);
  }
}

/** Um número entre 0 e 1 tirado de uma semente e de um assunto: o mesmo desenho sai igual sempre. */
export function sorte(semente: number | string, assunto = ''): number {
  let h = 2166136261;
  for (const l of `${semente}|${assunto}`) h = Math.imul(h ^ l.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export const escolher = <T>(l: readonly T[], semente: number | string, assunto = ''): T => l[Math.floor(sorte(semente, assunto) * l.length)]!;

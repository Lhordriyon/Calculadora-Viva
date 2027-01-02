/** O que aconteceu, frase a frase: sem espaço para tudo, a tela do ano mostra as que cabem inteiras (App.tsx › rolar). */
export const frasesDe = (texto: string): string[] => texto.split(/(?<=[.!?…]["”)]?)\s+(?=["“(]?[A-ZÀ-Ú\d])/).filter(Boolean);

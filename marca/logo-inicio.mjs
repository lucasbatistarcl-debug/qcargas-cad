// Gera a logo da tela inicial, com fundo transparente, a partir de marca/logo-original.png (fundo branco).
// Uso, na raiz: npm i --no-save sharp && node marca/logo-inicio.mjs
// "claro" = para temas claros; "escuro" = o preto da logo vira quase branco.
import sharp from 'sharp';

const LARGURA = 928; // 2x os 464 px da tela: nítida também com o Windows em 200%
const PRETO = 26, BRANCO = 242;

const { data: p, info } = await sharp('marca/logo-original.png').removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const limite = (v) => Math.min(255, Math.max(0, v));
for (const nome of ['claro', 'escuro']) {
  const s = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    // Preto e laranja quase não têm azul e o fundo é branco: o azul diz quanto do pixel é logo.
    const a = Math.min(1, (255 - p[i * 3 + 2]) / (255 - PRETO));
    if (a < 0.06) continue;
    const cor = [0, 1, 2].map((k) => limite((p[i * 3 + k] - (1 - a) * 255) / a));
    const preto = Math.min(1, (255 - cor[0]) / (255 - PRETO));
    for (let k = 0; k < 3; k++) s[i * 4 + k] = limite(nome === 'claro' ? cor[k] : cor[k] + preto * (BRANCO - PRETO));
    s[i * 4 + 3] = Math.round(a * 255);
  }
  const recorte = await sharp(s, { raw: { width: w, height: h, channels: 4 } }).trim({ background: '#00000000', threshold: 60 }).png().toBuffer();
  const r = await sharp(recorte).resize({ width: LARGURA }).png({ compressionLevel: 9 }).toFile(`assets/logo-inicio-${nome}.png`);
  console.log(nome, r.width, r.height, r.size);
}

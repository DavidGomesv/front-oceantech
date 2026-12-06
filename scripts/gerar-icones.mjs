// Gera os ícones do site (aba do navegador e iOS) a partir da logo branca, sobre o verde da marca.
import sharp from 'sharp';

const VERDE = '#034d2d';
const logo = 'public/img/logo-branca.png';

async function icone(tamanho, saida) {
  const miolo = Math.round(tamanho * 0.72);
  const l = await sharp(logo).trim().resize({ width: miolo, height: miolo, fit: 'inside' }).toBuffer();
  await sharp({ create: { width: tamanho, height: tamanho, channels: 4, background: VERDE } })
    .composite([{ input: l, gravity: 'center' }])
    .png()
    .toFile(saida);
  console.log(saida, tamanho);
}

await icone(512, 'app/icon.png');
await icone(180, 'app/apple-icon.png');

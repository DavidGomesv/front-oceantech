// Reduz as fotos originais (até 16000px) para tamanhos web. Uso: node scripts/otimizar-imagens.mjs <pasta-origem>
import sharp from 'sharp';
import path from 'node:path';
const src = process.argv[2];
if (!src) throw new Error('Informe a pasta de origem (contendo general/ e projects/)');
const jobs = [
  ['general/capa.jpg', 'public/img/capa.jpg', 2400],
  ['projects/eletrica.jpg', 'public/img/projetos/eletrica.jpg', 1600],
  ['projects/automacao.jpg', 'public/img/projetos/automacao.jpg', 1600],
  ['projects/soldagem.jpg', 'public/img/projetos/soldagem.jpg', 1600],
  ['projects/caldeiraria.jpg', 'public/img/projetos/caldeiraria.jpg', 1600],
  ['projects/bobina.jpg', 'public/img/projetos/bobina.jpg', 1600],
  ['projects/preditiva.jpg', 'public/img/projetos/preditiva.jpg', 1600],
];
for (const [from, to, size] of jobs) {
  const info = await sharp(path.join(src, from), { limitInputPixels: false })
    .rotate()
    .resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(to);
  console.log(to, info.width + 'x' + info.height, Math.round(info.size / 1024) + 'KB');
}

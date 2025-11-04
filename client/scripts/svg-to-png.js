const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'public', 'images');
const outDir = path.join(__dirname, '..', 'public', 'images', 'pngs');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, {recursive:true});
fs.readdirSync(srcDir).forEach(f => {
  if (f.endsWith('.svg')){
    const inPath = path.join(srcDir, f);
    const outPath = path.join(outDir, f.replace('.svg','.png'));
    sharp(inPath).resize(512,512).png().toFile(outPath).then(()=> console.log('wrote', outPath)).catch(e=>console.error(e));
  }
});

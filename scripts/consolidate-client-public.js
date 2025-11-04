const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'server', 'client', 'public');
const dest = path.join(__dirname, '..', 'client', 'public');
if (!fs.existsSync(src)) { console.log('src not found', src); process.exit(0); }
if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
const files = fs.readdirSync(src);
files.forEach(f=>{
  const s = path.join(src,f);
  const d = path.join(dest,f);
  fs.copyFileSync(s,d);
  console.log('copied', f);
});
// attempt to remove server/client folder
const rimraf = (p)=>{
  if (!fs.existsSync(p)) return;
  const cur = fs.readdirSync(p);
  cur.forEach(name=>{
    const fp = path.join(p,name);
    if (fs.lstatSync(fp).isDirectory()) rimraf(fp); else fs.unlinkSync(fp);
  });
  fs.rmdirSync(p);
}
try{ rimraf(path.join(__dirname,'..','server','client','public')); rimraf(path.join(__dirname,'..','server','client')); console.log('removed server/client'); } catch(e){ console.log('remove failed', e.message); }
console.log('done');

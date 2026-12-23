// Bundle the static site into a single offline document. Run with Node 18+.
import fs from 'node:fs'
import path from 'node:path'
const read=file=>fs.readFileSync('dist/'+file,'utf8')
const types={'.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.pdf':'application/pdf','.bin':'application/octet-stream','.json':'application/json'}
const uri=file=>'data:'+types[path.extname(file)]+';base64,'+fs.readFileSync('dist/'+file).toString('base64')
const data=JSON.parse(read('projects.json'))
for(const p of data) {
  if(p.screens)for(const screen of p.screens)screen[0]=uri(screen[0])
  for(const prop of ['cover','screenshot','infographic']){
    if(p[prop])p[prop]=uri(p[prop])
  }
}
let html=read('index.html')
  .replace(/<link rel="preload".*?>/g,'')
  .replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,css)=>'<style>'+read(css).replace(/url\((fonts\/[^)]+)\)/g,(_,url)=>'url('+uri(url)+')')+'</style>')
  .replace(/<script src="(.*?)" defer><\/script>/g,'')
  .replace(/(href|src)="(Abul-Mahasin.pdf|media\/[^"]+)"/g,(_,attr,url)=>attr+'="'+uri(url)+'"')
  .replace(/ download>/g,' download="Abul-Mahasin.pdf">')
const scripts=['language.js','app.js','portrait.js','avatar.js'].map(file=>{
  let source=read(file)
  if(file==='language.js')source=source.replace('media/csmhr/review-id.svg',uri('media/csmhr/review-id.svg'))
  if(file==='avatar.js')source=source.replace(/media\/(?:views\/)?[a-z]+\.(?:bin|webp)/g,uri)
  if(file==='app.js') {
    source=source.replace(/fetch\(['"]projects.json['"]\).*?\.then\(items =>/,()=> 'Promise.resolve('+JSON.stringify(data)+').then(items =>')
  }
  return '<script>'+source.replace(/<\/script/gi,'<\\/script')+'\n</script>'
}).join('\n')
fs.writeFileSync('Abul-Mahasin.html',html.replace('</body>',()=>scripts+'\n</body>'))

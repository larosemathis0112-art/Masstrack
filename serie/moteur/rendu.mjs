// EP=ep01 OUT=<dossier> node moteur/rendu.mjs planche 1,5,9 <premier n°> <échelle>   -> images de contrôle
// OUT=<dossier> node moteur/rendu.mjs video <morceau> <total> <échelle>      -> un morceau de la vidéo
import http from 'http';import fs from 'fs';import path from 'path';import{spawn}from'child_process';import{createRequire}from'module';
const{chromium}=createRequire(import.meta.url)('playwright');
const[,,mode,a,b,k='1']=process.argv,root=process.cwd(),out=process.env.OUT;
if(!out)throw new Error('OUT manquant');fs.mkdirSync(out,{recursive:true});
const T={'.js':'text/javascript','.html':'text/html','.woff2':'font/woff2'};
const srv=http.createServer((q,s)=>{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});s.end(d)})}).listen(0,'127.0.0.1');
await new Promise(r=>srv.on('listening',r));
const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await br.newPage();pg.on('pageerror',e=>console.log('ERR',e.stack));
await pg.goto(`http://127.0.0.1:${srv.address().port}/moteur/index.html?k=${k}&ep=${process.env.EP||'ep01'}`);await pg.waitForFunction('window.PRET',null,{timeout:60000});
const img=async t=>Buffer.from(await pg.evaluate(t=>jpg(t),t),'base64');
if(mode==='planche'){let i=0;for(const t of a.split(',')){const s=Date.now();fs.writeFileSync(`${out}/p${String(+b+i++).padStart(3,'0')}.jpg`,await img(+t));if(i===3)console.log(t,Date.now()-s,'ms')}}
else{const FPS=30,N=Math.round(await pg.evaluate('FIN')*FPS),i0=Math.floor(N*a/b),i1=Math.floor(N*(+a+1)/b);
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-vf','scale=1080:1920:flags=lanczos','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',`${out}/m${String(a).padStart(2,'0')}.mp4`],{stdio:['pipe','inherit','inherit']});
  for(let i=i0;i<i1;i++)if(!ff.stdin.write(await img(i/FPS)))await new Promise(r=>ff.stdin.once('drain',r));
  ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('ok',a)}
await br.close();srv.close();

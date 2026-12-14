import http from 'node:http';
import {readFile,mkdir,writeFile,rename} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {timingSafeEqual,createHash} from 'node:crypto';
import {valid} from './lib/validation.mjs';
const root=path.dirname(fileURLToPath(import.meta.url));
const dataDir=path.resolve(process.env.DATA_DIR||path.join(root,'storage'));
const statePath=path.join(dataDir,'state.json');
const password=process.env.DASHBOARD_PASSWORD||'';
const host=process.env.HOST||(password?'0.0.0.0':'127.0.0.1');
if(!['127.0.0.1','localhost','::1'].includes(host)&&!password)throw Error('Isi DASHBOARD_PASSWORD sebelum membuka akses server ke jaringan.');
await mkdir(dataDir,{recursive:true});
let state;
try{state=JSON.parse(await readFile(statePath,'utf8'))}catch(e){if(e.code!=='ENOENT')throw e;state={data:JSON.parse(await readFile(path.join(root,'data/data-awal.json'),'utf8')),revision:0}}
if(!valid(state.data)||!Number.isInteger(state.revision))throw Error('Data server tidak valid. Pulihkan file cadangan.');
let queue=Promise.resolve();
const json=(res,status,data)=>{res.writeHead(status,{'content-type':'application/json;charset=utf-8','cache-control':'no-store'});res.end(JSON.stringify(data))};
const digest=s=>createHash('sha256').update(s).digest();
function authorize(req,res){if(!password)return true;const hdr=req.headers.authorization||'';let value='';if(hdr.startsWith('Basic ')){try{value=Buffer.from(hdr.slice(6),'base64').toString('utf8')}catch{}}const split=value.indexOf(':');const user=value.slice(0,split),pass=value.slice(split+1);if(split>=0&&user==='admin'&&timingSafeEqual(digest(pass),digest(password)))return true;res.writeHead(401,{'www-authenticate':'Basic realm="TIFA Anggaran Distribusi", charset="UTF-8"'});res.end('Login diperlukan.');return false}
async function body(req){let chunks=[],length=0;for await(const chunk of req){length+=chunk.length;if(length>4_000_000)throw Object.assign(Error('Data terlalu besar'),{status:413});chunks.push(chunk)}try{return JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{throw Object.assign(Error('JSON tidak valid'),{status:400})}}
const types={'.html':'text/html;charset=utf-8','.css':'text/css;charset=utf-8','.js':'text/javascript;charset=utf-8','.json':'application/json;charset=utf-8','.csv':'text/csv;charset=utf-8'};
const files=new Set(['/index.html','/config.js','/assets/style.css','/assets/app.js','/data/data-awal.js','/data/data-awal.json','/templates/Template_Gabungan_2027.csv','/templates/Template_AI_2027.csv','/templates/Template_AO_2027.csv','/templates/Referensi_Kategori.json']);
const server=http.createServer(async(req,res)=>{try{
 if(!authorize(req,res))return;
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/api/state'){
  if(req.method==='GET')return json(res,200,state);
  if(req.method!=='PUT')return json(res,405,{error:'Metode tidak didukung'});
  if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return json(res,403,{error:'Origin tidak valid'});
  if(!req.headers['content-type']?.startsWith('application/json'))return json(res,415,{error:'Gunakan application/json'});
  const x=await body(req);if(!valid(x.data)||!Number.isInteger(x.revision)||x.revision<0)return json(res,400,{error:'Data tidak valid'});
  const work=queue.then(async()=>{if(x.revision!==state.revision)return json(res,409,{error:'Data berubah di sesi lain'});const next={data:x.data,revision:state.revision+1};await writeFile(statePath+'.tmp',JSON.stringify(next,null,2),'utf8');await rename(statePath+'.tmp',statePath);state=next;json(res,200,{revision:state.revision})});queue=work.catch(()=>{});await work;return;
 }
 const file=url.pathname==='/'?'/index.html':url.pathname;
 if(!['GET','HEAD'].includes(req.method))return json(res,405,{error:'Metode tidak didukung'});
 if(!files.has(file))return json(res,404,{error:'Tidak ditemukan'});
 const bytes=await readFile(path.join(root,file));res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream','x-content-type-options':'nosniff','cache-control':'no-cache'});res.end(req.method==='HEAD'?undefined:bytes);
 }catch(e){if(!res.headersSent)json(res,e.status||500,{error:e.status?e.message:'Gagal memproses data server'});else res.end()}});
server.listen(Number(process.env.PORT)||3000,host,()=>console.log('Dashboard siap di http://'+host+':'+(process.env.PORT||3000)));

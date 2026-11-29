import {gzip} from 'node:zlib';
import {promisify} from 'node:util';
const zip=promisify(gzip);
export function acceptsGzip(header=''){
 return String(header).split(',').some(part=>{const [name,...parameters]=part.trim().toLowerCase().split(';');const q=parameters.find(p=>p.trim().startsWith('q='));return name==='gzip'&&(!q||Number(q.trim().slice(2))>0);});
}
export async function sendJson(req,res,value){
 const text=JSON.stringify(value),compressed=acceptsGzip(req.headers['accept-encoding'])&&Buffer.byteLength(text)>1024;
 const body=compressed?await zip(text,{level:4}):Buffer.from(text);
 if(res.destroyed)return;
 res.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Content-Length':body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Accept-Encoding',...(compressed?{'Content-Encoding':'gzip'}:{})});
 res.end(req.method==='HEAD'?undefined:body);
}

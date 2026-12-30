const http=require('http'),fs=require('fs'),path=require('path');
let ultima=null;
const pagina=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tela da Muse</title><style>body{margin:0;background:#0b0b12;color:#eee;font-family:sans-serif;text-align:center}img{width:100%;max-width:1280px}</style></head><body><h1>💜 Tela da Muse ao vivo</h1><img id="t"><script>setInterval(()=>{document.getElementById('t').src='/tela.jpg?t='+Date.now()},500)</script></body></html>`;
http.createServer((req,res)=>{
  if(req.url==='/'){res.writeHead(200,{'Content-Type':'text/html'});res.end(pagina)}
  else if(req.url.startsWith('/tela.jpg')){if(ultima){res.writeHead(200,{'Content-Type':'image/jpeg','Cache-Control':'no-store'});res.end(ultima)}else{res.writeHead(404);res.end()}}
  else if(req.url==='/enviar'&&req.method==='POST'){const p=[];req.on('data',c=>p.push(c));req.on('end',()=>{ultima=Buffer.concat(p);res.end('ok')})}
  else{res.writeHead(404);res.end()}
}).listen(process.env.PORT||3000,()=>console.log('servidor da tela no ar'));

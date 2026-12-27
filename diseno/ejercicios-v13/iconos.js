const {chromium}=require('playwright'),fs=require('fs');
const car=(x,y,c,w,h,r)=>`<g transform="translate(${x} ${y}) rotate(${r||0})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${w*.3}" fill="${c}" stroke="#111" stroke-width="1.6"/><rect x="${-w*.33}" y="${-h*.22}" width="${w*.66}" height="${h*.17}" rx="1.5" fill="#14202e"/><rect x="${-w*.33}" y="${h*.22}" width="${w*.66}" height="${h*.12}" rx="1.5" fill="#14202e"/></g>`;
const L=(d,w,x)=>`<path d="${d}" stroke="#fff" stroke-width="${w||3}" fill="none" ${x||''}/>`;
const base=b=>`<rect width="100" height="100" rx="12" fill="#4a4e55"/>${b}`;
const R='#e23b30',A='#1e7fe0',V='#4caf3f',M='#f7b718',G='#8d949d';
const I=[
 base(`<rect width="100" height="15" fill="#d5d3cc"/>`+car(20,52,R,22,48)+car(50,52,A,22,48)+car(80,52,V,22,48)+L('M5 18V84M35 18V84M65 18V84M95 18V84',3.5)),
 base(`<rect x="82" width="18" height="100" fill="#d5d3cc"/>`+car(61,18,A,25,29)+car(61,50,M,25,29)+car(61,82,V,25,29)+L('M22 4V96',5,'stroke-dasharray="14 9"')),
 base(`<rect x="88" width="12" height="100" fill="#d5d3cc"/>`+car(56,22,A,20,42,55)+car(56,52,R,20,42,55)+car(56,82,V,20,42,55)+L('M22 37L88 -9M22 67L88 21M22 97L88 51M30 122L88 81',3)),
 base(`<rect x="88" width="12" height="100" fill="#d5d3cc"/>`+car(68,19,G,22,32)+car(68,81,G,22,32)+car(68,50,G,22,26)+car(27,50,'#ffffff',30,58)+L('M48 4V96',3)),
 base(`<path d="M17 4H35L48 17V35L35 48H17L4 35V17Z" fill="#cc1018" stroke="#fff" stroke-width="3"/><text x="26" y="31" fill="#fff" font-size="14" font-weight="800" text-anchor="middle" font-family="sans-serif">STOP</text><path d="M54 6H96L75 47Z" fill="#fff" stroke="#cc1018" stroke-width="7" stroke-linejoin="round"/>`+[8,26,44,62,80].map(x=>`<rect x="${x}" y="58" width="12" height="36" fill="#fff"/>`).join('')),
 base(L('M7 0V100M93 0V100',5)+car(50,50,A,30,66)+[[11,33,1],[89,67,-1]].map(a=>`<path d="M${a[0]} 50L${a[0]+9*a[2]} 39V46H${a[1]-9*a[2]}V39L${a[1]} 50L${a[1]-9*a[2]} 61V54H${a[0]+9*a[2]}V61Z" fill="#ffd60a" stroke="#111" stroke-width="1.5"/>`).join(''))];
const n=['1 Batería','2 Línea','3 Diagonal','4 Parada','5 Señales','6 Distancias'];
const o=i=>'data:image/png;base64,'+fs.readFileSync(__dirname+'/t'+(i+1)+'.png').toString('base64');
const fila=(t,f)=>`<h3>${t}</h3><div class="g">${n.map((x,i)=>`<div><b>${x}</b>${[64,32,24].map(s=>f(i,s)).join('')}</div>`).join('')}</div>`;
const html=`<body style="margin:0;background:#161b22;color:#eef2f6;font:13px sans-serif;width:390px;padding:10px"><style>.g{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.g div{display:flex;flex-direction:column;align-items:center;gap:8px}h3{margin:14px 0 8px;font-size:15px}</style>`+
fila('Simplificadas (propuesta)',(i,s)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="overflow:hidden">${I[i]}</svg>`)+fila('Las tuyas',(i,s)=>`<img src="${o(i)}" width="${s}" height="${s}">`)+'</body>';
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:410,height:400},deviceScaleFactor:2})).newPage();await p.setContent(html);await p.screenshot({path:__dirname+'/iconos-ejercicios-muestra.png',fullPage:true});await b.close()})();

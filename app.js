const glossary={
  'Sats':['La unidad más chica de bitcoin: 1 BTC son 100.000.000 sats.',[2,6,9]],
  'Intermediario de confianza':['Alguien, como un banco, en quien tenés que confiar para que registre bien tu pago.',[1,12]],
  'Firma digital':['La prueba de que quien gasta tiene la clave privada de esos fondos.',[2,12]],
  'Doble gasto':['Intentar usar la misma plata dos veces. Bitcoin está diseñado para impedirlo.',[2,5]],
  'Hash':['Una huella digital de cualquier dato. Si cambiás una sola letra, la huella cambia por completo.',[3,4,7,8]],
  'Bloque':['Un paquete de transacciones que se suma a la cadena, más o menos cada 10 minutos.',[3,4,5,6]],
  'Nodo':['Una computadora que guarda la cadena y verifica que se cumplan las reglas.',[5,8,12]],
  'Minería':['Competir haciendo cálculos para ganar el derecho a agregar el próximo bloque.',[4,6]],
  'UTXO':['Una salida no gastada: como un billete que todavía podés usar.',[2,9]],
  'Árbol de Merkle':['Una forma de resumir muchas transacciones en un solo hash.',[7,8]],
  'Confirmación':['Cada bloque nuevo que se apila encima del tuyo. Más confirmaciones, menos riesgo.',[11]],
  'Seudónimo':['Tus pagos no llevan tu nombre, pero sí una dirección que se puede observar.',[10]]
};
const icon={
  explain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/></svg>',
  original:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
  lab:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2h6M10 2v6L4 19a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 19L14 8V2"/><path d="M7 15h10"/></svg>',
  hist:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v4H4zM5 8v12h14V8M10 12h4"/></svg>',
  today:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  words:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V21h16"/></svg>'
};
const $=s=>document.querySelector(s),pdf='https://bitcoin.org/files/bitcoin-paper/bitcoin_es.pdf';
let active=-1,epoch=0;
const layers={explain:true,lab:true,words:true,history:true,today:true,paper:true};
const layerNames={explain:'Explicación',lab:'Laboratorio',words:'Palabras nuevas',history:'Archivo de Satoshi',today:'De 2008 a hoy',paper:'Original'};
const fmt=n=>n.toLocaleString('es-AR');
let seen=new Set();
try{seen=new Set(JSON.parse(localStorage.getItem('wv-seen')||'[]'))}catch(e){}
function saveSeen(){try{localStorage.setItem('wv-seen',JSON.stringify([...seen]))}catch(e){}}
const fakeHash=i=>{let h=2166136261^(i*7919);let s='';for(let k=0;k<6;k++){h=Math.imul(h^(h>>>13),16777619)>>>0;s+=(h%256).toString(16).padStart(2,'0')}return '00'+s.slice(2)};

function drawProgress(){
  const n=seen.size;$('#progTxt').textContent=n+' de 12 capítulos';$('#progBar').style.width=(n/12*100)+'%';
  $('#blocks').innerHTML=chapters.map((c,j)=>`<button class="blk ${j===active?'now':seen.has(j)?'seen':''}" data-go="${j}" aria-label="Capítulo ${j+1}: ${c[0]}"><span class="n">${String(j+1).padStart(2,'0')}</span><span class="h">${fakeHash(j)}…</span><span class="t">${c[0]}</span></button>`).join('');
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{location.hash='capitulo-'+(+b.dataset.go+1);$('#lectura').scrollIntoView()});
  $('#nav').innerHTML='<div class="eyebrow">Índice</div>'+chapters.map((x,j)=>`<a class="${j===active?'active':''} ${seen.has(j)?'seen':''}" href="#capitulo-${j+1}"><i>${seen.has(j)&&j!==active?'✓':j+1}</i>${x[0]}</a>`).join('')+'<p class="archive"><button class="btn ghost small" id="archive">Archivo histórico</button></p>';
  $('#archive').onclick=()=>{location.hash='archivo'};
  const act=$('#nav a.active');if(act&&matchMedia('(max-width:880px)').matches){const nv=$('#nav');nv.scrollLeft=act.offsetLeft-nv.clientWidth/2+act.clientWidth/2}
  $('#startBtn').textContent=n&&n<12?'Seguir leyendo →':n===12?'Volver al capítulo 1 →':'Empezar por el capítulo 1 →';
  if(n&&n<12){const nx=chapters.findIndex((_,j)=>!seen.has(j));$('#startBtn').href='#capitulo-'+(nx+1)}
}

function render(i){
  epoch++;active=i;seen.add(i);saveSeen();drawProgress();
  const c=chapters[i];
  const words=Object.entries(glossary).filter(([,v])=>v[1].includes(i+1));
  const toggles=Object.entries(layerNames).map(([k,v])=>`<label class="toggle"><input type="checkbox" id="layer-${k}" data-layer="${k}" ${layers[k]?'checked':''}><span>${v}</span></label>`).join('');
  const srcs=sources.filter(s=>s.chapters.includes(i+1));
  $('#article').innerHTML=`
  <div class="ch-head">
    <div class="eyebrow">Capítulo ${i+1} de 12</div>
    <h2>${c[0]}</h2>
    <div class="chips"><a class="chip" target="_blank" rel="noopener" href="${pdf}#page=${c[1]}">Página ${c[1]} del original ↗</a><span class="chip">${words.length} palabra${words.length===1?'':'s'} nueva${words.length===1?'':'s'}</span></div>
  </div>
  <div class="layers"><span>Mostrar:</span>${toggles}</div>
  ${layers.explain?`<section class="card explain"><div class="label">${icon.explain}La idea central</div><h3>${c[2]}</h3><div class="simple"><b>En simple</b><p>${c[3]}</p></div><p class="muted">Explicación editorial, no es una cita de Satoshi.</p></section>`:''}
  ${layers.lab?`<section class="card lab"><div class="label">${icon.lab}Probalo vos</div><div id="lab" style="display:grid;gap:12px"></div></section>`:''}
  ${layers.words&&words.length?`<section class="card words"><div class="label">${icon.words}Palabras nuevas</div><dl>${words.map(([k,v])=>`<div><dt>${k}</dt><dd>${v[0]}</dd></div>`).join('')}</dl></section>`:''}
  ${layers.history?`<section class="card hist"><div class="label">${icon.hist}En contexto · archivo de Satoshi</div><p class="muted">Fuentes para seguir investigando este capítulo. Son relaciones temáticas preliminares, no citas verificadas.</p>${srcs.map(s=>`<a class="src" href="${s.url}" target="_blank" rel="noopener"><span><b>${s.title}</b><br><small>${s.type}</small></span><span>↗</span></a>`).join('')}</section>`:''}
  ${layers.today?`<section class="card today"><div class="label">${icon.today}De 2008 a hoy</div><p>${c[4]}</p></section>`:''}
  ${layers.paper?`<section class="card original"><div class="label">${icon.original}Documento original</div><p>¿Querés leerlo con las palabras de Satoshi? <a target="_blank" rel="noopener" href="${pdf}#page=${c[1]}">Abrí la página ${c[1]} del PDF en español ↗</a></p></section>`:''}
  <nav class="pager">${i?`<a href="#capitulo-${i}"><span class="eyebrow">← Anterior</span><b>${chapters[i-1][0]}</b></a>`:''}${i<11?`<a class="next" href="#capitulo-${i+2}"><span class="eyebrow">Siguiente →</span><b>${chapters[i+1][0]}</b></a>`:`<a class="next" href="#archivo"><span class="eyebrow">¡Terminaste! →</span><b>Explorar el archivo histórico</b></a>`}</nav>`;
  document.querySelectorAll('[data-layer]').forEach(x=>x.onchange=()=>{layers[x.dataset.layer]=x.checked;render(i)});
  if(layers.lab)lab(i);
}

async function hash(s){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),b=>b.toString(16).padStart(2,'0')).join('')}

function lab(i){let e=$('#lab');
if(i===1){e.innerHTML='<h3>Intentá gastar dos veces</h3><p class="muted">Tenés una sola salida de 50.000 sats. Probá pagarle a Bruno y después a Carla con la misma.</p><div class="row"><button id="a">Pagar a Bruno</button><button id="b">Pagar a Carla</button><button id="reset" class="secondary">Reiniciar</button></div><p id="result">Salida disponible: 50.000 sats.</p>';let spent=false;for(let [id,n] of [['a','Bruno'],['b','Carla']])$('#'+id).onclick=()=>{$('#result').textContent=spent?'Rechazado: esa salida ya se gastó. Así se evita el doble gasto.':'Pago confirmado a '+n+'.';spent=true};$('#reset').onclick=()=>lab(i)}
else if(i===2||i===3){e.innerHTML='<h3>'+(i===2?'Cambiá el mensaje y mirá la huella':'Encontrá una prueba de trabajo')+'</h3><p class="muted">'+(i===2?'Escribí lo que quieras. Cambiá una sola letra y fijate cómo cambia todo el hash.':'La computadora prueba números (nonce) hasta que el hash empiece con ceros. Más ceros, más trabajo.')+'</p><input type="text" id="msg" value="Bitcoin" aria-label="Mensaje"><pre id="hash"></pre>'+(i===3?'<div class="row"><label for="diff">Ceros iniciales</label><select id="diff"><option>1</option><option selected>2</option><option>3</option></select><button id="mine">Minar</button><button id="stop" class="secondary">Detener</button></div>':'')+'<p id="result" class="muted">SHA-256 real, calculado en tu navegador. Es un modelo didáctico, no una cabecera de bloque de Bitcoin.</p>';let token=0;async function refresh(){let t=++token;try{let h=await hash($('#msg').value);if(t===token&&$('#hash'))$('#hash').textContent=h}catch{if($('#hash'))$('#hash').textContent='Tu navegador no permite calcular SHA-256 acá.'}}$('#msg').oninput=refresh;refresh();if(i===3){$('#stop').onclick=()=>{token++;$('#result').textContent='Detenido.'};$('#mine').onclick=async()=>{let t=++token,ep=epoch,m=$('#msg').value,d=+$('#diff').value;try{for(let n=0;n<200000;n++){if(t!==token||ep!==epoch)return;let h=await hash(m+'|'+n);if(t!==token||ep!==epoch)return;if(n%50===0||h.startsWith('0'.repeat(d))){$('#hash').textContent=h;$('#result').textContent='Nonce: '+fmt(n)+' · Intentos: '+fmt(n+1)}if(h.startsWith('0'.repeat(d))){$('#result').textContent+=' · ¡Encontrado!';return}}}catch{if(ep===epoch)$('#result').textContent='Tu navegador no permite calcular SHA-256 acá.'}}}}
else if(i===8){e.innerHTML='<h3>Armá una transacción</h3><p class="muted">Entran 100.000 sats. Elegí cuánto pagar y cuánta comisión dejar: el resto vuelve a vos como vuelto.</p><label for="pay">Pago: <b id="p" class="num"></b> sats</label><input id="pay" type="range" min="5000" max="95000" step="1000" value="70000"><label for="fee">Comisión: <b id="f" class="num"></b> sats</label><input id="fee" type="range" min="100" max="4000" step="100" value="500"><div class="bar" id="bar"></div><div class="legend"><span><i style="background:var(--blue)"></i>Pago</span><span><i style="background:var(--orange)"></i>Vuelto</span><span><i style="background:var(--ink)"></i>Comisión</span></div><p id="result" class="num"></p>';function update(){let p=+$('#pay').value,f=+$('#fee').value,c=100000-p-f;$('#p').textContent=fmt(p);$('#f').textContent=fmt(f);$('#bar').innerHTML=`<div style="width:${p/1000}%;background:var(--blue)"></div><div style="width:${Math.max(c,0)/1000}%;background:var(--orange)"></div><div style="width:${f/1000}%;background:var(--ink)"></div>`;$('#result').textContent=c<0?'No alcanza: el pago más la comisión superan los 100.000 sats.':'Pago: '+fmt(p)+' · Vuelto: '+fmt(c)+' · Comisión: '+fmt(f)+' sats'}$('#pay').oninput=$('#fee').oninput=update;update()}
else if(i===5){e.innerHTML='<h3>¿Cuánto cobra un minero por bloque?</h3><p class="muted">El subsidio arranca en 50 BTC y se reduce a la mitad cada 210.000 bloques (unos 4 años). Mové la barra.</p><input id="era" type="range" min="0" max="33" value="4" aria-label="Época"><p id="result" class="num"></p>';function update(){let n=+$('#era').value;$('#result').textContent='Época '+n+' (desde el bloque '+fmt(n*210000)+') · '+fmt(Math.floor(5000000000/2**n))+' sats por bloque, sin contar comisiones'}$('#era').oninput=update;update()}
else{const questions={0:['¿Qué elimina Bitcoin del modelo de pago?','La necesidad de un tercero de confianza para autorizar cada transferencia.'],4:['¿Qué ocurre si aparecen dos bloques válidos al mismo tiempo?','Puede haber una bifurcación temporal; los nodos convergen según el trabajo acumulado de cadenas válidas.'],6:['¿Qué cambia al modificar una hoja del árbol?','Cambian los hashes de su ruta hasta la raíz.'],7:['¿Una prueba de Merkle garantiza que todas las transacciones respetan las reglas?','No. Demuestra inclusión respecto de una raíz, no validación completa.'],9:['¿Una dirección sin nombre garantiza anonimato?','No. Se pueden vincular movimientos mediante datos públicos y externos.'],10:['¿Más confirmaciones garantizan riesgo cero?','No. Reducen el riesgo bajo determinados supuestos.'],11:['¿Por qué una firma no es suficiente?','No impide por sí sola que se firmen dos gastos incompatibles.']};let q=questions[i];e.innerHTML=`<h3>Pregunta rápida</h3><p>${q[0]}</p><details><summary>Pensalo y después mirá la respuesta</summary><p style="margin-top:8px">${q[1]}</p></details>`}}

function archive(){
  epoch++;active=-1;drawProgress();
  $('#article').innerHTML='<div class="ch-head"><div class="eyebrow">Para curiosos</div><h2>Archivo histórico</h2><p class="muted">Correos y mensajes de foros de Satoshi para investigar. Las citas individuales se van a sumar después de revisarlas una por una.</p></div><input class="search" type="text" id="search" placeholder="Buscar fuente o número de capítulo" aria-label="Buscar fuente"><div id="results" style="display:grid;gap:14px"></div>';
  function update(){let q=$('#search').value.toLowerCase();$('#results').innerHTML=sources.filter(s=>(s.title+' '+s.type+' '+s.chapters.join(' ')).toLowerCase().includes(q)).map(s=>`<section class="card hist"><div class="label">${icon.hist}${s.type}</div><a class="src" href="${s.url}" target="_blank" rel="noopener"><b>${s.title}</b><span>↗</span></a><p class="muted">${s.note}</p><div class="chips">${s.chapters.map(n=>`<a class="chip" href="#capitulo-${n}">Cap. ${n}</a>`).join('')}</div></section>`).join('')||'<p class="muted">No hay fuentes que coincidan.</p>'}
  $('#search').oninput=update;update();
}

function route(){
  if(location.hash==='#archivo'){archive();$('#lectura').scrollIntoView();return}
  const n=Number(location.hash.replace('#capitulo-',''));
  if(n>=1&&n<=12){render(n-1);if(document.readyState==='complete')$('#lectura').scrollIntoView()}
  else{render(0)}
}
window.addEventListener('hashchange',route);
// Al abrir sin capítulo, mostrar el 1 sin marcarlo como leído
if(!location.hash){const before=new Set(seen);render(0);if(!before.has(0)){seen.delete(0);saveSeen();drawProgress()}}else route();

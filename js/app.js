/* ================= utilidades ================= */
const $=s=>document.querySelector(s);
const NOW=new Date();
const day0=new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate());
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const fmt=(d,o)=>d.toLocaleDateString('es-PE',o||{weekday:'long',day:'numeric',month:'long'});
const short=d=>fmt(d,{weekday:'short',day:'numeric',month:'short'});
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const svg=p=>`<svg class="ico" viewBox="0 0 24 24">${p}</svg>`;
const I={
 home:svg('<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),
 box:svg('<path d="M3 8l9-5 9 5v9l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v9"/>'),
 cal:svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'),
 clip:svg('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 13l2 2 4-4"/>'),
 warn:svg('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>'),
 fork:svg('<path d="M6 3v8a2 2 0 0 0 2 2v8M10 3v8M8 3v8M16 3c-2 2-2 6 0 9v9"/>'),
 book:svg('<path d="M3 5a2 2 0 0 1 2-2h6v17H5a2 2 0 0 0-2 2zM21 5a2 2 0 0 0-2-2h-6v17h6a2 2 0 0 1 2 2z"/>'),
 cap:svg('<path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>'),
 shield:svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
 boxes:svg('<path d="M3 13l4-2 4 2v5l-4 2-4-2zM13 13l4-2 4 2v5l-4 2-4-2zM8 5l4-2 4 2v5l-4 2-4-2z"/>'),
 report:svg('<path d="M6 3h9l4 4v14H6z"/><path d="M9 17v-4M12 17v-7M15 17v-2"/>'),
 users:svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .7 3.3 2.7 3.5 6"/>'),
 gear:svg('<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.3l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2.2-1.3L14 3h-4l-.4 2.5a7 7 0 0 0-2.2 1.3l-2.3-1-2 3.4 2 1.5a7 7 0 0 0 0 2.6l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2.2 1.3L10 21h4l.4-2.5a7 7 0 0 0 2.2-1.3l2.3 1 2-3.4-2-1.5c.1-.4.1-.9.1-1.3z"/>'),
 bell:svg('<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15zM10 21h4"/>'),
 wifi:svg('<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5v.5"/>'),
 down:svg('<path d="M12 3v12M7 11l5 5 5-5M4 20h16"/>'),
 plus:svg('<path d="M12 5v14M5 12h14"/>'),
 clock:svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 heart:svg('<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>'),
 out:svg('<path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5M15 8l4 4-4 4M19 12H9"/>'),
 menu:svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
 arrow:svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
 chart:svg('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
 pkg:svg('<path d="M3 8l9-5 9 5v9l-9 5-9-5z"/><path d="M8 5.5l9 5M12 13v9"/>'),
 left:svg('<path d="M15 6l-6 6 6 6"/>'),
 leaf:svg('<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19c3-5 6-8 10-10"/>'),
 phone:svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z"/>'),
 check:svg('<path d="M5 12l5 5 9-10"/>')
};
const FACE={
 ok:'<svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="24" cy="24" r="20"/><circle cx="17" cy="20" r="1.6" fill="currentColor"/><circle cx="31" cy="20" r="1.6" fill="currentColor"/><path d="M15 28c2 5 16 5 18 0"/></svg>',
 mid:'<svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="24" cy="24" r="20"/><circle cx="17" cy="20" r="1.6" fill="currentColor"/><circle cx="31" cy="20" r="1.6" fill="currentColor"/><path d="M16 31h16"/></svg>',
 no:'<svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="24" cy="24" r="20"/><circle cx="17" cy="20" r="1.6" fill="currentColor"/><circle cx="31" cy="20" r="1.6" fill="currentColor"/><path d="M15 34c2-5 16-5 18 0"/></svg>'
};
function toast(m){const t=$('#toast');t.innerHTML='<div class="toast" role="status">'+esc(m)+'</div>';clearTimeout(toast.h);toast.h=setTimeout(()=>t.innerHTML='',2600)}


/* ilustraciones de platos (SVG) */
function DISH(i){
 const bg=['#e3f3ec','#fdf3d6','#e4ecfb'][i%3];
 const bowl=`<ellipse cx="150" cy="112" rx="92" ry="20" fill="#000" opacity=".08"/><path d="M58 70h184c0 36-38 58-92 58S58 106 58 70z" fill="#2c4a6b"/><ellipse cx="150" cy="70" rx="92" ry="22" fill="#e9e2d0"/>`;
 let food='';
 if(i===0)food=`<ellipse cx="150" cy="70" rx="78" ry="17" fill="#f0d98a"/><g fill="#fffaf0" stroke="#e8d9a8"><circle cx="120" cy="68" r="9"/><circle cx="150" cy="63" r="11"/><circle cx="180" cy="69" r="9"/></g><g fill="#e0933a"><rect x="132" y="72" width="10" height="7" rx="2"/><rect x="164" y="74" width="9" height="6" rx="2"/></g><g fill="#5c8a4b"><circle cx="108" cy="74" r="3"/><circle cx="196" cy="72" r="3"/><circle cx="148" cy="78" r="2.5"/></g>`;
 if(i===1)food=`<ellipse cx="150" cy="70" rx="76" ry="16" fill="#e9b94c"/><ellipse cx="150" cy="68" rx="64" ry="12" fill="#f3cf6a"/><g fill="#8a5a2b"><circle cx="124" cy="68" r="3"/><circle cx="142" cy="72" r="3"/><circle cx="160" cy="66" r="3"/><circle cx="178" cy="71" r="3"/></g><g fill="#e0933a"><circle cx="135" cy="64" r="3"/><circle cx="170" cy="63" r="3"/></g>`;
 if(i===2)food=`<ellipse cx="150" cy="70" rx="78" ry="17" fill="#d9c7a3"/><g><circle cx="128" cy="64" r="7" fill="#e5484d"/><circle cx="148" cy="60" r="7" fill="#f2a33a"/><circle cx="168" cy="64" r="7" fill="#7cc15a"/><circle cx="150" cy="72" r="6" fill="#e5484d"/></g>`;
 return `<svg viewBox="0 0 300 140" role="img" aria-label="Ilustración del plato"><rect width="300" height="140" fill="${bg}"/>${bowl}${food}<path d="M120 30c-8-8 8-14 0-24M150 28c-8-8 8-14 0-24M180 30c-8-8 8-14 0-24" fill="none" stroke="#9aa8a1" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg>`;
}

/* ================= datos de demostración ================= */
const SCHOOL='IE 7086 Los Precursores';
const PROV='Alimentos Andinos SAC';
const WINDOW='8:00 – 10:00 a. m.';
const USERS={
 admin:{key:'admin',name:'Marta Salas',ini:'MS',role:'Administrador general',desc:'Visión global y reportes',dir:true,ic:I.chart},
 director:{key:'director',name:'Carlos Mendoza',ini:'CM',role:'Director de IE',desc:'Gestión de la institución',dir:true,ic:I.users},
 cae:{key:'cae',name:'Rosa Quispe',ini:'RQ',role:'Integrante CAE',desc:'Operación y recepción',dir:false,ic:I.pkg}
};
const deliveries=[
 {id:0,date:addD(day0,2),state:'Confirmada por el proveedor',step:1},
 {id:1,date:addD(day0,9),state:'Programada',step:0},
 {id:2,date:addD(day0,16),state:'Programada',step:0},
 {id:3,date:addD(day0,23),state:'Programada',step:0}
];
const ITEMS=[{n:'Arroz',q:'25 kg'},{n:'Lentejas',q:'10 kg'},{n:'Leche evaporada',q:'48 latas'},{n:'Huevos',q:'4 jabas'},{n:'Conserva de pescado',q:'40 latas'},{n:'Fruta de estación',q:'30 kg'}];
const INV=[
 {n:'Fruta de estación',lote:'F-0412',d:3,q:'30 kg'},{n:'Huevos',lote:'H-1120',d:5,q:'3 jabas'},{n:'Leche evaporada',lote:'L-2307',d:6,q:'42 latas'},
 {n:'Conserva de pescado',lote:'C-0981',d:24,q:'40 latas'},{n:'Lentejas',lote:'LE-5521',d:90,q:'8 kg'},{n:'Arroz',lote:'A-7710',d:120,q:'25 kg'}
];
const porVencer=x=>x.d<=10;
const CHECK=['Empaques sin golpes, roturas ni humedad','Fechas de vencimiento vigentes','Productos sobre tarimas, separados de la pared y del piso','Etiquetas y número de lote legibles','Sin plagas, olores extraños ni moho'];
const RECETAS=[
 {n:'Sopa de quinua con huevo',t:'35 min',ing:['Quinua','Huevos','Papa y zanahoria','Cebolla','Sal y hierbas de la zona'],pasos:['Lava la quinua y hiérvela 15 minutos con la papa y la zanahoria picadas.','Agrega la cebolla y la sal.','Bate los huevos y viértelos en hilo, moviendo sin parar.','Sirve caliente con hierbas frescas.']},
 {n:'Tortilla de lentejas y verduras',t:'30 min',ing:['Lentejas cocidas','Huevos','Zanahoria rallada','Cebolla','Aceite'],pasos:['Mezcla las lentejas cocidas con la zanahoria y la cebolla.','Agrega los huevos batidos y sal.','Cocina a fuego medio 5 minutos por lado.','Corta en porciones y sirve con ensalada.']},
 {n:'Mazamorra de avena con fruta',t:'20 min',ing:['Avena','Fruta de estación','Canela','Agua o leche'],pasos:['Hierve la avena 10 minutos con la canela.','Deja entibiar y agrega la fruta picada.','Sirve en tazas pequeñas.']}
];
const PLATOS=['Sopa de quinua con huevo','Tortilla de lentejas','Mazamorra de avena con fruta','Arroz con pescado'];
const MENUSEM=[['Lunes','Sopa de quinua con huevo','Proteína y fibra'],['Martes','Tortilla de lentejas','Hierro'],['Miércoles','Arroz con pescado','Omega 3'],['Jueves','Mazamorra de avena con fruta','Vitaminas'],['Viernes','Guiso de verduras con huevo','Fibra']];
const GUIAS=[
 {n:'Cómo recibir los alimentos',t:'3 min',pasos:['Revisa la guía de remisión con el proveedor.','Marca cada producto como completo, faltante o dañado.','Toma una foto de lo que falte y firma el acta.']},
 {n:'Cómo usar el checklist de seguridad',t:'2 min',pasos:['Abre Inspecciones.','Marca los controles que sí se cumplen.','Guarda la inspección; el director verá lo pendiente.']},
 {n:'Cómo registrar la aceptación del menú',t:'2 min',pasos:['Elige el plato servido.','Toca las caritas según lo que digan los niños.','Guarda la aceptación.']}
];
const hAgo=h=>new Date(NOW.getTime()-h*3600e3);
const freshReg=()=>({step:1,items:ITEMS.map(()=>({s:null,miss:1})),obs:'',foto:false,firmaMi:false,firmaOtro:false,done:null});
const seedRepos=()=>[{id:'r1',item:'Huevos',cant:'1 jaba',rep:hAgo(40),estado:1,done:false,escalada:false},{id:'r2',item:'Lentejas',cant:'2 kg',rep:hAgo(20),estado:0,done:false,escalada:false}];
const seedStats=()=>[{n:PLATOS[0],ok:62,mid:20,no:18},{n:PLATOS[1],ok:48,mid:27,no:25},{n:PLATOS[2],ok:85,mid:10,no:5},{n:PLATOS[3],ok:70,mid:18,no:12}];
let S={
 role:null,pick:'director',screen:'inicio',menuOpen:false,aviso:null,avisoMotivo:null,reg:freshReg(),repos:seedRepos(),planb:null,
 chk:CHECK.map(()=>false),insp:[{f:addD(day0,-3),n:5}],lastInsp:null,acc:{plato:0,v:{ok:0,mid:0,no:0},saved:false},stats:seedStats(),
 offline:false,queue:[],chartN:6,cfgTab:'inst',cfg:{off:true,notif:true},
 test:{on:false,id:null,perfil:'',set:[],n:0,task:0,tstart:0,ayudas:0,done:{}}
};
const U=()=>USERS[S.role];
const isDir=()=>S.role&&USERS[S.role].dir;
let LOG=[],STORE=[];
try{STORE=JSON.parse(localStorage.getItem('a360_store')||'[]')}catch(e){}
function saveStore(){try{localStorage.setItem('a360_store',JSON.stringify(STORE))}catch(e){}}

/* ================= tareas de prueba ================= */
const TK={
 ing_c:{f:'Ingreso',txt:'Ingresa a la plataforma con tu perfil (eres integrante del CAE).',ok:(t,d)=>t==='role'&&d==='cae',setup:()=>{S.role=null}},
 ing_d:{f:'Ingreso',txt:'Ingresa a la plataforma con tu perfil (eres director/a de la IE).',ok:(t,d)=>t==='role'&&(d==='director'||d==='admin'),setup:()=>{S.role=null}},
 proxima:{f:'Calendario',txt:'Averigua cuándo llegará la próxima entrega y en qué horario.',ok:(t,d)=>(t==='cal_detail'&&d==='0')||(t==='nav'&&d==='avisos')},
 registro:{f:'Registro único',txt:'Llegó la entrega y faltan 6 latas de leche evaporada. Regístralo y envía el registro.',ok:(t,d)=>t==='reg_submit'&&/falta/.test(d),setup:()=>{S.reg=freshReg()}},
 vencer:{f:'Vencimientos',txt:'Identifica qué producto está próximo a vencer.',ok:t=>t==='venc_ver'},
 checklist:{f:'Inspección',txt:'Completa el checklist de seguridad alimentaria de la entrega que acaba de llegar.',ok:t=>t==='check_done',setup:()=>{S.chk=CHECK.map(()=>false);S.lastInsp=null}},
 receta:{f:'Recetario',txt:'Consulta una receta regional para preparar mañana.',ok:t=>t==='receta_ver'},
 acept:{f:'Aceptación del menú',txt:'Hoy sirvieron sopa de quinua con huevo: registra que a 10 niños les gustó y a 2 no.',ok:t=>t==='acept_save',setup:()=>{S.acc={plato:0,v:{ok:0,mid:0,no:0},saved:false}}},
 aviso:{f:'Aviso de 48 h',txt:'Te llegó el aviso de la próxima entrega. Respóndelo para que el proveedor sepa si estarás.',ok:t=>t==='aviso_confirm'||t==='aviso_reprog',setup:()=>{S.aviso=null;S.avisoMotivo=null}},
 contacto:{f:'Contacto de zona',txt:'Tienes una duda. Escríbele por WhatsApp a tu contacto de zona.',ok:t=>t==='contact_wa'},
 calendario:{f:'Calendario',txt:'Consulta el calendario mensual de entregas.',ok:(t,d)=>t==='nav'&&d==='calendario'},
 estado:{f:'Estado de entrega',txt:'Revisa el estado de la próxima entrega.',ok:(t,d)=>t==='cal_detail'&&d==='0'},
 incid:{f:'Incidencias',txt:'Consulta las incidencias registradas.',ok:(t,d)=>t==='nav'&&d==='incidencias'},
 inventario:{f:'Inventario',txt:'Revisa el inventario de alimentos.',ok:(t,d)=>t==='nav'&&d==='inventario'},
 stats:{f:'Estadísticas',txt:'Consulta las estadísticas de aceptación de los menús.',ok:t=>t==='stats_ver'},
 reporte:{f:'Reporte de gestión',txt:'Genera un reporte de gestión.',ok:t=>t==='reporte_gen'}
};
const SETS={'CAE':['ing_c','proxima','registro','vencer','checklist','receta','acept','aviso','contacto'],'Director/docente':['ing_d','calendario','estado','incid','inventario','stats','reporte','aviso','contacto']};
const curTask=()=>TK[S.test.set[S.test.task-1]];
function log(type,detail){LOG.push({t:Date.now(),screen:S.screen,type,detail:detail||''});checkTask(type,detail)}
function checkTask(type,detail){
  const T=S.test;if(!T.on||!T.task||T.task>T.n||T.done[T.task])return;
  if(curTask().ok(type,detail)){
    const seg=Math.round((Date.now()-T.tstart)/1000);
    const inter=LOG.filter(e=>e.t>=T.tstart&&e.type!=='nav').length;
    T.done[T.task]={seg,inter};toast('✓ Tarea '+T.task+' completada · '+seg+' s');renderBanner();
  }
}

/* ================= componentes ================= */
const pct=n=>`<div class="bar" role="img" aria-label="${n} por ciento"><b style="width:${n}%"></b></div>`;
function lineChart(){
 const mes=[];for(let i=5;i>=0;i--){mes.push(fmt(new Date(NOW.getFullYear(),NOW.getMonth()-i,1),{month:'short'}).replace('.',''))}
 const A=[86,89,90,89,93,96],B=[70,74,78,79,82,84];
 const n=S.chartN,a=A.slice(6-n),b=B.slice(6-n),m=mes.slice(6-n);
 const W=640,H=230,pl=34,pr=10,pt=10,pb=26,lo=60,hi=100;
 const x=i=>pl+i*(W-pl-pr)/(n-1),y=v=>pt+(hi-v)*(H-pt-pb)/(hi-lo);
 const path=arr=>arr.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join(' ');
 let g='';[60,70,80,90,100].forEach(v=>{g+=`<line x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}" stroke="#e6ece8" stroke-dasharray="3 4"/><text x="${pl-8}" y="${y(v)+4}" text-anchor="end" font-size="11" fill="#7b8a83">${v}</text>`});
 m.forEach((t,i)=>{g+=`<text x="${x(i)}" y="${H-6}" text-anchor="middle" font-size="11" fill="#7b8a83">${t}</text>`});
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Evolución de entregas puntuales y aceptación del menú">${g}
 <path d="${path(a)} L${x(n-1)} ${y(lo)} L${x(0)} ${y(lo)}Z" fill="#16885a" opacity=".1"/>
 <path d="${path(a)}" fill="none" stroke="#16885a" stroke-width="2.6" stroke-linejoin="round"/>
 <path d="${path(b)}" fill="none" stroke="#3b6fd4" stroke-width="2.6" stroke-linejoin="round"/></svg>`;
}
function donut(v){
 const r=52,c=2*Math.PI*r;
 return `<svg viewBox="0 0 130 130" width="130" height="130" role="img" aria-label="Estado de seguridad ${v} de 100"><circle cx="65" cy="65" r="${r}" fill="none" stroke="#e6ece8" stroke-width="11"/><circle cx="65" cy="65" r="${r}" fill="none" stroke="#1faa6e" stroke-width="11" stroke-linecap="round" stroke-dasharray="${(c*v/100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 65 65)"/><text x="65" y="68" text-anchor="middle" font-size="32" font-weight="700" fill="#16231f">${v}</text><text x="65" y="88" text-anchor="middle" font-size="12" fill="#7b8a83">/100</text></svg>`;
}
const kpi=(ic,col,t,v,sub)=>`<div class="kpi"><div class="kh"><span class="tile ${col}">${ic}</span><span class="kl">${t}</span><span class="dots">···</span></div><div class="kv"><b>${v}</b><small>${sub}</small></div></div>`;
const pageHead=(t,sub,acts)=>`<div class="ph"><div><h2>${t}</h2>${sub?`<p>${sub}</p>`:''}</div>${acts?`<div class="acts">${acts}</div>`:''}</div>`;
const nextBanner=()=>{
 const d=deliveries[0].date;const n=Math.max(1,Math.round((d-day0)/86400e3));
 return `<div class="ban"><span class="tile y">${I.clock}</span><div><b>Próxima entrega en ${n} día${n>1?'s':''}</b><p>${esc(cap1(fmt(d)))} · 8:00–10:00 · Proveedor ${PROV}</p></div><button class="lnk" data-act="ban">Ver detalle ${I.arrow}</button></div>`;
};
const tabs=(k,arr,cur)=>`<div class="tabs" role="tablist">${arr.map(([v,l])=>`<button role="tab" aria-selected="${cur===v}" class="${cur===v?'sel':''}" data-act="tab" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;

/* ================= pantallas ================= */
function inicio(){
 const inc=S.repos.filter(r=>!r.done).length+(S.planb?1:0);
 const dateTxt=fmt(NOW,{day:'numeric',month:'long',year:'numeric'});
 if(isDir()){
  return pageHead('Panel general',`${U().role} · Resumen operativo del ${dateTxt}`,`<button class="btn" data-act="exportar">${I.down} Exportar</button><button class="btn green" data-go="recepcion">${I.plus} Nueva recepción</button>`)+nextBanner()+
  `<div class="grid4">${kpi(I.clock,'g','Entregas puntuales','96%','+4% frente al mes anterior')}${kpi(I.pkg,'b','Entregas completas','92%','23 de 25 entregas')}${kpi(I.heart,'p','Aceptación del menú',Math.round(S.stats.reduce((a,x)=>a+x.ok,0)/S.stats.length)+'%','promedio de caritas felices')}${kpi(I.warn,'o','Incidencias abiertas',inc,inc?'requiere atención':'sin pendientes')}</div>
  <div class="two"><div class="card"><div class="hd"><div><h3>Evolución de indicadores</h3><p class="sub">Últimos ${S.chartN} meses</p></div><select class="sel" data-sel="chart" aria-label="Periodo"><option value="6" ${S.chartN===6?'selected':''}>Últimos 6 meses</option><option value="3" ${S.chartN===3?'selected':''}>Últimos 3 meses</option></select></div>
   <div class="legend"><span><i style="background:#16885a"></i>Entregas puntuales</span><span><i style="background:#3b6fd4"></i>Aceptación del menú</span></div>${lineChart()}</div>
   <div class="card"><div class="hd"><h3>Estado de seguridad</h3><button class="lnk" style="color:var(--accent-d);font-weight:700" data-go="inspecciones">Ver inspección</button></div><p class="sub">Inspección del ${esc(fmt(addD(day0,-3),{day:'numeric',month:'long'}))}</p>
   <div class="row" style="margin-top:18px;gap:18px;justify-content:flex-start">${donut(92)}<div><span class="chip">Óptimo</span><p class="sub" style="margin-top:10px">El almacén cumple con las condiciones de seguridad.</p></div></div>
   <div style="border-top:1px solid var(--line);margin-top:16px;padding-top:12px"><div class="row"><span class="sub">Productos próximos a vencer</span><b style="color:var(--ink)">${INV.filter(porVencer).length}</b></div></div></div></div>`;
 }
 return pageHead('Inicio',`${U().role} · ${SCHOOL}`)+nextBanner()+
 (S.aviso===null?`<div class="card" style="margin-bottom:16px"><div class="row"><div><h3>Aviso por responder</h3><p class="sub">Tu entrega llega en menos de 48 horas.</p></div><button class="btn out" data-go="avisos">Responder</button></div></div>`:'')+
 `<div class="grid4">
  <button class="kpi" data-go="recepcion" style="text-align:left"><div class="kh"><span class="tile g">${I.clip}</span><span class="kl"><b style="color:var(--ink)">Nueva recepción</b><br>Un solo documento</span></div></button>
  <button class="kpi" data-go="inspecciones" style="text-align:left"><div class="kh"><span class="tile b">${I.shield}</span><span class="kl"><b style="color:var(--ink)">Inspección</b><br>Checklist de 5 controles</span></div></button>
  <button class="kpi" data-go="recetario" style="text-align:left"><div class="kh"><span class="tile o">${I.book}</span><span class="kl"><b style="color:var(--ink)">Recetario</b><br>Platos de la región</span></div></button>
  <button class="kpi" data-go="aceptacion" style="text-align:left"><div class="kh"><span class="tile p">${I.heart}</span><span class="kl"><b style="color:var(--ink)">Aceptación</b><br>Caritas de los niños</span></div></button></div>
 <div class="two"><div class="card"><div class="hd"><h3>Productos próximos a vencer</h3><button class="lnk" style="color:var(--accent-d);font-weight:700" data-go="inventario">Ver inventario</button></div>
  ${INV.filter(porVencer).map(x=>`<div class="trow"><div><b>${x.n}</b><span class="s">Lote ${x.lote} · ${x.q}</span></div><span class="chip y">${x.d} días</span></div>`).join('')}</div>
  <div class="card"><h3>Incidencias abiertas</h3><p class="sub">Faltantes por reponer</p><div class="kv"><b>${inc}</b></div><button class="btn block" style="margin-top:12px" data-go="incidencias">Ver incidencias</button></div></div>`;
}
function dashboard(){
 const rows=[[-7,'Alimentos Andinos SAC','A tiempo','Completa'],[-14,'Alimentos Andinos SAC','A tiempo','Con faltantes'],[-21,'Alimentos Andinos SAC','Tarde (1 h)','Completa'],[-28,'Alimentos Andinos SAC','A tiempo','Completa']];
 return pageHead('Dashboard de entregas','Puntualidad y completitud de los últimos meses')+
 `<div class="grid4">${kpi(I.clock,'g','Entregas puntuales','96%','+4% frente al mes anterior')}${kpi(I.pkg,'b','Entregas completas','92%','23 de 25 entregas')}${kpi(I.warn,'o','Reposiciones en 72 h','80%','4 de 5 repuestas a tiempo')}${kpi(I.cal,'p','Próximas entregas',deliveries.length,'en el mes')}</div>
 <div class="card" style="margin-top:16px"><h3>Evolución de indicadores</h3><p class="sub">Últimos 6 meses</p><div class="legend"><span><i style="background:#16885a"></i>Entregas puntuales</span><span><i style="background:#3b6fd4"></i>Aceptación del menú</span></div>${lineChart()}</div>
 <div class="card" style="margin-top:16px"><h3>Últimas entregas</h3><table class="t"><tr><th>Fecha</th><th>Proveedor</th><th>Horario</th><th>Contenido</th></tr>${rows.map(r=>`<tr><td>${esc(short(addD(day0,r[0])))}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</table></div>`;
}
function calendario(){
 const base=deliveries[0].date;const y=base.getFullYear(),m=base.getMonth();
 const first=new Date(y,m,1);const off=(first.getDay()+6)%7;const n=new Date(y,m+1,0).getDate();
 let cells='';['L','M','M','J','V','S','D'].forEach(d=>cells+=`<div class="dow" aria-hidden="true">${d}</div>`);
 for(let i=0;i<off;i++)cells+='<div class="cell empty"></div>';
 for(let d=1;d<=n;d++){const dt=new Date(y,m,d);const dl=deliveries.find(x=>+x.date===+dt);const isT=+dt===+day0;
  cells+=dl?`<button class="cell del ${dl.id===0?'next':''} ${isT?'today':''}" data-act="cal" data-i="${dl.id}" aria-label="Entrega el ${esc(fmt(dt))}">${d}<i></i></button>`:`<div class="cell ${isT?'today':''}">${d}</div>`}
 const list=deliveries.map(x=>`<button class="trow" data-act="cal" data-i="${x.id}"><div><b>${esc(cap1(fmt(x.date)))}</b><span class="s">${WINDOW} · ${PROV}</span></div><span class="chip ${x.id===0?'':'n'}">${x.id===0?'Próxima':'Programada'}</span></button>`).join('');
 return pageHead('Calendario de entregas','Las fechas del mes se fijan con 30 días de anticipación. Toca una fecha para ver el detalle y el estado.')+
 `<div class="cols"><div class="card"><div class="row"><h3>${esc(cap1(fmt(base,{month:'long',year:'numeric'})))}</h3><span class="chip n">Ventana 8–10 a. m.</span></div><div class="cal">${cells}</div></div>
 <div class="card" style="padding:8px 20px"><div style="padding:12px 0 4px"><h3>Entregas del mes</h3></div>${list}</div></div>`;
}
function avisos(){
 const d=deliveries[0].date;
 const msg=`Hola, su entrega de alimentos llega el <b>${esc(fmt(d))}</b> entre <b>8:00 y 10:00 a. m.</b> Responda <b>1</b> para confirmar que estará o <b>2</b> para reprogramar.`;
 let act;
 if(S.aviso==='confirmado')act=`<div class="card"><h3>Confirmado</h3><p class="sub" style="margin-top:6px">El proveedor ya sabe que alguien recibirá la entrega. Si a las 6 p. m. de la víspera no hubiera respuesta, la entrega se reprograma sola.</p></div>`;
 else if(S.aviso==='reprog')act=`<div class="card"><h3>Reprogramación solicitada</h3><p class="sub" style="margin-top:6px">Motivo: ${esc(S.avisoMotivo)}. Tu contacto de zona te confirmará la nueva fecha en menos de 24 h.</p></div>`;
 else act=`<div class="card"><h3>¿Estarás para recibirla?</h3><p class="sub" style="margin:6px 0 16px">Si no respondes antes de las 6 p. m. de la víspera, se reprograma automáticamente (Plan B).</p><div style="display:grid;gap:10px"><button class="btn green block" data-act="aviso-ok">Confirmo que estaré</button><button class="btn block" data-act="aviso-reprog">Necesito reprogramar</button></div></div>`;
 return pageHead('Aviso de 48 horas','Llega por WhatsApp y, si no hay señal, por SMS.')+
 `<div class="cols"><div class="card"><div class="row" style="margin-bottom:12px"><span class="chip">WhatsApp</span><span class="sub">hace 2 h</span></div><div class="bubble">${msg}<div class="meta">Respaldo: SMS · Cartel en la puerta del colegio</div></div></div>
 <div>${act}<div class="card"><div class="sub">Aviso anterior</div><p style="margin-top:4px;color:var(--ink)">${esc(short(addD(day0,-5)))} · Confirmado · Entregado</p></div></div></div>`;
}
function recepcion(){
 const R=S.reg;
 if(R.done)return pageHead(R.done.queued?'Registro guardado':'Registro enviado')+`<div class="card" style="max-width:720px"><div class="eyebrow">Código de registro</div><h3 style="font-size:28px">${esc(R.done.code)}</h3>
  <p class="sub" style="margin-top:8px">${R.done.queued?'Sin señal: quedó guardado en el teléfono y se enviará solo cuando vuelva la conexión.':'Guía, acta y stock quedaron en un solo documento.'}</p>
  ${R.done.miss.length?`<div style="margin-top:14px;border-top:1px solid var(--line);padding-top:14px"><b style="color:var(--ink)">Se programó reposición</b><p class="sub">Faltante${R.done.miss.length>1?'s':''}: ${R.done.miss.map(esc).join(', ')}. Plazo máximo: ${esc(fmt(R.done.due))}.</p></div>`:'<p class="sub" style="margin-top:12px">Recepción completa. No hay faltantes por reponer.</p>'}
  <div style="display:grid;gap:10px;margin-top:18px"><button class="btn green block" data-go="inspecciones">Completar checklist de seguridad</button><button class="btn block" data-go="incidencias">Ver reposiciones</button><button class="btn block" data-act="reg-new">Registrar otra recepción</button></div></div>`;
 const head=pageHead('Nueva recepción','Guía + acta + stock en un solo documento')+`<div class="prog" aria-hidden="true"><i class="${R.step>=1?'on':''}"></i><i class="${R.step>=2?'on':''}"></i><i class="${R.step>=3?'on':''}"></i></div><p class="sub" style="margin-bottom:16px">Paso ${R.step} de 3</p>`;
 if(R.step===1){
  const rows=ITEMS.map((it,i)=>{const x=R.items[i];return `<div class="card" style="padding:16px"><div class="row"><span class="name" style="font-weight:600;color:var(--ink)">${it.n}</span><span class="sub">Esperado: ${it.q}</span></div>
   <div class="seg" role="group" aria-label="Estado de ${it.n}"><button class="${x.s==='ok'?'sel':''}" data-act="it" data-i="${i}" data-s="ok">Completo</button><button class="${x.s==='falta'?'sel bad':''}" data-act="it" data-i="${i}" data-s="falta">Faltante</button><button class="${x.s==='dañado'?'sel bad':''}" data-act="it" data-i="${i}" data-s="dañado">Dañado</button></div>
   ${x.s==='falta'||x.s==='dañado'?`<div class="stepper"><span>¿Cuántas unidades?</span><button data-act="qty" data-i="${i}" data-d="-1" aria-label="Menos">−</button><output>${x.miss}</output><button data-act="qty" data-i="${i}" data-d="1" aria-label="Más">+</button></div>`:''}</div>`}).join('');
  const ok=R.items.every(x=>x.s);
  return head+`<div class="rgrid">${rows}</div><div style="margin-top:16px;display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button class="btn green" data-act="reg-next" ${ok?'':'disabled'}>Continuar ${I.arrow}</button>${ok?'':'<span class="sub">Marca el estado de los 6 productos.</span>'}</div>`;
 }
 if(R.step===2){
  const miss=R.items.map((x,i)=>x.s!=='ok'?`${ITEMS[i].n} (${x.miss} ${x.s==='dañado'?'dañado':'faltante'})`:null).filter(Boolean);
  return head+`<div style="max-width:720px"><div class="card"><h3>Resumen del stock</h3>${miss.length?`<p class="sub" style="margin-top:6px">${miss.map(esc).join(' · ')}</p>`:'<p class="sub" style="margin-top:6px">Todo llegó completo.</p>'}</div>
  <div class="card"><h3>Observaciones</h3><textarea id="obs" aria-label="Observaciones" style="margin-top:10px" placeholder="Ej.: caja golpeada, producto cerca de vencer">${esc(R.obs)}</textarea><div style="height:12px"></div><button class="phbox" data-act="foto">${R.foto?'✓ Foto adjunta (simulada)':'+ Adjuntar foto de la entrega'}</button></div>
  <div style="margin-top:16px;display:flex;gap:10px"><button class="btn" data-act="reg-back">Atrás</button><button class="btn green" data-act="reg-next">Continuar ${I.arrow}</button></div></div>`;
 }
 const me=S.role==='cae'?'Integrante del CAE':'Director/a';const other=S.role==='cae'?'Director/a':'Integrante del CAE';
 return head+`<div style="max-width:720px"><div class="card"><h3>Acta de recepción</h3><p class="sub" style="margin-top:6px">Confirma con ambas firmas. Si la otra persona no está, puedes pedirle su firma por WhatsApp.</p>
  <label class="chk"><input type="checkbox" id="f1" ${R.firmaMi?'checked':''}><span>Firmo como ${me}: la información es correcta.</span></label>
  <label class="chk"><input type="checkbox" id="f2" ${R.firmaOtro?'checked':''}><span>${other} también firmó (o su firma se solicitó).</span></label></div>
  <div style="margin-top:16px;display:flex;gap:10px"><button class="btn" data-act="reg-back">Atrás</button><button class="btn green" data-act="reg-send" ${R.firmaMi&&R.firmaOtro?'':'disabled'}>Enviar registro único</button></div></div>`;
}
function remaining(r){return Math.max(0,Math.round(72-(NOW.getTime()-r.rep.getTime())/3600e3))}
function incidencias(){
 const st=r=>{const L=['Reportado','Proveedor confirmó','Repuesto'];const cur=r.done?2:r.estado;return `<div class="steps">${L.map((l,i)=>`<span class="${i<=cur?'on':''}"><i></i>${l}</span>`).join('')}</div>`};
 const rs=S.repos.map(r=>{const h=remaining(r);const p=r.done?100:Math.min(100,Math.round((72-h)/72*100));
  return `<div class="card"><div class="row"><div><h3>${esc(r.item)} · ${esc(r.cant)}</h3><span class="sub">Reportado ${esc(short(r.rep))}</span></div><span class="chip ${r.done?'':'y'}">${r.done?'Repuesto':'Quedan '+h+' h'}</span></div>${pct(p)}${st(r)}
  ${r.done?'':`<div style="display:flex;gap:10px;margin-top:16px"><button class="btn out" style="flex:1" data-act="repo-ok" data-id="${r.id}">Ya lo recibí</button><button class="btn" style="flex:1" data-act="repo-esc" data-id="${r.id}">${r.escalada?'Escalado ✓':'No llegó'}</button></div>`}</div>`}).join('');
 const pb=S.planb?`<div class="card"><h3>Entrega reprogramada</h3><p class="sub" style="margin-top:6px">Nueva fecha: ${esc(fmt(S.planb))}, ${WINDOW}. Tu contacto de zona ya fue avisado.</p></div>`
  :`<div class="card"><h3>¿No llegó la entrega?</h3><p class="sub" style="margin:6px 0 14px">Si pasadas las 6 p. m. del día acordado no llegó, repórtalo y elige una nueva fecha.</p><button class="btn block" data-act="planb">Reportar que no llegó</button></div>`;
 return pageHead('Incidencias y plan B','Lo que falta se repone en máximo 72 horas.')+pb+`<h3 style="margin:22px 0 12px;font-size:20px">Faltantes por reponer</h3><div class="rgrid">${rs||'<p class="sub">No hay faltantes.</p>'}</div>`;
}
function menus(){
 return pageHead('Menús de la semana','Platos planificados con productos de la zona')+`<div class="card" style="padding:8px 20px"><table class="t"><tr><th>Día</th><th>Plato</th><th>Aporte principal</th><th>Aceptación</th></tr>${MENUSEM.map(r=>{const s=S.stats.find(x=>x.n===r[1]);return `<tr><td><b style="color:var(--ink)">${r[0]}</b></td><td>${r[1]}</td><td><span class="chip n">${r[2]}</span></td><td>${s?s.ok+' %':'—'}</td></tr>`}).join('')}</table></div>`;
}
function recetario(){
 return pageHead('Recetario regional','Preparaciones con los productos que ya se entregan y los de la zona')+`<div class="g3">${RECETAS.map((r,i)=>`<button class="card" style="text-align:left;margin:0" data-act="receta" data-i="${i}"><div class="dish">${DISH(i)}</div><h3>${r.n}</h3><p class="sub" style="margin-top:6px">${r.t} · ${r.ing.length} ingredientes</p></button>`).join('')}</div>`;
}
function aceptacion(){
 if(isDir()){
  const best=[...S.stats].sort((a,b)=>b.ok-a.ok)[0],worst=[...S.stats].sort((a,b)=>b.no-a.no)[0];
  return pageHead('Aceptación del menú','Estadísticas por plato según las caritas de los estudiantes')+
  `<div class="cols"><div class="card"><h3>Aceptación por plato</h3><p class="sub">Porcentaje de niños según su carita.</p>${S.stats.map(x=>`<div style="margin-top:16px"><div class="row"><span style="color:var(--ink);font-weight:500">${esc(x.n)}</span><span class="sub">${x.ok} % me gustó</span></div><div class="stk" role="img" aria-label="${x.ok} por ciento me gustó, ${x.mid} más o menos, ${x.no} no me gustó"><i style="width:${x.ok}%;background:#16885a"></i><i style="width:${x.mid}%;background:#c9d5cf"></i><i style="width:${x.no}%;background:#e0885e"></i></div></div>`).join('')}
  <div class="chips" style="margin-top:16px"><span class="chip">Me gustó</span><span class="chip n">Más o menos</span><span class="chip r">No me gustó</span></div></div>
  <div><div class="card"><div class="sub">Plato más aceptado</div><h3 style="margin-top:4px">${esc(best.n)}</h3><p class="sub">${best.ok} % de caritas felices</p></div><div class="card"><div class="sub">Mayor desperdicio probable</div><h3 style="margin-top:4px">${esc(worst.n)}</h3><p class="sub">${worst.no} % de caritas tristes</p></div></div></div>`;
 }
 const A=S.acc;const tot=A.v.ok+A.v.mid+A.v.no;
 const face=(k,l)=>`<div class="card" style="margin:0"><div style="color:var(--accent-d)">${FACE[k]}</div><div class="sub" style="margin-top:4px">${l}</div><div class="stepper" style="justify-content:center"><button data-act="vote" data-k="${k}" data-d="-1" aria-label="Menos ${l}">−</button><output>${A.v[k]}</output><button data-act="vote" data-k="${k}" data-d="1" aria-label="Más ${l}">+</button></div></div>`;
 return pageHead('Aceptación del menú','Registra lo que dicen los niños con caritas')+`<div style="max-width:760px"><div class="card"><h3>¿Qué plato sirvieron hoy?</h3><div class="chips">${PLATOS.map((p,i)=>`<button class="cp ${A.plato===i?'sel':''}" data-act="plato" data-i="${i}">${p}</button>`).join('')}</div></div>
 <p class="sub" style="margin:16px 0 10px">Toca el + de cada carita según lo que digan los niños (${tot} votos).</p><div class="faces">${face('ok','Me gustó')}${face('mid','Más o menos')}${face('no','No me gustó')}</div>
 <button class="btn green" style="margin-top:16px" data-act="acept-save" ${tot?'':'disabled'}>Guardar aceptación</button>${A.saved?'<p class="sub" style="margin-top:10px">Aceptación guardada. El director la verá en las estadísticas.</p>':''}</div>`;
}
function inspecciones(){
 const n=S.chk.filter(Boolean).length;
 return pageHead('Inspecciones de seguridad','Checklist de 5 controles al recibir los alimentos')+
 `<div class="cols"><div class="card"><h3>Checklist de recepción</h3><p class="sub">Marca lo que sí se cumple en la entrega. ${n} de 5 controles.</p>${pct(n*20)}<div style="margin-top:8px">${CHECK.map((c,i)=>`<label class="chk"><input type="checkbox" data-chk="${i}" ${S.chk[i]?'checked':''}><span>${c}</span></label>`).join('')}</div><button class="btn green block" style="margin-top:14px" data-act="chk-save" ${n?'':'disabled'}>Guardar inspección</button></div>
 <div class="card">${S.lastInsp?`<h3>Inspección guardada</h3><p class="sub" style="margin:6px 0 10px">${S.lastInsp.n} de 5 controles cumplidos${S.lastInsp.n<5?'. Se avisó al director para revisar los pendientes.':'.'}</p>`:'<h3>Historial</h3>'}${S.insp.map(x=>`<div class="trow"><span>${esc(short(x.f))}</span><span class="chip ${x.n===5?'':'y'}">${x.n} de 5</span></div>`).join('')}</div></div>`;
}
function inventario(){
 const pv=INV.filter(porVencer);
 return pageHead('Inventario de alimentos','Qué hay en el almacén y qué vence primero')+
 (pv.length?`<div class="ban" style="background:#fff;border-color:#8fd0b0"><span class="tile g">${I.warn}</span><div><b style="color:var(--ink)">${pv.length} productos próximos a vencer</b><p style="color:var(--mut)">Úsalos primero: ${pv.map(x=>esc(x.n)).join(', ')}.</p></div><button class="btn out" style="margin-left:auto" data-act="venc">Ver</button></div>`:'')+
 `<div class="card" style="padding:8px 20px">${INV.map((x,i)=>`<button class="trow" data-act="inv" data-i="${i}"><div><b>${x.n}</b><span class="s">Lote ${x.lote} · ${x.q}</span></div><span class="chip ${porVencer(x)?'y':'n'}">${porVencer(x)?'Vence en '+x.d+' días':'Vigente'}</span></button>`).join('')}</div>`;
}
function capacitacion(){
 return pageHead('Capacitación','Guías cortas para usar la plataforma')+`<div class="g3">${GUIAS.map((g,i)=>`<button class="card" style="text-align:left;margin:0" data-act="guia" data-i="${i}"><span class="tile g" style="margin-bottom:14px">${I.cap}</span><h3>${g.n}</h3><p class="sub" style="margin-top:6px">${g.t} de lectura</p></button>`).join('')}</div>`;
}
function reportes(){
 return pageHead('Reportes','Información lista para presentar')+`<div class="cols"><div class="card"><h3>Reporte de gestión</h3><p class="sub" style="margin:6px 0 16px">Resumen mensual de entregas, incidencias, almacén y aceptación de menús.</p><button class="btn green" data-act="reporte">${I.report} Generar reporte de gestión</button></div>
 <div class="card"><h3>Otros reportes</h3>${['Entregas y puntualidad','Inventario y vencimientos','Aceptación por plato'].map(t=>`<div class="trow"><span>${t}</span><span class="chip n">Disponible</span></div>`).join('')}</div></div>`;
}
function usuarios(){
 return pageHead('Usuarios y roles','Quién puede ver y hacer qué en la institución')+`<div class="card" style="padding:8px 20px"><table class="t"><tr><th>Usuario</th><th>Rol</th><th>Acceso</th></tr>${Object.values(USERS).map(u=>`<tr><td><b style="color:var(--ink)">${u.name}</b></td><td>${u.role}</td><td><span class="chip ${u.dir?'':'n'}">${u.dir?'Gestión y reportes':'Operación y recepción'}</span></td></tr>`).join('')}</table></div>`;
}
function config(){
 const t=S.cfgTab;
 const side=[['inst','Institución'],['notif','Notificaciones'],['conn','Conectividad'],['seg','Seguridad']];
 let body;
 if(t==='inst')body=`<div class="card"><h3>Preferencias generales</h3><p class="sub">Información visible en reportes y comprobantes</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:18px 0"><div><label class="sub" style="font-weight:600">Institución educativa</label><input class="f" value="${SCHOOL}" readonly style="margin-top:6px"></div><div><label class="sub" style="font-weight:600">Código modular</label><input class="f" value="0312456" readonly style="margin-top:6px"></div><div><label class="sub" style="font-weight:600">Región</label><input class="f" value="Lima" readonly style="margin-top:6px"></div><div><label class="sub" style="font-weight:600">Zona horaria</label><input class="f" value="UTC-5 · Lima" readonly style="margin-top:6px"></div></div>
   <div class="tog"><div><b>Modo de trabajo sin conexión</b><span>Guardar registros localmente hasta recuperar conexión.</span></div><button class="sw ${S.cfg.off?'on':''}" data-act="cfg" data-k="off" role="switch" aria-checked="${S.cfg.off}" aria-label="Modo sin conexión"></button></div>
   <div class="tog"><div><b>Notificaciones operativas</b><span>Alertas de entregas, incidencias y vencimientos.</span></div><button class="sw ${S.cfg.notif?'on':''}" data-act="cfg" data-k="notif" role="switch" aria-checked="${S.cfg.notif}" aria-label="Notificaciones"></button></div>
   <button class="btn green" style="margin-top:16px" data-act="cfg-save">Guardar cambios</button></div>`;
 else body=`<div class="card"><h3>${side.find(s=>s[0]===t)[1]}</h3><p class="sub" style="margin-top:6px">${t==='notif'?'Avisos de entregas 48 horas antes, reposiciones y productos próximos a vencer, por WhatsApp o SMS.':t==='conn'?'Los registros se guardan en el teléfono y se sincronizan cuando vuelve la señal. Puedes simular la falta de conexión con el botón de la parte superior.':'Acceso por perfil y registro de quién firma cada acta de recepción.'}</p></div>`;
 return pageHead('Configuración','Preferencias de institución, conectividad y notificaciones.')+`<div style="display:grid;grid-template-columns:220px minmax(0,1fr);gap:18px" class="cfgrid"><div class="card" style="padding:10px;align-self:start">${side.map(([k,l])=>`<button class="trow" style="padding:12px;border:0;border-radius:10px;${t===k?'background:var(--mint);color:var(--accent-d);font-weight:700':''}" data-act="cfgtab" data-v="${k}">${l}</button>`).join('')}</div>${body}</div>`;
}
const SCR={inicio,dashboard,calendario,avisos,recepcion,incidencias,menus,recetario,aceptacion,inspecciones,inventario,capacitacion,reportes,usuarios,config};
const TITLES={inicio:['INICIO',()=>'Buenos días, '+U().name.split(' ')[0]],dashboard:['ENTREGA CLARA','Dashboard'],calendario:['ENTREGA CLARA','Calendario'],avisos:['ENTREGA CLARA','Avisos'],recepcion:['ENTREGA CLARA','Recepción'],incidencias:['ENTREGA CLARA','Incidencias'],menus:['MENÚ MI REGIÓN','Menús'],recetario:['MENÚ MI REGIÓN','Recetario'],aceptacion:['MENÚ MI REGIÓN','Aceptación'],inspecciones:['DESPENSA SEGURA','Inspecciones'],inventario:['DESPENSA SEGURA','Inventario'],capacitacion:['DESPENSA SEGURA','Capacitación'],reportes:['GESTIÓN','Reportes'],usuarios:['GESTIÓN','Usuarios y roles'],config:['CONFIGURACIÓN','Configuración']};
const NAV=[
 [null,[['inicio','Inicio',I.home]]],
 ['ENTREGA CLARA',[['dashboard','Dashboard',I.box,1],['calendario','Calendario',I.cal],['recepcion','Recepción',I.clip],['incidencias','Incidencias',I.warn]]],
 ['MENÚ MI REGIÓN',[['menus','Menús',I.fork],['recetario','Recetario',I.book],['aceptacion','Aceptación',I.cap]]],
 ['DESPENSA SEGURA',[['inspecciones','Inspecciones',I.shield],['inventario','Inventario',I.boxes],['capacitacion','Capacitación',I.cap]]],
 ['GESTIÓN',[['reportes','Reportes',I.report,1],['usuarios','Usuarios y roles',I.users,1],['config','Configuración',I.gear]]]
];

/* ================= render ================= */
function renderBanner(){
 const T=S.test;const el=$('#banner');if(!el)return;
 if(!T.on||!T.task||T.task>T.n){el.innerHTML='';return}
 const k=curTask();const d=T.done[T.task];
 el.innerHTML=`<div class="banner" role="status"><div><b>Tarea ${T.task} de ${T.n}</b> · ${esc(k.txt)}</div>${d?'<button class="tbtn on" data-act="test">✓ Listo</button>':''}</div>`;
}
function welcome(){
 const P=Object.values(USERS);
 $('#root').innerHTML=`<div class="welcome"><div class="wl">
  <div class="logo"><i>${I.fork}</i><span>ALIMENTA<em>360</em></span></div>
  <span class="tag">${I.leaf} GESTIÓN QUE NUTRE EL FUTURO</span>
  <h1>Alimentación segura, gestión inteligente.</h1>
  <p class="sub">Una plataforma integral para asegurar entregas puntuales, menús regionales y almacenes seguros en cada escuela.</p>
  <div class="stats"><div><b>96%</b><span>Entregas puntuales</span></div><div><b>84%</b><span>Aceptación del menú</span></div><div><b>1,248</b><span>Estudiantes atendidos</span></div></div>
  <div class="photo" id="hero"><svg class="fb" viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="gp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfc6b3"/><stop offset="1" stop-color="#8f8774"/></linearGradient><radialGradient id="gb"><stop offset="0" stop-color="#f4efe4"/><stop offset="1" stop-color="#d8cfba"/></radialGradient></defs><rect width="600" height="260" fill="url(#gp)"/>
   <g><circle cx="150" cy="120" r="105" fill="#e9e2d0" stroke="#2c4a6b" stroke-width="7"/><circle cx="150" cy="120" r="82" fill="url(#gb)"/><g fill="#efe9d8"><circle cx="120" cy="105" r="14"/><circle cx="150" cy="95" r="16"/><circle cx="175" cy="115" r="13"/><circle cx="140" cy="135" r="15"/><circle cx="168" cy="140" r="11"/></g><g fill="#5c8a4b"><circle cx="110" cy="130" r="4"/><circle cx="180" cy="100" r="3.5"/><circle cx="130" cy="150" r="3"/></g><g fill="#e0933a"><rect x="150" y="118" width="12" height="9" rx="2"/><rect x="118" y="120" width="10" height="8" rx="2"/></g></g>
   <g><circle cx="400" cy="140" r="115" fill="#e9e2d0" stroke="#2c4a6b" stroke-width="7"/><circle cx="400" cy="140" r="92" fill="url(#gb)"/><g fill="#f3eddc"><circle cx="372" cy="120" r="16"/><circle cx="405" cy="112" r="18"/><circle cx="430" cy="135" r="14"/><circle cx="388" cy="152" r="16"/><circle cx="420" cy="165" r="12"/></g><g fill="#5c8a4b"><circle cx="360" cy="145" r="4"/><circle cx="440" cy="120" r="3.5"/><circle cx="395" cy="175" r="3"/></g><g fill="#e0933a"><rect x="405" y="140" width="13" height="9" rx="2"/><rect x="368" y="138" width="10" height="8" rx="2"/></g></g>
   <g><circle cx="560" cy="60" r="70" fill="#e9e2d0" stroke="#2c4a6b" stroke-width="6"/><circle cx="560" cy="60" r="52" fill="url(#gb)"/></g></svg><span>${SCHOOL} · Lima</span></div></div>
 <div class="wr"><h2>Bienvenido</h2><p class="lead">Selecciona un perfil para explorar el prototipo.</p><div class="lab">Perfil de demostración</div>
  ${P.map(u=>`<button class="prof ${S.pick===u.key?'sel':''}" data-act="pick" data-k="${u.key}" role="radio" aria-checked="${S.pick===u.key}"><span class="pi">${u.ic}</span><span><b>${u.role}</b><small>${u.desc}</small></span><span class="rd">${I.check}</span></button>`).join('')}
  <button class="btn green block" style="margin-top:10px;min-height:50px;font-size:15.5px" data-role="${S.pick}">Ingresar a la plataforma ${I.arrow}</button>
  <div class="note"><span style="color:var(--mut)">${I.wifi}</span><div><b>Funciona con conectividad intermitente</b>Los registros se sincronizan al recuperar conexión.</div></div>
  <button class="wtest" data-act="test">Modo prueba (para quien facilita)</button></div></div><button class="fab" data-act="contacto" aria-label="Ayuda">?</button>`;
}
function shell(){
 const u=U();const [ey,ti]=TITLES[S.screen];const title=typeof ti==='function'?ti():ti;
 const nav=NAV.map(([sec,items])=>{const it=items.filter(i=>!i[3]||isDir());if(!it.length)return'';return (sec?`<div class="sec">${sec}</div>`:'')+it.map(([k,l,ic])=>`<button class="ni ${S.screen===k?'on':''}" data-go="${k}" ${S.screen===k?'aria-current="page"':''}>${ic}<span>${l}</span></button>`).join('')}).join('');
 const pend=S.queue.length;
 $('#root').innerHTML=`<div class="app"><aside class="side ${S.menuOpen?'open':''}" id="side"><div class="logo"><i>${I.fork}</i><span>ALIMENTA<em>360</em><small>GESTIÓN ESCOLAR</small></span></div><nav aria-label="Navegación principal">${nav}</nav>
 <button class="help" data-act="contacto">${I.shield}<span><b>¿Necesitas ayuda?</b><span>Contacto de zona y guía rápida</span></span></button><div class="collapse">${I.left} Contraer menú</div></aside>
 <div class="drawer-bg ${S.menuOpen?'open':''}" data-act="menu"></div>
 <div class="main"><header class="hdr"><div class="hl"><button class="burger" data-act="menu" aria-label="Abrir menú">${I.menu}</button><div><div class="ey">${ey}</div><h1>${esc(title)}</h1></div></div>
 <div class="hr"><button class="tbtn ${S.test.on?'on':''}" data-act="test">Modo prueba</button><button class="sync ${S.offline?'off':''}" data-act="net" aria-label="Simular conexión">${I.wifi}<span class="lbl">${S.offline?'Sin conexión'+(pend?' · '+pend+' por sincronizar':''):(pend?pend+' por sincronizar':'En línea')}</span></button>
 <button class="bell" data-go="avisos" aria-label="Avisos">${I.bell}${S.aviso===null?'<i></i>':''}</button><span class="sep"></span>
 <button class="user" data-act="switch" aria-label="Cambiar de perfil"><span class="av">${u.ini}</span><div><b>${u.name}</b><small>${SCHOOL}</small></div></button><button class="bell" data-act="logout" aria-label="Salir">${I.out}</button></div></header>
 <div class="content"><div id="banner"></div><div id="page"></div></div></div></div><button class="fab" data-act="contacto" aria-label="Ayuda">?</button>`;
 $('#page').innerHTML=SCR[S.screen]();renderBanner();
}
function render(){
 if(!S.role){welcome();return}
 if(!NAV.some(([,it])=>it.some(i=>i[0]===S.screen&&(!i[3]||isDir()))) && S.screen!=='avisos')S.screen='inicio';
 shell();
}
function go(s){S.screen=s;S.menuOpen=false;log('nav',s);if(s==='aceptacion'&&isDir())log('stats_ver');render();window.scrollTo(0,0)}
function sheet(html){$('#ovl').innerHTML=`<div class="ov" data-act="close"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`}
function close(){$('#ovl').innerHTML=''}
const X='<button class="x" data-act="close" aria-label="Cerrar">×</button>';

/* ================= sheets ================= */
function sheetCal(i){
 const x=deliveries[i];log('cal_detail',String(i));const L=['Programada','Confirmada','En camino','Entregada'];
 sheet(`${X}<div class="eyebrow">Entrega ${i+1} del mes</div><h2>${esc(cap1(fmt(x.date)))}</h2>
 <div class="card" style="box-shadow:none;margin-top:12px"><div class="row"><span class="sub">Horario</span><b style="color:var(--ink)">${WINDOW}</b></div><div class="row" style="margin-top:10px"><span class="sub">Proveedor</span><b style="color:var(--ink)">${PROV}</b></div><div class="row" style="margin-top:10px"><span class="sub">Estado</span><b style="color:var(--ink)">${x.state}</b></div><div class="row" style="margin-top:10px"><span class="sub">Aviso</span><b style="color:var(--ink)">${esc(short(addD(x.date,-2)))}</b></div>
 <div class="steps">${L.map((l,k)=>`<span class="${k<=x.step?'on':''}"><i></i>${l}</span>`).join('')}</div></div>
 <button class="btn block" style="margin-top:14px" data-act="close">Entendido</button>`);
}
function sheetReprog(){
 const opts=['No habrá nadie en la escuela','Feriado o actividad escolar','Camino cerrado o lluvias','Otro motivo'];
 sheet(`${X}<h2>Reprogramar entrega</h2><p class="lead">Elige el motivo.</p><div class="chips" id="mot">${opts.map((o,i)=>`<button class="cp ${i===0?'sel':''}" data-act="mot" data-v="${esc(o)}">${o}</button>`).join('')}</div>
 <p class="sub" style="margin-top:16px">Nueva fecha sugerida: <b style="color:var(--ink)">${esc(fmt(addD(deliveries[0].date,2)))}</b></p><button class="btn green block" style="margin-top:14px" data-act="reprog-send">Enviar solicitud</button>`);
 sheetReprog.v=opts[0];
}
function sheetContacto(){
 log('contact_open');
 sheet(`${X}<div class="eyebrow">Contacto de zona 3</div><h2>Ana Huamán</h2><p class="lead">Atiende lunes a sábado, 7:00 a. m. a 6:00 p. m. Responde en menos de 2 horas.</p>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px"><button class="btn" data-act="llamar">${I.phone} Llamar</button><button class="btn green" data-act="wa">WhatsApp</button></div>
 <p class="sub" style="margin-top:16px">Mensajes rápidos</p><div class="chips"><button class="cp" data-act="wa" data-m="Mi entrega no llegó">Mi entrega no llegó</button><button class="cp" data-act="wa" data-m="Faltan productos">Faltan productos</button><button class="cp" data-act="wa" data-m="Necesito reprogramar">Necesito reprogramar</button></div>`);
}
function sheetWA(m){
 log('contact_wa',m||'');
 sheet(`${X}<h2>Abriendo WhatsApp</h2><p class="lead">En la versión real se abre el chat con el contacto de zona. Mensaje preparado:</p><div class="bubble" style="margin-top:14px">${esc(m||'Hola, tengo una consulta sobre la entrega.')}<div class="meta">Para: Ana Huamán · Contacto de zona 3</div></div><button class="btn block" style="margin-top:16px" data-act="close">Listo</button>`);
}
function sheetInv(i){
 const x=INV[i];if(porVencer(x))log('venc_ver',x.n);
 sheet(`${X}<div class="eyebrow">Lote ${x.lote}</div><h2>${x.n}</h2><div class="card" style="box-shadow:none;margin-top:12px"><div class="row"><span class="sub">En almacén</span><b style="color:var(--ink)">${x.q}</b></div><div class="row" style="margin-top:10px"><span class="sub">Vence en</span><b style="color:var(--ink)">${x.d} días</b></div></div>
 <p class="lead" style="margin-top:12px">${porVencer(x)?'Próximo a vencer: úsalo primero en el menú de esta semana.':'Vigente. Se usa después de los productos que vencen antes.'}</p><button class="btn block" style="margin-top:14px" data-act="close">Entendido</button>`);
}
function sheetVenc(){
 const pv=INV.filter(porVencer);log('venc_ver','lista');
 sheet(`${X}<h2>Próximos a vencer</h2><p class="lead">Úsalos primero.</p><div style="margin-top:8px">${pv.map(x=>`<div class="trow"><div><b>${x.n}</b><span class="s">Lote ${x.lote} · ${x.q}</span></div><span class="chip y">${x.d} días</span></div>`).join('')}</div><button class="btn block" style="margin-top:14px" data-act="close">Entendido</button>`);
}
function sheetReceta(i){
 const r=RECETAS[i];log('receta_ver',r.n);
 sheet(`${X}<div class="eyebrow">Receta regional · ${r.t}</div><h2>${r.n}</h2><div class="dish dish-lg">${DISH(i)}</div><div class="card" style="box-shadow:none;margin-top:12px"><h3>Ingredientes</h3><p class="sub" style="margin-top:6px">${r.ing.join(' · ')}</p></div>
 <div class="card" style="box-shadow:none"><h3>Preparación</h3>${r.pasos.map((p,k)=>`<div class="row" style="align-items:flex-start;margin-top:12px;justify-content:flex-start"><span class="chip">${k+1}</span><span style="flex:1;color:var(--ink2)">${p}</span></div>`).join('')}</div><button class="btn block" style="margin-top:14px" data-act="close">Cerrar</button>`);
}
function sheetGuia(i){
 const g=GUIAS[i];sheet(`${X}<div class="eyebrow">Guía · ${g.t}</div><h2>${g.n}</h2><div style="margin-top:8px">${g.pasos.map((p,k)=>`<div class="row" style="align-items:flex-start;margin-top:12px;justify-content:flex-start"><span class="chip">${k+1}</span><span style="flex:1">${p}</span></div>`).join('')}</div><button class="btn block" style="margin-top:16px" data-act="close">Cerrar</button>`);
}
function sheetReporte(){
 log('reporte_gen');const inc=S.repos.filter(r=>!r.done).length+(S.planb?1:0);
 sheet(`${X}<div class="eyebrow">Reporte de gestión · ${esc(fmt(NOW,{month:'long',year:'numeric'}))}</div><h2>${SCHOOL}</h2>
 <div class="card" style="box-shadow:none;margin-top:12px;padding:8px 14px"><table class="t"><tr><th>Indicador</th><th>Valor</th></tr><tr><td>Entregas puntuales</td><td>96 %</td></tr><tr><td>Entregas completas</td><td>92 %</td></tr><tr><td>Incidencias abiertas</td><td>${inc}</td></tr><tr><td>Productos próximos a vencer</td><td>${INV.filter(porVencer).length}</td></tr><tr><td>Aceptación de menús</td><td>${Math.round(S.stats.reduce((a,x)=>a+x.ok,0)/S.stats.length)} %</td></tr></table></div>
 <p class="lead" style="margin-top:12px">Recomendación: usar primero fruta, huevos y leche, y repetir la mazamorra de avena, que es el plato mejor aceptado.</p>
 <button class="btn green block" style="margin-top:14px" data-act="descargar">${I.down} Descargar PDF (simulado)</button><button class="btn block" style="margin-top:8px" data-act="close">Cerrar</button>`);
}

/* ================= modo prueba ================= */
const lastRes=()=>STORE.filter(p=>p.fin);
function sheetTest(){
 const T=S.test;let body='';
 if(!T.on){
  body=`<h2>Modo prueba</h2><p class="lead">Para quien facilita la prueba. Registra tiempos, toques, ayudas y valoraciones de cada participante. Cada perfil tiene sus propias 9 tareas.</p>
  <div class="card" style="box-shadow:none;margin-top:14px"><div class="eyebrow">Participante nuevo</div><select class="f" id="tperf" aria-label="Perfil"><option value="CAE">Perfil: CAE / familia (9 tareas)</option><option value="Director/docente">Perfil: director/a o docente (9 tareas)</option></select>
  <input class="f" type="text" id="tid" aria-label="Código" placeholder="Código del participante (ej. C1, D1)" style="margin-top:10px"><button class="btn green block" style="margin-top:12px" data-act="t-start">Empezar prueba</button></div>
  <div class="card" style="box-shadow:none"><div class="row"><b style="color:var(--ink)">Resultados guardados</b><span class="chip n">${lastRes().length}</span></div><button class="btn block" style="margin-top:10px" data-act="t-results">Ver y copiar resultados</button></div>`;
 }else if(T.task===0){
  body=`<h2>${esc(T.id)} · ${esc(T.perfil)}</h2><p class="lead">Lee cada tarea en voz alta, pide pensar en voz alta y no ayudes salvo que se bloquee.</p><button class="btn green block" style="margin-top:14px" data-act="t-next">Iniciar tarea 1</button>`;
 }else if(T.task<=T.n){
  const k=curTask();const d=T.done[T.task];
  body=`<h2>Tarea ${T.task} de ${T.n} · ${k.f}</h2><p class="lead">${esc(k.txt)}</p>
  <div class="card" style="box-shadow:none;margin-top:14px"><div class="row"><span>Estado</span><span class="chip ${d?'':'n'}">${d?'✓ '+d.seg+' s · '+d.inter+' toques':'En curso…'}</span></div>
  <div class="row" style="margin-top:12px"><span>Ayudas dadas</span><div class="stepper" style="margin:0"><button data-act="t-help" data-d="-1">−</button><output>${T.ayudas}</output><button data-act="t-help" data-d="1">+</button></div></div></div>
  <div style="display:grid;gap:10px;margin-top:14px"><button class="btn green block" data-act="t-next">${T.task<T.n?'Siguiente tarea':'Terminar tareas'}</button><button class="btn block" data-act="t-skip">Marcar como no completada y seguir</button><button class="btn block" data-act="close">Volver a la app</button></div>`;
 }else{
  const q=['Entendí qué hacer en cada pantalla.','Pude hacer las tareas rápido.','Me sentí seguro/a usando la plataforma.','Me daría más tranquilidad saber cuándo llega la comida.','Usaría esto en mi escuela.'];
  body=`<h2>Valoración final</h2><p class="lead">1 = muy en desacuerdo · 5 = muy de acuerdo</p>`+q.map((t,i)=>`<div style="margin-top:10px;color:var(--ink)">${t}</div><div class="likert">${[1,2,3,4,5].map(n=>`<button data-act="lk" data-q="${i}" data-n="${n}" class="${T.lk&&T.lk[i]===n?'sel':''}">${n}</button>`).join('')}</div>`).join('')+
  `<div style="color:var(--ink)">¿Qué fue lo más confuso?</div><textarea id="c1" aria-label="Lo más confuso" style="margin-top:6px">${esc(T.c1||'')}</textarea><div style="color:var(--ink);margin-top:12px">¿Qué cambiarías o agregarías?</div><textarea id="c2" aria-label="Qué cambiaría" style="margin-top:6px">${esc(T.c2||'')}</textarea><button class="btn green block" style="margin-top:14px" data-act="t-save">Guardar participante</button>`;
 }
 sheet(X+body);
}
function csv(){
 const H=['id','perfil'];for(let i=1;i<=9;i++)H.push('T'+i+'_seg','T'+i+'_toques');
 H.push('tareas_ok','ayudas','L1_entendi','L2_rapido','L3_seguro','L4_tranquilidad','L5_usaria','confuso','cambiar');
 const rows=lastRes().map(p=>{const c=[p.id,p.perfil];for(let i=1;i<=9;i++){const d=p.tasks[i];c.push(d?d.seg:'',d?d.inter:'')}
  c.push(Object.keys(p.tasks).length,p.ayudas);for(let i=0;i<5;i++)c.push((p.lk||[])[i]||'');c.push('"'+(p.c1||'').replace(/"/g,"'")+'"','"'+(p.c2||'').replace(/"/g,"'")+'"');return c.join(',')});
 return [H.join(',')].concat(rows).join('\n');
}
function sheetResults(){
 const rs=lastRes();
 const tr=rs.map(p=>`<tr><td>${esc(p.id)}</td><td>${esc(p.perfil)}</td><td>${Object.keys(p.tasks).length}/9</td><td>${p.ayudas}</td><td>${(p.lk||[]).join('·')}</td></tr>`).join('');
 sheet(`${X}<h2>Resultados</h2><p class="lead">${rs.length} participante(s). Copia la tabla y pégala en tu portafolio o envíala para generar la versión 2.</p><table class="t" style="margin-top:10px"><tr><th>ID</th><th>Perfil</th><th>Tareas</th><th>Ayudas</th><th>Likert</th></tr>${tr||'<tr><td colspan="5">Aún no hay participantes.</td></tr>'}</table>
 <button class="btn green block" style="margin-top:14px" data-act="t-copy">Copiar resultados (CSV)</button><button class="btn block" style="margin-top:8px" data-act="t-clear">Borrar resultados guardados</button>`);
}
function resetDemo(){
 S.aviso=null;S.avisoMotivo=null;S.reg=freshReg();S.repos=seedRepos();S.planb=null;S.chk=CHECK.map(()=>false);S.lastInsp=null;S.insp=[{f:addD(day0,-3),n:5}];
 S.acc={plato:0,v:{ok:0,mid:0,no:0},saved:false};S.stats=seedStats();S.queue=[];S.offline=false;S.screen='inicio';
}

/* ================= eventos ================= */
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-go],[data-act],[data-role]');if(!t)return;
 if(t.dataset.role){S.role=t.dataset.role;S.screen='inicio';log('role',S.role);render();return}
 if(t.dataset.go){go(t.dataset.go);return}
 const a=t.dataset.act;
 switch(a){
  case 'close':if(e.target.closest('.sheet')&&t.classList.contains('ov'))return;close();break;
  case 'pick':S.pick=t.dataset.k;render();break;
  case 'menu':S.menuOpen=!S.menuOpen;render();break;
  case 'switch':log('switch');S.role=null;S.menuOpen=false;render();break;
  case 'logout':log('switch');S.role=null;render();break;
  case 'net':{S.offline=!S.offline;if(!S.offline&&S.queue.length){toast('Se sincronizaron '+S.queue.length+' registro(s) guardados');log('offline_sync',String(S.queue.length));S.queue=[]}else toast(S.offline?'Sin conexión: los registros se guardarán en el teléfono':'Conexión recuperada');render();break}
  case 'ban':sheetCal(0);break;
  case 'exportar':sheetReporte();break;
  case 'cal':sheetCal(+t.dataset.i);break;
  case 'aviso-ok':S.aviso='confirmado';log('aviso_confirm');render();toast('Confirmación enviada al proveedor');break;
  case 'aviso-reprog':sheetReprog();break;
  case 'mot':sheetReprog.v=t.dataset.v;document.querySelectorAll('#mot .cp').forEach(c=>c.classList.toggle('sel',c===t));break;
  case 'reprog-send':S.aviso='reprog';S.avisoMotivo=sheetReprog.v;close();log('aviso_reprog',sheetReprog.v);render();break;
  case 'it':S.reg.items[+t.dataset.i].s=t.dataset.s;log('reg_item',ITEMS[+t.dataset.i].n+':'+t.dataset.s);render();break;
  case 'qty':{const x=S.reg.items[+t.dataset.i];x.miss=Math.max(1,x.miss+(+t.dataset.d));render();break}
  case 'foto':S.reg.foto=!S.reg.foto;log('reg_foto');render();break;
  case 'reg-next':{const o=$('#obs');if(o)S.reg.obs=o.value;S.reg.step++;log('reg_step',String(S.reg.step));render();window.scrollTo(0,0);break}
  case 'reg-back':{const o=$('#obs');if(o)S.reg.obs=o.value;S.reg.step--;render();break}
  case 'reg-send':{
   const miss=S.reg.items.map((x,i)=>x.s!=='ok'?`${ITEMS[i].n} (${x.miss})`:null).filter(Boolean);
   const code='REG-'+String(NOW.getFullYear()).slice(2)+'-'+String(Math.floor(1000+Math.random()*9000));
   S.reg.done={code,miss,due:new Date(NOW.getTime()+72*3600e3),queued:S.offline};if(S.offline)S.queue.push(code);
   S.reg.items.forEach((x,i)=>{if(x.s!=='ok')S.repos.push({id:'n'+Date.now()+i,item:ITEMS[i].n,cant:x.miss+' '+(x.s==='dañado'?'dañado(s)':'faltante(s)'),rep:new Date(),estado:0,done:false,escalada:false})});
   log('reg_submit',miss.length?'falta '+miss.join(';'):'completo');render();break}
  case 'reg-new':S.reg=freshReg();render();break;
  case 'planb':S.planb=addD(day0,1);log('planb_report');render();toast('Entrega reprogramada');break;
  case 'repo-ok':{const r=S.repos.find(x=>x.id===t.dataset.id);r.done=true;log('repo_recibida',r.item);render();toast('Reposición confirmada');break}
  case 'repo-esc':{const r=S.repos.find(x=>x.id===t.dataset.id);r.escalada=true;log('repo_escalar',r.item);render();sheetContacto();break}
  case 'contacto':sheetContacto();break;
  case 'llamar':log('contact_call');toast('Llamando… (simulado en el prototipo)');break;
  case 'wa':sheetWA(t.dataset.m);break;
  case 'inv':sheetInv(+t.dataset.i);break;
  case 'venc':sheetVenc();break;
  case 'chk-save':{const n=S.chk.filter(Boolean).length;S.insp.unshift({f:NOW,n});S.lastInsp={n};log('check_done',String(n));S.chk=CHECK.map(()=>false);render();toast('Inspección guardada');break}
  case 'receta':sheetReceta(+t.dataset.i);break;
  case 'guia':sheetGuia(+t.dataset.i);break;
  case 'plato':S.acc.plato=+t.dataset.i;render();break;
  case 'vote':{const A=S.acc;A.v[t.dataset.k]=Math.max(0,A.v[t.dataset.k]+(+t.dataset.d));render();break}
  case 'acept-save':{const A=S.acc;const s=S.stats[A.plato];const tot=A.v.ok+A.v.mid+A.v.no;const base=100;
     const ok=Math.round((s.ok*base+A.v.ok*100)/(base+tot)),no=Math.round((s.no*base+A.v.no*100)/(base+tot));s.ok=ok;s.no=no;s.mid=Math.max(0,100-ok-no);
     A.saved=true;log('acept_save',PLATOS[A.plato]+':'+A.v.ok+'/'+A.v.mid+'/'+A.v.no);render();toast('Aceptación guardada');break}
  case 'reporte':sheetReporte();break;
  case 'descargar':log('reporte_desc');toast('Descarga simulada del PDF');break;
  case 'cfg':{S.cfg[t.dataset.k]=!S.cfg[t.dataset.k];render();break}
  case 'cfg-save':toast('Cambios guardados');break;
  case 'cfgtab':S.cfgTab=t.dataset.v;render();break;
  case 'test':sheetTest();break;
  case 't-start':{const id=($('#tid').value||'P'+(STORE.length+1)).trim();const perfil=$('#tperf').value;const set=SETS[perfil];resetDemo();
     S.test={on:true,id,perfil,set,n:set.length,task:0,tstart:0,ayudas:0,done:{},lk:[]};LOG=[];log('test_start',id);sheetTest();break}
  case 't-next':{const T=S.test;T.task++;if(T.task<=T.n){T.tstart=Date.now();const k=curTask();if(k.setup)k.setup();if(S.role)S.screen='inicio';render();close()}else{renderBanner();sheetTest()}break}
  case 't-skip':{const T=S.test;toast('Tarea '+T.task+' sin completar');log('task_skip',String(T.task));T.task++;if(T.task<=T.n){T.tstart=Date.now();const k=curTask();if(k.setup)k.setup();if(S.role)S.screen='inicio';render();close()}else{renderBanner();sheetTest()}break}
  case 't-help':S.test.ayudas=Math.max(0,S.test.ayudas+(+t.dataset.d));sheetTest();break;
  case 'lk':{const T=S.test;T.lk=T.lk||[];T.lk[+t.dataset.q]=+t.dataset.n;const c1=$('#c1'),c2=$('#c2');if(c1)T.c1=c1.value;if(c2)T.c2=c2.value;sheetTest();break}
  case 't-save':{const T=S.test;const c1=$('#c1'),c2=$('#c2');STORE.push({id:T.id,perfil:T.perfil,tasks:T.done,ayudas:T.ayudas,lk:T.lk,c1:c1?c1.value:'',c2:c2?c2.value:'',fin:true});saveStore();
     S.test={on:false,id:null,perfil:'',set:[],n:0,task:0,tstart:0,ayudas:0,done:{}};resetDemo();S.role=null;render();close();toast('Participante guardado');break}
  case 't-results':sheetResults();break;
  case 't-copy':{const c=csv();(navigator.clipboard?navigator.clipboard.writeText(c):Promise.reject()).then(()=>toast('Resultados copiados')).catch(()=>{sheet(`${X}<h2>Copia manual</h2><textarea style="min-height:200px" readonly>${esc(c)}</textarea>`)});break}
  case 't-clear':STORE=[];saveStore();sheetResults();break;
 }
});
document.addEventListener('change',e=>{
 if(e.target.id==='f1'){S.reg.firmaMi=e.target.checked;render()}
 if(e.target.id==='f2'){S.reg.firmaOtro=e.target.checked;render()}
 if(e.target.dataset&&e.target.dataset.chk!==undefined){S.chk[+e.target.dataset.chk]=e.target.checked;log('chk_item',e.target.dataset.chk);render()}
 if(e.target.dataset&&e.target.dataset.sel==='chart'){S.chartN=+e.target.value;render()}
});
render();

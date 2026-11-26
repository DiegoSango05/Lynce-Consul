const $=s=>document.querySelector(s);
$('#th').onclick=()=>{const r=document.documentElement;r.dataset.theme=getComputedStyle(r).colorScheme==='dark'?'light':'dark'};
/* menú recogido */
const mn=$('#menu'),bg=$('#burger'),menu=o=>{mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');bg.textContent=o?'✕':'☰'};
bg.onclick=e=>{e.stopPropagation();menu(!mn.classList.contains('open'))};
mn.querySelectorAll('a').forEach(a=>a.onclick=()=>menu(false));
document.addEventListener('click',e=>{if(!mn.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mn.classList.contains('open')){menu(false);bg.focus()}});
$('#hl').onchange=e=>$('#org').classList.toggle('hl',e.target.checked);
/* EQUIPO */
const T=[
{n:"Rubén Martínez Cabedo",r:"Director de proyecto",c:"#1B4060",f:"Grado en Ingeniería Informática, UJI",e:["Coordinación del proyecto y relación con el cliente","Planificación y control de entregables"],s:["Gestión de proyectos","Comunicación","Planificación"],cv:"cv/CV_RubenMC.pdf"},
{n:"Diego Sánchez Gómez",r:"Analista de procesos",c:"#3776A8",f:"Grado en Ingeniería Informática, UJI",e:["Modelado de procesos de negocio (BPMN)","Detección de problemas y mejoras"],s:["BPMN","Análisis","Entrevistas"],cv:"cv/CV_DiegoSánchez.pdf"},
{n:"Sandra Giménez Albiñana",r:"Consultora funcional ERP",c:"#3AB3B1",f:"Grado en Matemática Computacional, UJI",e:["Definición de requisitos funcionales","Comparativa y selección de ERP"],s:["Odoo","SAP","Requisitos"],cv:"cv/CV_SandraGimenez.pdf"},
{n:"Javier García Bermejo",r:"Responsable de datos y calidad",c:"#4F8FBF",f:"Grado en Matemática Computacional, UJI",e:["Migración y calidad de datos","Trazabilidad y KPIs"],s:["Datos","SQL","KPIs"],cv:"cv/CV_JavierGarcía.pdf"}];
const tm=$('#team');
T.forEach((m,i)=>{const b=document.createElement('button');b.className='card member';b.setAttribute('aria-pressed','false');
b.innerHTML=`<div class="av" style="background:${m.c}">${m.n.split(' ').map(x=>x[0]).join('').slice(0,2)}</div><h3>${m.n}</h3><p>${m.r}</p>`;
b.onclick=()=>{[...tm.children].forEach(c=>c.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');
$('#cv').innerHTML=`<div><h3>${m.n} · ${m.r}</h3><p class="mut mt-8">${m.f}</p><div class="mt-12">${m.s.map(x=>`<span class="pill">${x}</span>`).join('')}</div></div><div><h4>Experiencia y funciones</h4><ul>${m.e.map(x=>`<li>${x}</li>`).join('')}</ul><p class="mt-12"><a href="${m.cv}" target="_blank" rel="noopener noreferrer">Ver CV completo</a></p></div>`};
tm.append(b)});tm.children[0].click();
/* PROCESO */
const P=[
["Solicitud de producto","Cliente","Responsable de compras del cliente","Solicitud de pedido","Correo, teléfono, WhatsApp o en persona","Producto, cantidad, fecha y dirección de entrega","P1: cada cliente usa un canal distinto y sin formato."],
["Recepción y anotación del pedido","Administración","Administrativo de pedidos","Notas del pedido","Correo, libreta, teléfono","Datos del cliente y del producto","P1: anotación manual; pedidos perdidos, duplicados o incompletos."],
["Registro del pedido","Administración","Administrativo de pedidos","Hoja de pedidos","Excel o papel","Pedido, cliente y condiciones","P2: el pedido se vuelve a escribir; doble trabajo y errores de transcripción."],
["Consulta de stock y lotes","Logística y almacén","Responsable de almacén","Hoja de stock y lotes","Excel","Stock por producto y lote","P3: hojas desactualizadas."],
["Decisión: ¿hay stock?","Logística y almacén; Administración si no hay","Responsable de almacén, administrativo de pedidos","Hoja de stock","Excel, teléfono","Disponibilidad y nueva fecha de entrega","P3: decisión con datos poco fiables; aviso tardío al cliente."],
["Verificación de lote y calidad","Laboratorio de calidad","Técnico de laboratorio","Resultados analíticos, certificado de análisis","Excel, correo","Lote y resultados analíticos","P4: conexión lenta con el pedido; cuello de botella y trazabilidad lenta."],
["Preparación y expedición","Logística y almacén","Mozo de almacén, transportista","Albarán, etiquetado CLP, ficha de seguridad, documento de transporte ADR","Papel, Excel","Mercancía, lote y destino","P5: albarán y aviso de expedición comunicados a mano."],
["Facturación","Contabilidad (Administración y finanzas)","Administrativo de facturación","Factura, albarán firmado","Contabilidad básica","Datos del pedido y del albarán","P6: datos reintroducidos a mano."],
["Seguimiento del cobro","Contabilidad (Administración y finanzas)","Responsable financiero","Listado de facturas pendientes","Excel, correo","Vencimientos y estado de pago","P7: seguimiento manual, sin avisos de vencimiento."],
["Cobro y conciliación","Contabilidad (Administración y finanzas)","Responsable financiero","Extracto bancario, recibos","Banca online, contabilidad básica","Pagos recibidos","P7: conciliación manual; impagos detectados tarde."]];
const fl=$('#flow');
P.forEach((p,i)=>{const b=document.createElement('button');b.className='st';b.innerHTML=`<b>Paso ${i+1}</b>${p[0]}`;
b.onclick=()=>{[...fl.children].forEach(c=>c.classList.remove('on'));b.classList.add('on');
$('#sd').innerHTML=`<h3>Paso ${i+1}. ${p[0]}</h3><dl class="mt-16"><dt>Departamento</dt><dd>${p[1]}</dd><dt>Roles</dt><dd>${p[2]}</dd><dt>Documentos</dt><dd>${p[3]}</dd><dt>Herramientas</dt><dd>${p[4]}</dd><dt>Información</dt><dd>${p[5]}</dd><dt>Problema</dt><dd>${p[6]}</dd></dl>`};
fl.append(b)});fl.children[0].click();
/* DIAGRAMAS DE CARRILES (AS-IS / TO-BE) */
function lanes(el,L,N,E,kind){
const LW=112,CW=118,LH=96,BW=108,BH=62,cols=Math.max(...N.map(n=>n.c))+1,W=LW+cols*CW+8,H=L.length*LH,id=el.id;
const by={};N.forEach(n=>by[n.id]=n);
const X=n=>LW+n.c*CW+CW/2,Y=n=>L.indexOf(n.l)*LH+LH/2,hw=n=>n.t==='d'?44:BW/2,hh=n=>n.t==='d'?34:BH/2;
let s=`<svg class="lane-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${el.dataset.label}"><defs><marker id="ar-${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="ar" d="M0 0L10 5L0 10z"/></marker></defs>`;
L.forEach((l,i)=>{s+=`<rect class="${l==='ERP'?'lerp':i%2?'lz':'la'}" x="0" y="${i*LH}" width="${W}" height="${LH}"/><rect class="lb" x="0" y="${i*LH}" width="${LW-8}" height="${LH}"/><text class="lbt" x="${(LW-8)/2}" y="${i*LH+LH/2+4}">${l}</text>`;if(i)s+=`<line class="sep" x1="0" x2="${W}" y1="${i*LH}" y2="${i*LH}"/>`});
E.forEach(([f,t,lab])=>{const a=by[f],b=by[t];let d,lx,ly;
if(a.c===b.c){const up=Y(b)<Y(a),y1=Y(a)+(up?-hh(a):hh(a)),y2=Y(b)+(up?hh(b):-hh(b));d=`M${X(a)} ${y1}V${y2}`;lx=X(a)+6;ly=y1+(up?-8:16)}
else{const sx=X(a)+hw(a),ex=X(b)-hw(b),mx=(sx+ex)/2;d=Y(a)===Y(b)?`M${sx} ${Y(a)}H${ex}`:`M${sx} ${Y(a)}H${mx}V${Y(b)}H${ex}`;lx=sx+4;ly=Y(a)-7}
s+=`<path class="eg" d="${d}" marker-end="url(#ar-${id})"/>`;if(lab)s+=`<text class="el" x="${lx}" y="${ly}">${lab}</text>`});
N.forEach(n=>{const x=X(n),y=Y(n),ln=n.x.split('|');
s+=n.t==='d'?`<path class="nd dz" d="M${x} ${y-34}L${x+44} ${y}L${x} ${y+34}L${x-44} ${y}z"/>`:`<rect class="nd${n.t==='e'?' ev':n.t==='a'?' sys':n.t==='s'?' ds':''}" x="${x-BW/2}" y="${y-BH/2}" width="${BW}" height="${BH}" rx="${n.t==='e'?22:8}"/>`;
s+=`<text class="nt" x="${x}" y="${y-(ln.length-1)*7+4}">${ln.map((t,i)=>`<tspan x="${x}" dy="${i?14:0}">${t}</tspan>`).join('')}</text>`;
let mx=x+hw(n)-(n.t==='d'?10:2);(n.m||[]).slice().reverse().forEach(m=>{const w=kind==='p'?18:m.length*7+10;mx-=w/2;
s+=kind==='p'?`<circle class="mkp" cx="${mx}" cy="${y-hh(n)}" r="9"/>`:`<rect class="mkm" x="${mx-w/2}" y="${y-hh(n)-9}" width="${w}" height="18" rx="9"/>`;
s+=`<text class="mkt" x="${mx}" y="${y-hh(n)+3.5}">${m}</text>`;mx-=w/2+3})});
el.innerHTML=s+'</svg>'}
const fbAsis=()=>lanes($('#asis'),['Cliente','Administración','Almacén','Laboratorio','Contabilidad'],[
{id:'a',l:'Cliente',c:0,t:'e',x:'Solicita producto|(correo, tel.,|WhatsApp)',m:['1']},
{id:'b',l:'Administración',c:1,x:'Recibe y anota|el pedido',m:['1']},
{id:'c',l:'Administración',c:2,x:'Registra en|Excel o papel',m:['2']},
{id:'d',l:'Almacén',c:3,x:'Consulta stock|y lotes (Excel)',m:['3']},
{id:'e',l:'Almacén',c:4,t:'d',x:'¿Hay stock?',m:['3']},
{id:'f',l:'Administración',c:4,x:'Avisa al cliente|y replanifica'},
{id:'g',l:'Laboratorio',c:5,x:'Verifica lote|y calidad',m:['4']},
{id:'h',l:'Almacén',c:6,x:'Prepara y|expide con|albarán',m:['5']},
{id:'i',l:'Contabilidad',c:7,x:'Emite la|factura',m:['6']},
{id:'j',l:'Contabilidad',c:8,x:'Sigue el cobro|(manual)',m:['7']},
{id:'k',l:'Contabilidad',c:9,t:'e',x:'Cobra y concilia|el pago',m:['7']}],
[['a','b'],['b','c'],['c','d'],['d','e'],['e','f','No'],['e','g','Sí'],['g','h'],['h','i'],['i','j'],['j','k']],'p');
const fbTobe=()=>lanes($('#tobe-d'),['Cliente','Administración','ERP','Almacén','Laboratorio','Contabilidad','Dirección'],[
{id:'a',l:'Cliente',c:0,t:'e',x:'Envía pedido|por canal único',m:['M1']},
{id:'b',l:'ERP',c:1,t:'a',x:'Registra y valida|el pedido|(una sola vez)',m:['M2']},
{id:'c',l:'ERP',c:2,t:'a',x:'Consulta stock|y lotes en|tiempo real',m:['M3']},
{id:'d',l:'ERP',c:3,t:'d',x:'¿Lote|liberado?'},
{id:'e',l:'Administración',c:3,x:'Aviso automático|y replanifica',m:['M5']},
{id:'f',l:'Laboratorio',c:4,x:'Confirma lote|preasignado y|certificado',m:['M4','M8']},
{id:'g',l:'Almacén',c:5,x:'Prepara y|expide; albarán|digital',m:['M5']},
{id:'h',l:'ERP',c:6,t:'a',x:'Factura|automática|desde albarán',m:['M6']},
{id:'i',l:'ERP',c:7,t:'a',x:'Vencimientos y|recordatorios|automáticos',m:['M7']},
{id:'j',l:'Contabilidad',c:8,t:'e',x:'Conciliación|bancaria|automática',m:['M7']},
{id:'k',l:'Dirección',c:4,t:'s',x:'Cuadro de mando|en tiempo real',m:['M9']},
{id:'z',l:'Dirección',c:6,t:'s',x:'Circuito con|responsables|y plazos',m:['M10']}],
[['a','b'],['b','c'],['c','d'],['d','e','No'],['d','f','Sí'],['f','g'],['g','h'],['h','i'],['i','j']],'m');
/* BPMN (Camunda / bpmn-js): se cargan los .bpmn; si no es posible (file:// o sin conexión) se usa el diagrama SVG anterior */
const OV={asis:{T_Solicita:['1'],T_Anota:['1'],T_Registra:['2'],T_Stock:['3'],GW_Stock:['3'],T_Verifica:['4'],T_Expide:['5'],T_Factura:['6'],T_Seguimiento:['7'],T_Concilia:['7']},
'tobe-d':{T_Pedido:['M1'],T_Registra:['M2'],T_Stock:['M3'],T_Aviso:['M5'],T_Lote:['M4','M8'],T_Expide:['M5'],T_Factura:['M6'],T_Vencimientos:['M7'],T_Concilia:['M7']}};
async function bpmn(el,fb){
try{if(!window.BpmnJS)throw 0;const xml=await (await fetch(el.dataset.src)).text();
el.classList.add('bpmn');const v=new BpmnJS({container:el});await v.importXML(xml);v.get('canvas').zoom('fit-viewport');
const ov=v.get('overlays');Object.entries(OV[el.id]).forEach(([id,ms])=>ov.add(id,{position:{top:-10,right:ms.length*(ms[0][0]==='M'?30:14)},html:`<span>${ms.map(m=>`<i class="dot ${m[0]==='M'?'m':'p'}">${m}</i>`).join(' ')}</span>`}));
}catch(e){el.classList.remove('bpmn');el.innerHTML='';fb()}}
bpmn($('#asis'),fbAsis);bpmn($('#tobe-d'),fbTobe);
/* REQUISITOS: HISTORIAS DE USUARIO (a partir de las tareas del modelo TO-BE)
   t: tipo de tarea BPMN (user | service | send | sup), d: motivo si es diferencial */
const HU=[
{id:"HU01",t:"user",k:"T_Pedido",p:"cliente (industria o administración pública)",q:"enviar mis pedidos por un único canal que me pida todos los datos necesarios",b:"no repetir información y tener la seguridad de que el pedido ha llegado",c:"El pedido no se puede enviar si falta producto, cantidad, dirección o fecha; el cliente recibe acuse con número de pedido.",pr:"Must",m:"M1",pb:"P1"},
{id:"HU02",t:"service",k:"T_Registra",p:"administrativo de pedidos",q:"que el sistema me avise cuando un pedido coincide con otro reciente del mismo cliente",b:"no preparar ni facturar dos veces el mismo pedido",c:"Se marca como posible duplicado un pedido con mismo cliente y producto en las últimas 48 h.",pr:"Should",m:"M1",pb:"P1"},
{id:"HU03",t:"service",k:"T_Registra",p:"administrativo de pedidos",q:"que el pedido quede registrado una sola vez, con número y estado visibles para todos los departamentos",b:"dejar de copiarlo en Excel o papel y evitar errores de transcripción",c:"Almacén, laboratorio y contabilidad consultan el mismo pedido y su estado sin volver a teclearlo.",pr:"Must",m:"M2",pb:"P2"},
{id:"HU04",t:"service",k:"T_Registra",p:"cliente de la administración pública",q:"que mi pedido recoja el expediente de contratación y los códigos DIR3 de mi órgano",b:"que la factura posterior sea aceptada a la primera en FACe",c:"Un pedido de cliente público no se confirma sin oficina contable, órgano gestor y unidad tramitadora.",pr:"Must",m:"M2, M6",pb:"P2, P6",d:"Datos de contratación pública (DIR3, expediente) asociados al pedido; requiere localización española."},
{id:"HU05",t:"service",k:"T_Stock",p:"responsable de almacén",q:"ver el stock de cada producto desglosado por lote y por estado de calidad (cuarentena, liberado, bloqueado) en tiempo real",b:"decidir si puedo servir un pedido con datos fiables",c:"Solo el stock de lotes liberados cuenta como disponible; cada entrada o salida actualiza la cifra al momento.",pr:"Must",m:"M3",pb:"P3",d:"Disponibilidad condicionada al estado de calidad del lote, no solo a la cantidad."},
{id:"HU06",t:"service",k:"T_Stock",p:"comercial",q:"que al confirmar un pedido se reserve automáticamente un lote liberado con caducidad suficiente (el que caduca antes primero)",b:"prometer fechas de entrega que se cumplan y no expedir producto a punto de caducar",c:"La reserva elige el lote liberado con caducidad más próxima que supere la vida útil mínima exigida por el cliente.",pr:"Must",m:"M3, M4",pb:"P3, P4",d:"Reserva por lote con criterio FEFO y vida útil mínima por cliente."},
{id:"HU07",t:"send",k:"T_Aviso",p:"cliente",q:"recibir un aviso automático cuando no haya stock, con una nueva fecha de entrega",b:"planificar el tratamiento de mi agua sin quedarme sin producto",c:"El aviso sale el mismo día en que se detecta la falta e incluye la nueva fecha comprometida.",pr:"Should",m:"M5",pb:"P1, P3"},
{id:"HU08",t:"user",k:"T_Lote",p:"técnico de laboratorio de calidad",q:"registrar los resultados analíticos de cada lote frente a las especificaciones del producto y liberarlo o bloquearlo",b:"que solo se pueda expedir producto conforme",c:"Un lote fuera de especificación queda bloqueado y el ERP impide reservarlo o expedirlo.",pr:"Must",m:"M4",pb:"P4",d:"Control de calidad por lote con especificaciones y resultados analíticos (propio de la industria química)."},
{id:"HU09",t:"user",k:"T_Lote",p:"técnico de laboratorio de calidad",q:"que el certificado de análisis se genere a partir de los resultados y quede vinculado al lote y a los pedidos que lo usan",b:"no tener que buscarlo y enviarlo a mano a cada cliente",c:"El certificado se adjunta automáticamente al albarán de cualquier pedido servido con ese lote.",pr:"Must",m:"M4, M8",pb:"P4",d:"Generación de certificados de análisis por lote."},
{id:"HU10",t:"user",k:"T_Lote",p:"responsable de calidad",q:"consultar en una sola búsqueda qué clientes recibieron un lote y qué lotes recibió un cliente",b:"responder a una auditoría o retirar un lote defectuoso en minutos",c:"La consulta devuelve pedidos, albaranes, clientes y certificados del lote y se puede exportar.",pr:"Must",m:"M8",pb:"P4",d:"Trazabilidad bidireccional cliente–pedido–lote con informe para auditorías."},
{id:"HU11",t:"user",k:"T_Expide",p:"operario de almacén",q:"leer el código de barras del lote al preparar el pedido y generar el albarán digital al expedir",b:"no equivocarme de lote y que contabilidad sepa al momento que el pedido ha salido",c:"Si el lote leído no coincide con el reservado, el ERP avisa; al confirmar la expedición se notifica a contabilidad.",pr:"Must",m:"M5",pb:"P5"},
{id:"HU12",t:"user",k:"T_Expide",p:"responsable de expedición",q:"que la documentación de envío incluya automáticamente la ficha de datos de seguridad, el etiquetado CLP y los datos ADR de cada producto",b:"transportar productos químicos cumpliendo la normativa sin preparar los documentos a mano",c:"No se puede cerrar la expedición de un producto peligroso sin su ficha de seguridad vigente y su número ONU.",pr:"Must",m:"M5, M8",pb:"P5",d:"Gestión de mercancías peligrosas (REACH, CLP, ADR) en la expedición."},
{id:"HU13",t:"service",k:"T_Factura",p:"administrativo de facturación",q:"que la factura se genere automáticamente a partir del albarán y del pedido",b:"emitirla el mismo día de la expedición sin volver a introducir datos",c:"Cada albarán confirmado genera su factura con precios y condiciones del pedido.",pr:"Must",m:"M6",pb:"P6"},
{id:"HU14",t:"service",k:"T_Factura",p:"administrativo de facturación",q:"enviar la factura electrónica a FACe para los clientes públicos y seguir su estado de tramitación",b:"cobrar antes y sin rechazos de la administración",c:"La factura de un cliente público se envía en formato Facturae y su estado (registrada, conformada, pagada) se ve en el ERP.",pr:"Must",m:"M6",pb:"P6",d:"Integración con FACe y formato Facturae para clientes de la administración."},
{id:"HU15",t:"service",k:"T_Vencimientos",p:"responsable financiero",q:"un cuadro de vencimientos con recordatorios automáticos antes y después de cada vencimiento",b:"detectar los impagos a tiempo",c:"Se envía recordatorio 7 días antes y el día del vencimiento; las facturas vencidas aparecen destacadas.",pr:"Must",m:"M7",pb:"P7"},
{id:"HU16",t:"service",k:"T_Concilia",p:"responsable financiero",q:"importar los extractos bancarios y que los cobros se concilien automáticamente con sus facturas",b:"tener la tesorería al día sin puntear movimientos a mano",c:"Los extractos en Norma 43 se importan a diario y los cobros con importe y referencia coincidentes se concilian solos.",pr:"Should",m:"M7",pb:"P7"},
{id:"HU17",t:"sup",k:"Dirección",p:"director general",q:"un cuadro de mando con pedidos, stock por lote, facturación y cobros en tiempo real",b:"tomar decisiones con datos y crecer sin aumentar el personal administrativo",c:"El cuadro muestra los indicadores del apartado 3 actualizados sin intervención manual.",pr:"Should",m:"M9",pb:"P1-P7"},
{id:"HU18",t:"sup",k:"Dirección",p:"director general",q:"que cada paso del pedido tenga responsable y plazo y que se me avise de los retrasos",b:"detectar los cuellos de botella entre departamentos",c:"Un paso que supera su plazo interno genera una alerta al responsable y a dirección.",pr:"Could",m:"M10",pb:"P5"}];
const TT={user:"Tarea de usuario",service:"Tarea de servicio",send:"Tarea de envío",sup:"Supervisión"};
const bd=p=>`<span class="badge b-${p.toLowerCase()}">${p}</span>`;
const ht=$('#ht'),hf={dif:h=>h.d,user:h=>h.t==='user',auto:h=>h.t==='service'||h.t==='send',sup:h=>h.t==='sup'};
const drawH=f=>{ht.innerHTML='<tr><th class="id">ID</th><th>Historia de usuario</th><th>Tarea TO-BE</th><th>Prioridad</th><th>Mejora</th><th>Problema</th></tr>'+
HU.filter(f?hf[f]:()=>1).map(h=>`<tr><td class="id">${h.id}${h.d?'<br><span class="badge b-dif">Diferencial</span>':''}</td><td><b>Como</b> ${h.p}, <b>quiero</b> ${h.q}, <b>para</b> ${h.b}.<p class="mut hu-ac"><b>Criterio de aceptación:</b> ${h.c}</p></td><td>${TT[h.t]}<br><span class="mut">${h.k}</span></td><td>${bd(h.pr)}</td><td>${h.m}</td><td>${h.pb}</td></tr>`).join('')};
document.querySelectorAll('#hf button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#hf button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawH(b.dataset.f)});drawH('');
$('#hd').innerHTML='<tr><th class="id">ID</th><th>Perfil</th><th>Qué la hace diferencial</th></tr>'+HU.filter(h=>h.d).map(h=>`<tr><td class="id">${h.id}</td><td>${h.p[0].toUpperCase()+h.p.slice(1)}</td><td>${h.d}</td></tr>`).join('');
const R=[
["RNF01","Integración: una única base de datos compartida por ventas, inventario, calidad y contabilidad.","Must","M2, M9"],
["RNF02","Rendimiento: la consulta de disponibilidad de stock y lotes responde en menos de 2 segundos.","Should","M3"],
["RNF03","Seguridad: roles y permisos por departamento y registro de auditoría de los cambios.","Must","M8"],
["RNF04","Conservación: los registros de lote, certificados y fichas de seguridad se guardan durante el plazo legal exigido.","Must","M8"],
["RNF05","Escalabilidad: absorber más volumen de pedidos sin aumentar el personal administrativo.","Should","M9"],
["RNF06","Usabilidad: acceso web y desde dispositivos móviles en el almacén, con lector de códigos de barras.","Should","M3, M5"],
["RNF07","Disponibilidad: servicio en horario laboral y copias de seguridad diarias.","Must","M9"],
["RNF08","Migración: carga inicial de clientes, productos, stock y lotes desde los Excel actuales.","Must","M2, M3"]];
$('#rt').innerHTML='<tr><th class="id">ID</th><th>Requisito no funcional</th><th>Prioridad</th><th>Mejora</th></tr>'+R.map(r=>`<tr><td class="id">${r[0]}</td><td>${r[1]}</td><td>${bd(r[2])}</td><td>${r[3]}</td></tr>`).join('');
const MD=["Canal único de pedidos","Registro único del pedido","Inventario de lotes en tiempo real","Validación de calidad asociada al lote","Notificaciones y albarán digital","Facturación automática","Vencimientos, recordatorios y conciliación","Trazabilidad cliente–pedido–lote","Visibilidad en tiempo real","Circuito con responsables y plazos"];
const has=(x,m)=>x.split(', ').includes(m);
$('#rm').innerHTML='<tr><th class="id">Mejora</th><th>Descripción</th><th>Historias de usuario</th><th>No funcionales</th></tr>'+MD.map((d,i)=>{const m='M'+(i+1);return`<tr><td class="id">${m}</td><td>${d}</td><td>${HU.filter(h=>has(h.m,m)).map(h=>h.id).join(', ')}</td><td>${R.filter(r=>has(r[3],m)).map(r=>r[0]).join(', ')||'—'}</td></tr>`}).join('');

/* SELECCIÓN DEL ERP: matriz ponderada sobre historias de usuario y no funcionales (puntuación [Ms BC, Odoo]) */
const W={Must:3,Should:2,Could:1},SC={HU01:[1,3],HU02:[1,2],HU03:[3,3],HU04:[2,2],HU05:[3,3],HU06:[2,2],HU07:[2,2],HU08:[2,2],HU09:[1,1],HU10:[3,3],HU11:[2,3],HU12:[1,1],HU13:[3,2],HU14:[2,2],HU15:[3,3],HU16:[2,2],HU17:[2,3],HU18:[2,2],RNF01:[3,3],RNF02:[3,3],RNF03:[3,2],RNF04:[3,3],RNF05:[3,3],RNF06:[2,3],RNF07:[3,3],RNF08:[3,3]};
const RQ=[...HU.map(h=>[h.id,h.q[0].toUpperCase()+h.q.slice(1)+'.',h.pr]),...R.map(r=>[r[0],r[1],r[2]])];
let tb=0,to=0,tw=0;const pc=x=>(x/tw/3*100).toFixed(1).replace('.',',');
$('#mx').innerHTML='<tr><th class="id">ID</th><th>Requisito</th><th>Prioridad</th><th>Peso</th><th>Ms BC</th><th>BC pond.</th><th>Odoo</th><th>Odoo pond.</th></tr>'+RQ.map(r=>{const w=W[r[2]],[b,o]=SC[r[0]];tb+=w*b;to+=w*o;tw+=w;
const c=(x,y)=>x>y?' class="win"':'';return`<tr><td class="id">${r[0]}</td><td>${r[1]}</td><td>${bd(r[2])}</td><td>${w}</td><td${c(b,o)}>${b}</td><td${c(b,o)}>${w*b}</td><td${c(o,b)}>${o}</td><td${c(o,b)}>${w*o}</td></tr>`}).join('')+
`<tr class="tot"><td colspan="3">Total (máximo ${tw*3})</td><td>${tw}</td><td></td><td>${tb} · ${pc(tb)} %</td><td></td><td>${to} · ${pc(to)} %</td></tr>`;
/* GAP ANÁLISIS sobre Odoo: [id, datos necesarios, soporte, dónde, tipo, propuesta] */
const G=[
["HU01","Cliente, contacto, producto, cantidad, UdM, fecha deseada, dirección de entrega, ref. del cliente","Sí","Sitio web › Comercio electrónico B2B; Portal; Ventas › Presupuestos","conf","Portal para los clientes habituales, tienda solo para usuarios registrados con lista de precios por cliente y campos obligatorios; acuse con nº de pedido. WhatsApp y teléfono: alternativa A1."],
["HU02","Cliente, producto, cantidad, fecha, ref. del cliente; ventana de 48 h","Parcial","Ajustes › Técnico › Automatizaciones","ejec","Al confirmar, si hay un pedido del mismo cliente y producto en 48 h: aviso en el chatter y actividad de revisión para Administración."],
["HU03","Nº de pedido, estado, líneas, condiciones de pago, comercial","Sí","Ventas › Pedidos","conf","Secuencia SO/AAAA/nnnn y bloqueo de los pedidos confirmados; todos los departamentos consultan el mismo pedido."],
["HU04","Códigos DIR3 (oficina contable, órgano gestor, unidad tramitadora), expediente de contratación","Parcial","Contactos (módulo OCA de Facturae); Ventas › Pedidos (Studio)","ejec","Códigos DIR3 en el contacto con el módulo OCA; campo «Expediente» en el pedido con Studio y regla que impide confirmar un pedido público sin ellos."],
["HU05","Producto con seguimiento por lote, nº de lote, ubicación, estado de calidad, cantidad, caducidad","Sí","Inventario › Ajustes › Lotes, Fechas de caducidad, Ubicaciones","conf","Seguimiento por lote; ubicaciones WH/Cuarentena y WH/Stock: solo cuenta como disponible el stock de lotes liberados."],
["HU06","Stock por lote y estado, caducidad, vida útil mínima del cliente, cantidad reservada","Parcial","Inventario › Categorías (FEFO); Ajustes › Reserva; Studio","ejec","Reserva al confirmar y retirada FEFO (estándar); campo «Vida útil mínima» en el cliente y regla que descarta los lotes que caducan antes."],
["HU07","Correo del contacto, fecha comprometida, nueva fecha","Parcial","Ventas › Plantillas de correo; Automatizaciones","ejec","Automatización: si la entrega queda en espera por falta de stock, se envía la plantilla «Retraso de su pedido» con la nueva fecha el mismo día."],
["HU08","Especificaciones del producto (parámetro, mín., máx.), resultados analíticos, fecha y técnico, estado del lote","Parcial","Calidad › Puntos de control (tipo medida); Inventario › Lotes","dev","Controles de tipo medida con tolerancias (estándar) + campo Estado en el lote (Studio) + traslado automático. Desarrollo menor: impedir reservar o expedir un lote no liberado."],
["HU09","Resultados del lote, plantilla del certificado, pedidos y albaranes servidos con el lote","No","Calidad; Informes (QWeb); Inventario › Entregas","dev","Informe QWeb «Certificado de análisis» a partir de los resultados, guardado en el lote y adjuntado automáticamente al albarán y al correo de expedición."],
["HU10","Lote ↔ albarán ↔ pedido ↔ cliente ↔ factura ↔ certificado","Sí","Inventario › Informes › Trazabilidad","conf","Informe de trazabilidad estándar en los dos sentidos, exportable para las auditorías."],
["HU11","Código de barras del lote, lote reservado, albarán (nº, lotes, cantidades), usuarios a avisar","Sí","App Código de barras; Inventario › Entregas; Automatizaciones","ejec","Lectura del lote con aviso si no coincide con el reservado (estándar en Barcode); al validar, actividad «Facturar» para Contabilidad."],
["HU12","FDS vigente por producto, pictogramas CLP, palabra de advertencia, frases H, nº ONU, clase ADR, grupo de embalaje","Parcial","Documentos; Inventario › Productos; Informes","dev","FDS en Documentos vinculada al producto; campos CLP y ADR con Studio; etiqueta CLP y datos ADR en el albarán con plantilla QWeb a medida; bloqueo si falta la FDS o el nº ONU."],
["HU13","Cantidades entregadas, precios, impuestos, condiciones de pago","Parcial","Ventas › Política de facturación; Acciones programadas","ejec","Facturación por cantidades entregadas y acción que crea y valida la factura al validar el albarán."],
["HU14","NIF, códigos DIR3, certificado digital, Facturae 3.2.x, estado en FACe","Parcial","Contabilidad › Localización española; módulo OCA de FACe","ejec","Facturae firmada estándar; envío y seguimiento del estado (registrada, conformada, pagada) con el módulo OCA. Si no se aprueba: alternativa A2."],
["HU15","Vencimiento, condiciones de pago, niveles, saldo vencido","Sí","Contabilidad › Niveles de seguimiento","conf","Niveles −7, 0, +3, +15 y +30 días; facturas vencidas destacadas."],
["HU16","Extracto Norma 43, IBAN, reglas de conciliación","Parcial","Contabilidad › Banco; Modelos de conciliación","ejec","Sincronización bancaria o módulo OCA de la Norma 43, con modelos por importe y referencia."],
["HU17","Pedidos abiertos, stock por lote, facturación, saldo vencido, plazo de cobro","Sí","Tableros","conf","Tablero «Dirección» con los indicadores del apartado 3."],
["HU18","Responsable y plazo por paso, fecha límite, escalado","Parcial","Actividades; Automatizaciones","ejec","Tipos de actividad con plazo y aviso al responsable y a dirección cuando vencen."],
["RNF01","—","Sí","Plataforma","conf","Una sola base de datos para Ventas, Inventario, Calidad y Contabilidad."],
["RNF02","Tiempo de respuesta","Sí","Odoo.sh","conf","Dimensionar los workers y validar en las pruebas (alternativa A3)."],
["RNF03","Usuario, fecha, campo, valor anterior y nuevo","Parcial","Usuarios y grupos; módulo OCA auditlog","ejec","Grupos por departamento y reglas de auditoría en lotes, pedidos, facturas y contactos."],
["RNF04","Registros de lote, certificados y FDS con su plazo legal","Sí","Inventario; Documentos","conf","Los lotes y movimientos validados no se borran; carpetas de Documentos por año con los certificados y las FDS."],
["RNF05","Volumen de pedidos","Sí","Plataforma","conf","Automatizar la facturación y el cobro para que el volumen no dependa del personal."],
["RNF06","Código de barras GS1-128 con lote y caducidad","Sí","Inventario › Código de barras; app Barcode","conf","Nomenclatura GS1, lectores o móviles y etiqueta de lote."],
["RNF07","Política de copias","Sí","Odoo.sh › Copias de seguridad","conf","Copias diarias y una exportación semanal propia."],
["RNF08","Clientes, productos, lotes, stock por ubicación, saldos pendientes","Sí","Importar registros (CSV/Excel)","conf","Plantillas por entidad, carga de prueba en staging y carga final con el inventario cerrado."]];
const GT={conf:"Configuración básica",ejec:"Cambio en la ejecución",dev:"Desarrollo a medida"};
const gdraw=f=>{$('#gt').innerHTML='<tr><th class="id">ID</th><th>Datos necesarios</th><th>¿Lo soporta?</th><th>Dónde (app › menú)</th><th>Adaptación</th><th>Propuesta</th></tr>'+
G.filter(g=>!f||g[4]===f).map(g=>`<tr><td class="id">${g[0]}</td><td>${g[1]}</td><td>${g[2]}</td><td>${g[3]}</td><td><span class="badge b-${g[4]}">${GT[g[4]]}</span></td><td>${g[5]}</td></tr>`).join('')};
document.querySelectorAll('#gf button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#gf button').forEach(x=>x.setAttribute('aria-pressed',x===b));gdraw(b.dataset.f)});gdraw('');

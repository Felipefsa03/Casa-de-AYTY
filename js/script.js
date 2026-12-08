var WHATSAPP="5575983203535";
(function(){
document.querySelectorAll('[data-wa]').forEach(function(a){a.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent('Olá! Gostaria de consultar datas na Casa Ayty.')});
var v=document.getElementById('hv'),sb=document.getElementById('snd');
var us=false,EV=['pointerdown','keydown','touchend','click'];
function ui(){var m=v.muted;sb.classList.toggle('off',m);sb.setAttribute('aria-pressed',String(!m));sb.setAttribute('aria-label',m?'Ativar som':'Desligar som')}
function arm(){var f=function(e){if(e.target.closest&&e.target.closest('#snd'))return;EV.forEach(function(n){document.removeEventListener(n,f,true)});if(us)return;v.muted=false;var q=v.play();if(q&&q.catch)q.catch(function(){v.muted=true;v.play().catch(function(){})});ui()};EV.forEach(function(n){document.addEventListener(n,f,true)})}
function start(){v.muted=false;var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;var r=v.play();if(r&&r.catch)r.catch(function(){});ui();arm()});ui()}
sb.onclick=function(){us=true;v.muted=!v.muted;var q=v.play();if(q&&q.catch)q.catch(function(){});ui()};
start();
/* ====== VALORES: preencha aqui ====== */
var BASE=null;     /* diária padrão, ex.: 2500 */
var WEEKEND=null;  /* sexta e sábado (opcional) */
var RULES=[{a:'2026-12-28',b:'2027-01-04',p:9347},{a:'2027-01-05',b:'2027-01-10',p:6333.8},{a:'2027-01-11',b:'2027-01-31',p:4325},{a:'2027-02-03',b:'2027-02-09',p:4471}];
var DISC={a:'2027-01-12',b:'2027-01-31',p:4221.84},CLEAN=700;
(function(){function A(p,ym,ds){ds.forEach(function(d){var k=ym+'-'+('0'+d).slice(-2);RULES.push({a:k,b:k,p:p})})}
A(2600,'2026-12',[8,9,10,11]);A(2900,'2026-12',[12,13,14,15,16,20,21]);A(3000,'2026-12',[17,18,19]);A(5000,'2026-12',[22,23,24,25,26,27]);
A(3200,'2027-02',[11,12,19,26]);A(3000,'2027-02',[13,20,27]);A(2900,'2027-02',[1,2,14,15,16,17,21,22,23,24]);A(4471,'2027-02',[10]);A(3000,'2027-02',[18,25]);A(2700,'2027-02',[28]);
A(2500,'2027-03',[1,2,3,7,8,9,10,14,15,16,17,21,22,23]);A(2700,'2027-03',[4,6,11,13,18,20]);A(2900,'2027-03',[5,12,19,24,28,29,30]);A(3200,'2027-03',[25,26,27]);A(2600,'2027-03',[31]);})();      /* períodos: {a:'2026-12-26',b:'2027-01-03',p:9000} */
var BLOCKED=[];    /* datas ocupadas: {a:'2027-01-10',b:'2027-01-15'} */
var MINN=5, CAUC=2500;
var CA='2027-02-03', CB='2027-02-10', CARN_N=7, CARN_IN=['2027-02-03'], NOCO=['2027-02-03','2027-02-04','2027-02-05'];
var cm=document.getElementById('cm'),ct=document.getElementById('ct'),cw=document.getElementById('cw'),T=new Date();T.setHours(0,0,0,0);
var LIM=new Date(T.getFullYear(),T.getMonth()+4,0),MAXM=new Date(T.getFullYear(),T.getMonth()+11,1);
var mo=new Date(T.getFullYear(),T.getMonth(),1),A=null,B=null;
function pd(s){var p=s.split('-');return new Date(+p[0],p[1]-1,+p[2])}
var dCA=pd(CA),dCB=pd(CB);
function K(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function inR(k,L){return L.some(function(r){return k>=r.a&&k<=r.b})}
function addD(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x}
function nts(a,b){return Math.round((b-a)/864e5)}
function PR(d){var k=K(d),r=RULES.filter(function(r){return k>=r.a&&k<=r.b})[0];if(r&&r.p)return r.p;var w=d.getDay();if(WEEKEND&&(w==5||w==6))return WEEKEND;return BASE}
function M(n){return 'R$ '+n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})}
function fd(d){return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'short'})}
function bookable(d){return d>T&&d<=LIM&&!inR(K(d),BLOCKED)}
function inOk(d){if(!bookable(d)||addD(d,MINN)>LIM)return false;if(d>=dCA&&d<dCB&&CARN_IN.indexOf(K(d))<0)return false;return true}
function why(a,b){var n=nts(a,b);if(NOCO.indexOf(K(b))>-1)return 'Não há check-out de 3 a 5 de fevereiro.';if(b>LIM)return 'Fora do período aberto.';for(var x=new Date(a);x<b;x.setDate(x.getDate()+1))if(inR(K(x),BLOCKED))return 'Há datas ocupadas no período.';if(a<dCB&&b>dCA){if(!(n==CARN_N&&CARN_IN.indexOf(K(a))>-1))return 'No carnaval (3 a 10 de fevereiro) só há pacote de 7 diárias, com entrada no dia 3.';return null}if(n<MINN)return 'Mínimo de '+MINN+' diárias.';return null}
function draw(){var h='';for(var m=0;m<(matchMedia('(max-width:760px)').matches?1:2);m++){var f=new Date(mo.getFullYear(),mo.getMonth()+m,1),n=new Date(f.getFullYear(),f.getMonth()+1,0).getDate();h+='<div><h3>'+f.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})+'</h3><div class="cg">'+'DSTQQSS'.split('').map(function(c){return '<b>'+c+'</b>'}).join('')+'<i></i>'.repeat(f.getDay());for(var i=1;i<=n;i++){var d=new Date(f.getFullYear(),f.getMonth(),i),k=K(d),bk=bookable(d),p=PR(d),c='',ok;if(A&&!B&&d>A)ok=!why(A,d);else ok=inOk(d);if(A&&k==K(A))c='sel';else if(B&&k==K(B))c='sel';else if(A&&B&&d>A&&d<B)c='rg';if(!bk)c+=(d>LIM&&d>=T&&!inR(k,BLOCKED)?' fut':' x');h+='<button type="button" class="'+c+'" data-d="'+k+'"'+(ok||(A&&!B&&k==K(A))?'':' disabled')+'>'+i+''+'</button>'}h+='</div></div>'}cm.innerHTML=h;sum()}
var IC1="<svg class='ic' viewBox='0 0 24 24' width='19' height='19' fill='none' stroke='currentColor' stroke-width='1.6' stroke-linecap='round'><rect x='3.5' y='5' width='17' height='15' rx='4.5'/><path d='M8 3v4M16 3v4M3.5 10h17'/></svg>",IC2="<svg class='ic' viewBox='0 0 24 24' width='19' height='19' fill='none' stroke='currentColor' stroke-width='1.6' stroke-linecap='round'><circle cx='9' cy='8' r='3.2'/><path d='M3 19c.6-3.4 3-5 6-5s5.4 1.6 6 5'/><circle cx='17' cy='9' r='2.4'/><path d='M16.5 14.2c2.6.2 4.1 1.7 4.5 4.3'/></svg>";
function sum(){var msg='Selecione a data de entrada. Reservas abertas até '+LIM.toLocaleDateString('pt-BR')+'.',t='Olá! Gostaria de consultar datas na Casa Ayty.',btn='Consultar estas datas';if(A&&!B)msg='Entrada em '+fd(A)+'. Agora escolha a saída (mínimo de '+MINN+' diárias).';if(A&&B){var EX=Math.max(0,GV('ad')+GV('ch')-12)*100,n=nts(A,B),ok=true,tot=0,g={},ord=[],dbl=A<dCB&&B>dCA,dk=A<=pd(DISC.a)&&B>pd(DISC.b);for(var d=new Date(A);d<B;d.setDate(d.getDate()+1)){var k=K(d);if(k.slice(5)=='12-31')dbl=true;var p=PR(d);if(dk&&k>=DISC.a&&k<=DISC.b)p=DISC.p;if(p)p+=EX;if(p){tot+=p;if(!g[p]){g[p]=0;ord.push(p)}g[p]++}else ok=false}var cau=dbl?CAUC*2:CAUC,gs=G();msg='<div class="qt">'+(ok?'<small>por</small><b>'+M(tot/n)+'</b><small>por noite</small>':'<b>Valor sob consulta</b>')+'</div><div class="qr">'+IC1+fd(A)+' a '+fd(B)+' · '+n+' noites</div><div class="qr">'+IC2+gs.replace('Hóspedes: ','')+'</div>';t='Olá! Gostaria de reservar a Casa Ayty de '+A.toLocaleDateString('pt-BR')+' a '+B.toLocaleDateString('pt-BR')+' ('+n+' noites). '+gs;if(ok){msg+='<div class="ql"><span>'+M(tot/n)+' x '+n+(n>1?' noites':' noite')+'</span></div>'+'<div class="ql"><span>Preço inclui taxa de limpeza</span><span>'+M(CLEAN)+'</span></div><div class="ql tt"><span>Total</span><span>'+M(tot)+'</span></div>';t+=' Valor total: '+M(tot)+' (inclui taxa de limpeza de '+M(CLEAN)+').';btn='Reservar agora'}msg+='<small class="qc">Caução: '+M(cau)+(dbl?' (em dobro)':'')+'</small>';t+=' Caução: '+M(cau)+'.'}else{t+=' '+G()}ct.className=(A&&B)?'tk':'tk em';ct.innerHTML=msg;cw.textContent=btn;cw.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(t)}
cm.onclick=function(e){var b=e.target.closest('button[data-d]');if(!b)return;var d=pd(b.dataset.d);if(A&&!B&&d<=A){if(K(d)==K(A))A=null;else if(inOk(d))A=d}else if(!A||B){if(inOk(d)){A=d;B=CARN_IN.indexOf(K(d))>-1?dCB:null}}else if(!why(A,d))B=d;draw();if(A&&B&&matchMedia('(max-width:900px)').matches)setTimeout(function(){ct.scrollIntoView({behavior:'smooth',block:'center'})},150)};
document.getElementById('cp').onclick=function(){var p=new Date(mo.getFullYear(),mo.getMonth()-1,1);if(p>=new Date(T.getFullYear(),T.getMonth(),1)){mo=p;draw()}};
document.getElementById('cn').onclick=function(){var n=new Date(mo.getFullYear(),mo.getMonth()+1,1);if(n<=MAXM){mo=n;draw()}};
function GV(i){return +document.getElementById(i).textContent}
function G(){var a=GV('ad'),c=GV('ch'),s=a+(a>1?' adultos':' adulto');if(c)s+=' e '+c+(c>1?' crianças':' criança');return 'Hóspedes: '+s+(document.getElementById('pt').checked?', com pet.':', sem pet.')}
function GB(){var a=GV('ad'),c=GV('ch'),full=a+c>=16;document.querySelectorAll('.gq button').forEach(function(b){var v=+b.dataset.v,i=b.dataset.s;b.disabled=v<0?(i=='ad'?a<=1:c<=0):full})}
document.querySelector('.gs').onclick=function(e){var b=e.target.closest('button[data-s]');if(!b||b.disabled)return;var o=document.getElementById(b.dataset.s);o.textContent=+o.textContent+(+b.dataset.v);GB();sum()};
document.getElementById('pt').onchange=sum;
GB();draw();try{matchMedia('(max-width:760px)').addEventListener('change',draw)}catch(e){}
var lb=document.querySelector('.lb'),li=lb.querySelector('img');
document.querySelectorAll('main img').forEach(function(i){if(i.closest('.hero'))return;i.onclick=function(){li.src=i.src;li.alt=i.alt;lb.classList.add('on')}});
lb.onclick=function(){lb.classList.remove('on')};
document.onkeydown=function(e){if(e.key==='Escape')lb.classList.remove('on')};
})();

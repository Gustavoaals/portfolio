'use strict';

/* ---------- Cliques globais, menus ---------- */
const closeMenus=()=>$$('.menu.open').forEach(m=>m.classList.remove('open'));
$$('.menu>button').forEach(b=>{
 b.addEventListener('click',()=>{const m=b.parentElement,was=m.classList.contains('open');closeMenus();if(!was)m.classList.add('open')});
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&$('.menu.open')){closeMenus();b.parentElement.classList.add('open')}});
});
document.addEventListener('click',e=>{
 if(!e.target.closest('.menu>button'))closeMenus();
 const t=e.target.closest('[data-open],[data-photo],[data-copy],[data-action]');
 if(!t)return;
 if(t.dataset.photo)showPhoto(t.dataset.photo);
 else if(t.dataset.copy){e.preventDefault();copy(t.dataset.copy,`"${t.dataset.copy}" copiado!`)}
 else if(t.dataset.open){
  if(t.classList.contains('ditem')){t.classList.remove('bounce');void t.offsetWidth;t.classList.add('bounce')}
  if(t.dataset.open==='foto')showPhoto('eu');else openWin(t.dataset.open);
 } else {
  const a=t.dataset.action,id=activeId();
  if(a==='desktop'){Object.values(wins).forEach(w=>w.el.hidden=true);focusTop()}
  else if(a==='close-active'&&id)closeWin(id);
  else if(a==='min-active'&&id)minimizeWin(id);
  else if(a==='reboot'){Object.keys(wins).forEach(closeWin);boot()}
  else if(a==='help')toast('Clique nos ícones ou no Dock. Arraste as janelas pela barra de título.');
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('.menu.open'))closeMenus();else{const id=activeId();if(id)closeWin(id)}}});
addEventListener('resize',()=>Object.values(wins).forEach(w=>{if(w.el.hidden){w.placed=false;w.zoomed=null}else if(w.zoomed&&!isMobile()){Object.assign(w.el.style,{left:'10px',top:'32px',width:(innerWidth-20)+'px',height:(innerHeight-108)+'px'})}else if(!isMobile()){w.el.style.left=Math.min(w.el.offsetLeft,Math.max(8,innerWidth-120))+'px'}}));

/* ---------- Relógio e inicialização ---------- */
function tick(){
 const d=new Date();
 $('#clock').textContent=d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
}
setInterval(tick,1000);tick();
let bootTimer;
function endBoot(){
 const b=$('#boot');if(b.classList.contains('done'))return;
 clearTimeout(bootTimer);b.classList.add('done');setTimeout(()=>{if(b.classList.contains('done'))b.hidden=true},400);
 openWin('welcome');
}
function boot(){const b=$('#boot');b.hidden=false;b.classList.remove('done');bootTimer=setTimeout(endBoot,1800)}
$('#boot').addEventListener('click',endBoot);
$('#boot').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();endBoot()}});
boot();

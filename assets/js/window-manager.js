'use strict';

/* ---------- Gerenciador de janelas ---------- */
const wins = {};
let z = 10, cascade = 0;
$$('section[data-win]').forEach(sec=>{
 const id=sec.dataset.win;
 const el=document.createElement('div');
 el.className='win'; el.hidden=true; el.setAttribute('role','dialog'); el.setAttribute('aria-label',sec.dataset.title);
 el.innerHTML=`<div class="titlebar"><div class="lights"><button class="l-close" aria-label="Fechar">×</button><button class="l-min" aria-label="Minimizar">−</button><button class="l-zoom" aria-label="Ampliar">+</button></div><strong></strong></div><div class="body"></div><div class="statusbar"></div><div class="grip"></div>`;
 $('strong',el).textContent=sec.dataset.title;
 $('.statusbar',el).textContent=sec.dataset.status;
 const body=$('.body',el);
 while(sec.firstChild) body.appendChild(sec.firstChild);
 sec.replaceWith(el);
 wins[id]={el,app:sec.dataset.app,w:+sec.dataset.w,h:+sec.dataset.h,placed:false,running:false,zoomed:null};

 el.addEventListener('pointerdown',()=>focusWin(id));
 $('.l-close',el).onclick=()=>closeWin(id);
 $('.l-min',el).onclick=()=>minimizeWin(id);
 $('.l-zoom',el).onclick=()=>zoomWin(id);
 const bar=$('.titlebar',el);
 bar.addEventListener('dblclick',e=>{if(!e.target.closest('button'))zoomWin(id)});
 drag(bar,el,(s,dx,dy)=>{
  el.style.left=Math.min(Math.max(s.x+dx,80-s.w),innerWidth-80)+'px';
  el.style.top=Math.min(Math.max(s.y+dy,25),innerHeight-60)+'px';
 });
 drag($('.grip',el),el,(s,dx,dy)=>{
  el.style.width=Math.max(300,s.w+dx)+'px';
  el.style.height=Math.max(150,s.h+dy)+'px';
 });
});
function drag(handle,el,move){
 handle.addEventListener('pointerdown',e=>{
  if(isMobile()||e.button!==0||e.target.closest('button'))return;
  e.preventDefault();
  const s={x:el.offsetLeft,y:el.offsetTop,w:el.offsetWidth,h:el.offsetHeight},ox=e.clientX,oy=e.clientY;
  const mv=ev=>move(s,ev.clientX-ox,ev.clientY-oy);
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
 });
}
function place(w){
 const width=Math.min(w.w,innerWidth-20), height=Math.min(w.h,innerHeight-110);
 const step=(cascade++%6)*22;
 const left=Math.max(8,Math.min((innerWidth-width)/2-40+step,innerWidth-width-8));
 const top=Math.max(32,Math.min(38+step,innerHeight-height-72));
 Object.assign(w.el.style,{width:width+'px',height:height+'px',left:left+'px',top:top+'px'});
 w.placed=true;
}
function openWin(id){
 const w=wins[id]; if(!w)return;
 if(!w.placed)place(w);
 w.el.hidden=false; w.running=true;
 focusWin(id); syncDock();
}
function focusWin(id){
 const w=wins[id];
 if(!w.el.classList.contains('active')){
  Object.values(wins).forEach(o=>o.el.classList.remove('active'));
  w.el.classList.add('active'); w.el.style.zIndex=++z;
 }
 $('#app-name').textContent=w.app;
}
function focusTop(){
 const top=Object.keys(wins).filter(k=>!wins[k].el.hidden).sort((a,b)=>wins[b].el.style.zIndex-wins[a].el.style.zIndex)[0];
 Object.values(wins).forEach(o=>o.el.classList.remove('active'));
 if(top)focusWin(top); else $('#app-name').textContent='GustavoOS X';
}
function closeWin(id){wins[id].el.hidden=true;wins[id].running=false;focusTop();syncDock()}
function minimizeWin(id){wins[id].el.hidden=true;focusTop();syncDock()}
function zoomWin(id){
 if(isMobile())return;
 const w=wins[id],s=w.el.style;
 if(w.zoomed){Object.assign(s,w.zoomed);w.zoomed=null}
 else{w.zoomed={left:s.left,top:s.top,width:s.width,height:s.height};Object.assign(s,{left:'10px',top:'32px',width:(innerWidth-20)+'px',height:(innerHeight-108)+'px'})}
}
const activeId=()=>Object.keys(wins).find(k=>wins[k].el.classList.contains('active')&&!wins[k].el.hidden);

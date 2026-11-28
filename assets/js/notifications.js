'use strict';

/* ---------- Avisos e cópia ---------- */
let toastTimer;
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3800)}
function legacyCopy(text){
 const a=document.createElement('textarea');a.value=text;document.body.appendChild(a);a.select();
 let ok=false;try{ok=document.execCommand('copy')}catch(e){}
 a.remove();return ok;
}
function copy(text,okMsg){
 const done=ok=>toast(ok?okMsg:'Não foi possível copiar. Selecione o texto e copie manualmente.');
 if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(()=>done(true),()=>done(legacyCopy(text)));
 else done(legacyCopy(text));
}

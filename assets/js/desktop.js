'use strict';

/* ---------- Mesa e Dock ---------- */
const DESK=[['hd','Gustavo HD','hd'],['sobre','Sobre mim','sobre'],['exp','Experiências','folder'],['projetos','MeusProjetos','folder']];
const DOCK=[['welcome','Início','home'],['sobre','Sobre mim','sobre'],['exp','Experiências','folder'],['skills','Conhecimentos','skills'],['projetos','Projetos','folder'],['contato','Contatos','contato'],['terminal','Terminal','terminal'],null,['lixo','Lixeira','lixo']];
const icon=i=>typeof i==='function'?i():ICONS[i]();
function makeIcon(cls,[id,label,ic]){
 const b=document.createElement('button');b.className=cls;b.dataset.open=id;
 b.innerHTML=icon(ic)+`<span>${label}</span>`;return b;
}
DESK.forEach(d=>$('#desktop-icons').appendChild(makeIcon('dicon',d)));
DOCK.forEach(d=>{
 if(!d){const s=document.createElement('i');s.className='dsep';$('#dock').appendChild(s);return}
 const b=makeIcon('ditem',d);b.setAttribute('aria-label',d[1]);$('span',b).className='tip';$('#dock').appendChild(b);
});
[['sobre','Sobre mim','sobre'],['exp','Experiências','folder'],['skills','Conhecimentos','skills'],['projetos','MeusProjetos','folder'],['contato','Contatos','contato'],['terminal','Terminal','terminal']].forEach(d=>$('#hd-files').appendChild(makeIcon('file',d)));
function syncDock(){$$('.ditem').forEach(b=>b.classList.toggle('running',!!(wins[b.dataset.open]&&wins[b.dataset.open].running)))}

function showPhoto(key){
 const img=document.createElement('img');img.alt=IMAGES[key].title;img.style.objectFit='contain';loadImg(img,key);
 $('#viewer').replaceChildren(img);
 $('strong',wins.foto.el).textContent=IMAGES[key].title;
 openWin('foto');
}

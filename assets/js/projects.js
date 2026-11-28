'use strict';

/* ---------- Lista de projetos ---------- */
function selectProject(i){
 const p=PROJECTS[i];
 $$('#proj-files .file').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('#proj-preview').innerHTML=`<div><h3>${p.name}</h3><span class="mono" style="font-size:10.5px;color:#666">${p.tag}</span></div><p>${p.text}</p>${p.detail?`<p><b>Detalhes:</b> ${p.detail}</p>`:''}<div class="row" style="gap:5px">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>${p.link?`<div><a class="aqua blue" href="${p.link[1]}" target="_blank" rel="noopener">${p.link[0]}</a></div>`:''}`;
}
PROJECTS.forEach((p,i)=>{
 const b=document.createElement('button');b.className='file';
 b.innerHTML=ICONS.doc(...p.icon)+`<span>${p.name}</span>`;
 b.onclick=()=>selectProject(i);$('#proj-files').appendChild(b);
});
selectProject(0);

/* ---------- Filtro de experiências ---------- */
$$('[data-filter="job"] button').forEach(b=>b.onclick=()=>{
 $$('[data-filter="job"] button').forEach(o=>o.setAttribute('aria-pressed',o===b));
 $$('.job').forEach(j=>j.hidden=b.dataset.key!=='all'&&j.dataset.job!==b.dataset.key);
});

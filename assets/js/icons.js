'use strict';

/* ---------- Ícones originais ---------- */
let uid = 0;
function grad(a,b){const id='g'+(++uid);return {id:`url(#${id})`,def:`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`}}
function svg(defs,body){return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`}
function tile(a,b,glyph){const g=grad(a,b);return svg(g.def,`<rect x="4" y="4" width="56" height="56" rx="13" fill="${g.id}" stroke="rgba(0,0,0,.3)"/>${glyph}<path d="M7 17Q8 6 18 6H46Q56 6 57 17Q34 28 7 24Z" fill="#fff" opacity=".28"/>`)}
const ICONS = {
 sobre: () => tile('#8fc4ff','#1f5fc4','<circle cx="32" cy="25" r="10" fill="#fff"/><path d="M15 50c2-18 32-18 34 0z" fill="#fff"/>'),
 foto:  () => svg('','<rect x="9" y="7" width="46" height="50" fill="#fff" stroke="#999"/><rect x="14" y="12" width="36" height="34" fill="#78b7ee"/><circle cx="24" cy="22" r="5" fill="#ffe27a"/><path d="m14 46 13-17 9 11 6-7 8 13z" fill="#2f7d4f"/>'),
 hd:    () => {const g=grad('#f4f5f7','#9ca2ab');return svg(g.def,`<rect x="7" y="19" width="50" height="30" rx="6" fill="${g.id}" stroke="#656b73"/><path d="M8 39h48" stroke="#7b818a"/><circle cx="48" cy="44" r="2.5" fill="#43c95a"/><path d="M15 44h20" stroke="#6d737c" stroke-width="2"/>`)},
 doc:   (label,color) => svg('',`<path d="M13 5h27l12 12v42H13z" fill="#fff" stroke="#8d939b"/><path d="M40 5v12h12z" fill="#dfe3e8" stroke="#8d939b"/><path d="M19 22h22M19 28h26M19 34h18" stroke="#b9bfc7" stroke-width="2"/><rect x="9" y="40" width="46" height="13" rx="3" fill="${color}"/><text x="32" y="49.5" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff">${label}</text>`)
};

const IMG_ICONS={
 home:'assets/img/icons/home.png',
 contato:'assets/img/icons/contato.png',
 folder:'assets/img/icons/folder.png',
 terminal:'assets/img/icons/terminal.png',
 skills:'assets/img/icons/skills.png',
 lixo:'assets/img/icons/lixo.png'
};
for(const k in IMG_ICONS) ICONS[k]=()=>`<svg viewBox="0 0 144 144" aria-hidden="true"><image href="${IMG_ICONS[k]}" width="144" height="144"/></svg>`;

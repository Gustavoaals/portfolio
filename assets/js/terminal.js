'use strict';

/* ---------- Terminal ---------- */
const CMDS={
 ajuda:()=>'Comandos: sobre, experiencias, skills, projetos, contato, whoami, limpar',
 whoami:()=>'José Gustavo de Almeida Alves — Estudante de Ciência da Computação (UNISUL)\nStatus: busca por estágio',
 sobre:()=>{openWin('sobre');return 'Abrindo "Sobre mim"...'},
 experiencias:()=>{openWin('exp');return 'Audiency | Checking de Mídia, Suporte N1 | Fev/2025 – Atual\nGralha Imóveis | Suporte Operacional / Financeiro | Dez/2024 – Fev/2025\nQonnect | Estagiário de TI | Jun/2024 – Nov/2024'},
 skills:()=>{openWin('skills');return 'IA Generativa, Suporte & Redes, Python, HTML5/CSS3, WordPress, MySQL, Git/GitHub, Excel, Inglês B1'},
 projetos:()=>{openWin('projetos');return PROJECTS.map(p=>p.tag+'  '+p.name).join('\n')},
 contato:()=>{openWin('contato');return 'E-mail: gustavoalvess842@gmail.com\nGitHub: github.com/gustavoaals\nLinkedIn: linkedin.com/in/jos%C3%A9-gustavo-de-almeida-alves-6b154925a'}
};
$('#term-form').addEventListener('submit',e=>{
 e.preventDefault();
 const input=$('#term-in'),raw=input.value.trim(),out=$('#term-out');input.value='';
 const cmd=raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(cmd==='limpar'||cmd==='clear'){out.textContent='';return}
 const reply=!cmd?'':Object.prototype.hasOwnProperty.call(CMDS,cmd)?CMDS[cmd]():`comando não encontrado: ${raw}. Digite "ajuda".`;
 out.textContent+=`gustavo$ ${raw}\n${reply}\n\n`;
 $('#term').scrollTop=$('#term').scrollHeight;
});

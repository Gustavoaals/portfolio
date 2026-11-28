'use strict';

/* ---------- Fotos (em assets/img/photos) ---------- */
const IMAGES = {
 eu: {title:'José Gustavo de Almeida Alves', src:'assets/img/photos/foto-perfil.jpg'},
 quadro: {title:'José Gustavo de Almeida Alves', src:'assets/img/photos/foto-quadro.jpg'}
};
function loadImg(el,key){el.src=IMAGES[key].src}
$$('img[data-img]').forEach(el=>loadImg(el,el.dataset.img));

/* ---------- Projetos ---------- */
const PROJECTS=[
 {name:'Sistema de Checking & Relatórios',tag:'AUDIENCY.LOG',icon:['LOG','#1f5fc4'],text:'Análise e consolidação de dados de veiculação publicitária em rádio em tempo real, gerando relatórios de inconsistência.',tags:['Análise de Dados','Excel'],detail:'Monitoramento e suporte direto com emissoras de rádio.'},
 {name:'Landing Pages & Manutenção Web',tag:'QONNECT.WEB',icon:['WEB','#00807f'],text:'Desenvolvimento, ajustes operacionais e manutenção contínua de páginas corporativas no WordPress.',tags:['WordPress','Suporte Web'],detail:'Criação e ajustes em landing pages com foco em usabilidade.'},
 {name:'Scripts de Automação em Python',tag:'SCRIPT.PY',icon:['PY','#6b3fa0'],text:'Criação de scripts em Python para tratamento de dados, automação de rotinas e testes algorítmicos.',tags:['Python','Git'],link:['Abrir GitHub','https://github.com/gustavoaals']},
 {name:'Modelagem & Consultas MySQL',tag:'SCHEMA.SQL',icon:['SQL','#b23b32'],text:'Projetos acadêmicos de estruturação de bancos de dados relacionais, criação de tabelas e consultas otimizadas.',tags:['MySQL','SQL'],link:['Abrir repositório','https://github.com/gustavoaals']}
];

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
 {name:'Arkhe Store — Catálogo E-commerce',tag:'ECOMMERCE.WEB',icon:['SHOP','#00807f'],text:'Catálogo de loja virtual de produtos de design, com busca, filtro por categoria, ordenação e carrinho de compras.',tags:['HTML','CSS','JavaScript'],detail:'Projeto front-end com produtos fictícios e finalização de compra simulada.',link:['Ver projeto','https://gustavoaals.github.io/ecommerce-catalogo/']},
 {name:'FinDash — Dashboard Financeiro',tag:'FINDASH.WEB',icon:['DASH','#1f5fc4'],text:'Painel financeiro com indicadores, gráficos de receitas e despesas, busca de transações e exportação em CSV.',tags:['HTML','CSS','JavaScript','Chart.js'],detail:'Projeto front-end com dados de demonstração.',link:['Ver projeto','https://gustavoaals.github.io/dashboard-financeiro/']}
];

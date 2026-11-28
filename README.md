# GustavoOS X — Portfólio

Portfólio pessoal multipágina de José Gustavo de Almeida Alves, com identidade visual inspirada em interfaces retrô/Y2K.

## Páginas
- `index.html` — Início
- `sobre.html` — Sobre mim
- `experiencias.html` — Experiências profissionais
- `conhecimentos.html` — Conhecimentos e habilidades técnicas
- `projetos.html` — Projetos
- `contato.html` — Contato

## Estrutura
```text
.
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── img/
├── .gitignore
├── index.html
├── sobre.html
├── experiencias.html
├── conhecimentos.html
├── projetos.html
├── contato.html
└── README.md
```

## Executar localmente
Abra `index.html` no navegador. Também pode usar Live Server no VS Code.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub.
2. Extraia o ZIP e envie o conteúdo da pasta para a raiz do repositório.
3. Acesse **Settings → Pages**.
4. Selecione a branch principal e a pasta `/ (root)`, depois salve.

## Segurança
- `.gitignore` bloqueia `.env`, arquivos `.env.*`, chaves privadas, certificados, credenciais, dependências e arquivos temporários.
- Nenhum arquivo `.env` ou `.env.example` foi incluído no pacote.
- Nunca publique senhas, tokens, chaves de API, certificados ou arquivos de credenciais.
- O `.gitignore` não remove segredos que já tenham sido commitados. Se uma credencial já foi publicada, revogue/rotacione-a e remova-a do histórico do Git.

## Personalização
- Estilos: `assets/css/style.css`
- Scripts: `assets/js/main.js`
- Imagens: `assets/img/`

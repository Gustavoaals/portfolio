# Portfólio GustavoOS X

Portfólio pessoal de José Gustavo de Almeida Alves, com interface retrô inspirada em um sistema operacional de computador.

Feito com HTML, CSS e JavaScript puro, sem dependências para instalar.

## Estrutura

```
.
├── index.html
├── assets/
│   ├── css/
│   │   ├── base.css          # variáveis, reset e papel de parede
│   │   ├── desktop.css       # barra de menus e ícones da mesa
│   │   ├── windows.css       # janelas
│   │   ├── components.css    # conteúdo das janelas
│   │   ├── dock.css          # Dock, avisos e inicialização
│   │   └── responsive.css    # celular e redução de movimento
│   ├── js/
│   │   ├── utils.js          # funções auxiliares
│   │   ├── icons.js          # ícones
│   │   ├── data.js           # fotos e projetos
│   │   ├── window-manager.js # abrir, fechar e arrastar janelas
│   │   ├── desktop.js        # mesa, Dock e visualizador de fotos
│   │   ├── projects.js       # lista de projetos e filtro
│   │   ├── notifications.js  # avisos e cópia
│   │   ├── terminal.js       # comandos do Terminal
│   │   └── main.js           # eventos, relógio e inicialização
│   └── img/
│       ├── icons/
│       └── photos/
├── .gitignore
└── README.md
```

A ordem dos arquivos CSS e JavaScript no `index.html` importa.

## Como executar

Abra o arquivo `index.html` no navegador.

## Segurança

Arquivos `.env`, chaves e credenciais estão listados no `.gitignore` e não devem ser enviados ao repositório. Como este é um site estático, qualquer chave colocada no JavaScript fica visível para os visitantes.

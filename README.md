# 🔗 LinkHub — Server Side Rendered Linktree

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black" alt="EJS" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
</p>

## 📖 Sobre o Projeto

**LinkHub** é uma aplicação Linktree-like construída com **Server Side Rendering (SSR)**, onde o servidor Node.js renderiza páginas HTML personalizadas a partir de dados armazenados em um arquivo JSON.

Cada usuário possui sua própria página de links com **cor de fundo personalizada**, **foto de perfil**, **descrição** e **botões de redes sociais** — tudo gerado dinamicamente pelo servidor.

### ✨ Como funciona

```
📄 dados.json  ──▶  🖥️ Express + EJS  ──▶  🌐 HTML + CSS prontos para o navegador
   (dados)            (renderização)            (página final)
```

1. O servidor Express recebe a requisição (ex: `/person/1`)
2. Busca o perfil correspondente no arquivo JSON
3. O template EJS combina os dados com HTML + CSS
4. O servidor envia a página **completamente renderizada** ao navegador

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Uso no Projeto |
| --- | --- | --- |
| **Node.js** | 18+ | Runtime JavaScript no servidor |
| **Express** | 5.x | Framework web para gerenciamento de rotas e middleware |
| **EJS** | 4.x | Template engine para renderização server-side |
| **CSS3** | — | Estilização com CSS Variables, Flexbox e animações |
| **Google Fonts** | — | Tipografia personalizada (Sora) |

## 🏗️ Estrutura do Projeto

```
SSR/
├── public/
│   └── styles.css        # Estilos globais da aplicação
├── views/
│   └── pagina.ejs        # Template da página de perfil
├── dados.json            # Banco de dados JSON com perfis
├── server.js             # Servidor Express (ponto de entrada)
├── package.json
└── README.md
```

## 🚀 Como Executar

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/linkhub-ssr.git

# Acesse a pasta
cd linkhub-ssr

# Instale as dependências
npm install

# Inicie o servidor (com hot reload)
npm run server
```

Acesse `http://localhost:3333/person/1` para ver o primeiro perfil.

## 📌 Rotas Disponíveis

| Rota | Descrição |
| --- | --- |
| `GET /person/:id` | Renderiza a página de perfil do usuário com o ID especificado |

## 🧠 Conceitos Praticados

- **Server Side Rendering (SSR)** — renderização de HTML no servidor
- **Template Engine (EJS)** — mesclagem de dados dinâmicos com templates HTML
- **Route Parameters** — rotas dinâmicas com Express (`:id`)
- **Arquivos Estáticos** — servindo CSS com `express.static()`
- **CSS Variables** — cores dinâmicas injetadas via dados do JSON
- **Tratamento de Erros** — resposta 404 para perfis inexistentes

## 📝 Licença

Este projeto é open source e está sob a licença ISC.

---

<p align="center">
  Feito com 💜 por <a href="https://github.com/seu-usuario">Henrique</a>
</p>

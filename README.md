# 🍕 A Fornalha

Sistema web para autenticação de atendentes e realização de pedidos de pizza, desenvolvido com **Node.js + Express** no backend e **HTML, CSS e JavaScript puro** no frontend.

## 📋 Sobre o Projeto

O projeto simula o sistema interno de uma pizzaria fictícia chamada **A Fornalha**. O fluxo é composto por:

1. **Tela de Login** (`index.html`) — autenticação do atendente via usuário e senha.
2. **Tela de Pedidos** (`abadabaduh.html`) — formulário para registrar pedidos, com seleção de sabor de pizza, bebida, tamanho, quantidade e tipo de entrega.

A autenticação é validada no backend através de variáveis de ambiente, evitando exposição de credenciais no código-fonte enviado ao navegador.

## 🚀 Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [dotenv](https://www.npmjs.com/package/dotenv)
- HTML5, CSS3 e JavaScript (Vanilla)

## 📁 Estrutura do Projeto

```
├── index.html          # Tela de login
├── abadabaduh.html      # Tela de pedidos
├── styles.css           # Estilos da tela de login
├── script.js             # Lógica de login (frontend)
├── server.js              # Servidor Express e rota de autenticação
├── package.json
├── .env.example          # Modelo de variáveis de ambiente
└── .gitignore
```

## ⚙️ Instalação e Configuração

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior recomendada)

### Passo a passo

1. Clone o repositório:
   ```bash
   git clone https://github.com/Mauricio-Nobrega/A-Fornalha
   cd a-fornalha
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Crie o arquivo `.env` a partir do modelo fornecido:
   ```bash
   cp .env.example .env
   ```

4. Edite o arquivo `.env` e defina suas credenciais:
   ```env
   AUTH_USERNAME=seu_usuario
   AUTH_PASSWORD=uma_senha_forte
   ```

5. Inicie o servidor:
   ```bash
   node server.js
   ```

6. Acesse a aplicação em:
   ```
   http://localhost:3000
   ```

## 🔐 Autenticação

O login é validado no backend (`server.js`), que compara as credenciais enviadas com os valores definidos nas variáveis de ambiente `AUTH_USERNAME` e `AUTH_PASSWORD`. Nenhuma credencial fica exposta no código do frontend.

> ⚠️ **Importante:** o arquivo `.env` contém informações sensíveis e não deve ser versionado. Ele já está incluído no `.gitignore` do projeto.

## 🍕 Funcionalidades

- ✅ Login com opção de exibir/ocultar senha
- ✅ Formulário de pedido com seleção de sabor, bebida, tamanho e quantidade
- ✅ Opção de entrega ou retirada no balcão
- ✅ Validação de campos obrigatórios antes do envio do pedido
- ✅ Botão para limpar o formulário

## 📝 Licença

Este projeto está sob a licença ISC.

## 👤 Autor

Desenvolvido por Mauricio Nobrega.

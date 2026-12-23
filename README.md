# Gerador de Certificados

Aplicacao web desenvolvida em Angular para gerar certificados personalizados de conclusao. O usuario informa o nome do aluno, adiciona uma ou mais atividades realizadas e o sistema cria um certificado com data de emissao, permitindo visualizar o resultado e baixar a imagem em formato PNG.

## Resumo do projeto

O projeto funciona como um gerador simples de certificados digitais. Ele possui uma tela inicial com a lista de certificados gerados, um formulario para criacao de novos certificados e uma pagina de visualizacao individual do certificado. Os dados sao mantidos no servico da aplicacao e tambem salvos no `localStorage` quando um novo certificado e criado.

## Funcionalidades

- Cadastro de certificado com nome do aluno e lista de atividades.
- Validacao basica para impedir a geracao sem nome ou atividades.
- Listagem dos certificados gerados.
- Visualizacao do certificado em layout personalizado.
- Download do certificado como imagem PNG usando `html2canvas`.
- Identificacao unica de cada certificado com `uuid`.

## Tecnologias utilizadas

- Angular 21
- TypeScript
- Bootstrap 5
- Tailwind CSS
- html2canvas
- uuid
- Vitest

## Rotas principais

- `/`: lista os certificados gerados.
- `/certificados/novo`: formulario para gerar um novo certificado.
- `/certificados/:id`: visualizacao e download de um certificado especifico.

## Como executar

Instale as dependencias:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

Acesse a aplicacao em:

```text
http://localhost:4200/
```

## Scripts disponiveis

```bash
npm start
```

Executa o projeto em ambiente de desenvolvimento.

```bash
npm run build
```

Gera a versao de producao na pasta `dist/`.

```bash
npm test
```

Executa os testes configurados no projeto.

## Deploy

O projeto possui configuracao para deploy na Netlify pelo arquivo `netlify.toml`, com build de producao e publicacao da pasta `dist/gerador-certificado/browser`.

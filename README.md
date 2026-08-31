# Portfólio — Ewerton Vares dos Santos

Landing page profissional desenvolvida para apresentar formação, competências técnicas, projetos e canais de contato de Ewerton Vares dos Santos.

## Tecnologias

- React
- Vite
- Tailwind CSS
- Vercel

## Funcionalidades

- Apresentação profissional e formação acadêmica
- Exibição de competências técnicas e projetos
- Links de contato por e-mail, WhatsApp e LinkedIn
- Download de currículo
- Layout responsivo para celular, tablet e desktop

## Como executar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (instalado junto com o Node.js)

### Instalação

```bash
git clone https://github.com/ewertondevweb/portfolio-ewerton.git
cd portfolio-ewerton
npm install
npm run dev
```

Após iniciar o servidor, abra no navegador o endereço exibido no terminal — normalmente `http://localhost:5173`.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o projeto em modo de desenvolvimento. |
| `npm run build` | Gera a versão otimizada para produção. |
| `npm run preview` | Visualiza localmente a versão gerada pelo build. |

Antes de publicar, execute:

```bash
npm run build
```

O comando precisa terminar sem erros.

## Arquivos estáticos

Coloque estes arquivos na pasta `public/`:

```text
public/
├── 20260312_213113547_iOS.jpg
└── Curriculo_Ewerton_BackEnd.docx
```

Assim, eles podem ser utilizados no componente pelos caminhos:

```jsx
<img src="/20260312_213113547_iOS.jpg" alt="Ewerton Vares dos Santos" />
<a href="/Curriculo_Ewerton_BackEnd.docx" download>Baixar Currículo</a>
```

> Mantenha os nomes dos arquivos exatamente iguais aos usados no código, incluindo letras maiúsculas e minúsculas. Isso evita erros no deploy.

## Publicação na Vercel

O repositório está conectado à Vercel. Para atualizar o site publicado:

```bash
git add .
git commit -m "Descreve sua alteração"
git push origin main
```

Cada envio para a branch `main` inicia automaticamente um novo deploy de produção. Acompanhe o resultado em **Vercel → Projeto → Deployments**.

## Estrutura esperada

```text
portfolio-ewerton/
├── public/              # Foto e currículo para download
├── src/
│   ├── App.jsx          # Componente principal da página
│   └── ...
├── package.json
└── README.md
```

## Contato

- LinkedIn: [ewerton-vares-15932573](https://www.linkedin.com/in/ewerton-vares-15932573/)
- E-mail: ewerton.contato.msn@hotmail.com
- WhatsApp: [Falar no WhatsApp](https://wa.me/5521967040419)

---

Desenvolvido por Ewerton Vares dos Santos.

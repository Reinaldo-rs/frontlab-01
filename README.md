# frontlab-01

Primeiro experimento do meu Laboratório de Frontends: aplicação web em **React + Vite** construída para praticar componentização, organização de páginas e consumo de API.

## O que faz

- SPA em React 19 com Vite 7, estrutura organizada em `src/pages` (página `Home`) e `src/services`.
- Camada de serviço de API com **Axios** (`src/services/api.js`), preparada para consumir o backend do laboratório ([backlab-01](https://github.com/Reinaldo-rs/backlab-01)).
- ESLint configurado com plugins de React Hooks e React Refresh.

> Status: projeto de estudo em evolução, par do backlab-01 no meu laboratório full-stack.

## Stack

React · Vite · Axios · ESLint

## Como rodar

Pré-requisitos: Node.js.

```bash
npm install
npm run dev
```

O Vite sobe o servidor de desenvolvimento e mostra a URL local no terminal.

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento (Vite) |
| `npm run build` | Build de produção |
| `npm run preview` | Pré-visualiza o build |
| `npm run lint` | ESLint no projeto |

## Licença

MIT — veja [LICENSE](LICENSE).

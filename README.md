# Portus Tech

Site institucional (React + Vite + Three.js).

## Rodar no computador

```
npm install     # só na primeira vez
npm run dev     # abre em http://localhost:3000
```

## Publicar

Cada push na branch `main` publica sozinho pelo GitHub Actions.
No GitHub: Settings > Pages > Source = **GitHub Actions**.

## Onde mexer

| Quero mudar | Arquivo |
|---|---|
| Número do WhatsApp | `src/data/contato.js` |
| Textos dos cards de serviço | `src/data/servicos.js` |
| Planos e preços | `src/data/planos.js` |
| Perguntas frequentes da página inicial | `src/data/perguntas.js` |
| Capa (título, slogan, botões) | `src/components/Hero/Hero.jsx` |
| Cores e espaçamentos | `src/styles/` |
| Animação 3D do porto | `src/scene/` (começa em `createPortScene.js`) |

`index-antigo-backup.html` é a versão simples antiga da animação.

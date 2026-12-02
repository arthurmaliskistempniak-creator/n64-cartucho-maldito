# N64: Cartucho Maldito — por :3

Jogo de terror psicológico retrô (Canvas + WebGL CRT + Web Audio procedural). Zero dependências, tudo em 7 arquivos:

| Arquivo | Para quê |
|---|---|
| `index.html` | O jogo inteiro (CSS + áudio, efeitos, arte, PCB e lógica) |
| `shim.js` | Compatibilidade com navegadores antigos/mobile |
| `favicon.svg` | Ícone da aba |
| `server.js` | Servidor Node puro |
| `package.json` | Start script |
| `render.yaml` | Config do Render (Blueprint) |
| `README.md` | Este arquivo |

## Render
- Build Command: `Echo`
- Start Command: `node server.js`
- Ou use o `render.yaml` como Blueprint. A porta vem de `process.env.PORT`.

## Rodar local
`node server.js` → http://localhost:3000 (use fones de ouvido).

Progresso salvo no localStorage. Modo Difícil desbloqueia ao alcançar o Nível 10 no Médio. No inspetor, a lupa é o botão LUPA ou a tecla L.

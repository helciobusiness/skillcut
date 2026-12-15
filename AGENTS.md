# Motor de Edição e Criação de Vídeos 3D (Multi-Engine)

Este workspace é um **estúdio modular de criação de vídeos guiado por Skills e suportado por Base de Dados SQLite local** (`data/studio.db`).

## Princípios do Estúdio

1. **Dois modos principais de trabalho**:
   - **Modo Engenharia de Estilo (Aprender um estilo novo)**: Recolher 2–5 vídeos virais de referência → analisar quadro a quadro → gerar `GUIA.md` com métricas reais → validar com demo curta (10–20s) + Agente Crítico → transformar numa Skill permanente em `.agents/skills/style-<slug>/`.
   - **Modo Produção Guiada (Criar um vídeo para o utilizador)**: Entrevistar o utilizador (tema, plataforma, duração, estilo da BD ou novo) → escrever roteiro e direção → escolher/combinar o(s) motor(es) 3D ideais → renderizar demo curta primeiro → passar pelo Agente Crítico → renderizar versão final.

2. **Arquitetura Multi-Engine 3D**:
   Não estamos limitados ao Three.js. O agente deve selecionar ou **combinar** o(s) motor(es) mais adequados às referências e ao `GUIA.md`:
   - `threejs` — Versátil, controlo fino procedural, palito 2D/3D, blocos, 3D realista, esboços de câmara.
   - `babylonjs` — PBR avançado, iluminação global, física integrada (Havok) e partículas complexas.
   - `playcanvas` — Performance WebGL/WebGPU, lightmaps e cenas estilo jogo 3D.
   - `aframe` — Declarativo HTML/ECS sobre Three.js, prototipagem rápida e cenas expositivas/360°.
   - `cesiumjs` — Globo 3D geoespacial real, terreno, mapas 3D, rotas e documentários geopolíticos.
   - `ogl` — WebGL minimalista ultraleve para shaders GLSL customizados e motion graphics puros.
   - `react-three-fiber` — Three.js declarativo em React (`drei`, `postprocessing`), overlays HTML/CSS e ponte direta para Web/Remotion.

3. **Regra de Ouro da Qualidade**:
   - **Reproduzir o estilo, nunca copiar o vídeo**: história, roteiro e personagens são sempre originais.
   - **Sempre começar com demo curta (10–20s)** antes de produzir um vídeo completo.
   - **Revisão cega pelo Agente Crítico (`visual-critic`)**: inspecionar *contact sheets* dos quadros renderizados sem olhar para o código, listar falhas objetivas e corrigir ponto por ponto.
   - **Memória persistente**: tudo (estilos, referências, guias, skills, projetos e revisões QA) deve ser registado na BD local via CLI `npm run studio -- <comando>`.

## Mapa de Diretórios

- `.agents/skills/` — Skills core do motor, skills externas importadas e skills geradas por estilo (`style-<slug>`).
- `src/` — Camada TypeScript do motor e CLI da BD SQLite (`src/db/`, `src/cli.ts`).
- `data/studio.db` — Base de dados SQLite local (gerida exclusivamente via `npm run studio -- ...`).
- `workspace/styles/<slug>/` — Referências, frames, contact sheets e `GUIA.md` de cada estilo.
- `workspace/projects/<slug>/` — Código da cena, roteiro, áudio, frames de QA e renders de cada vídeo.
- `workspace/inbox/` — Pasta de entrada para vídeos brutos gravados pelo utilizador (*talking head*).
- `refs/` — Materiais de referência originais do criador do projeto.

## Comandos Rápidos da BD

```powershell
npm run studio -- status
npm run studio -- engines
npm run studio -- style:list
npm run studio -- voice:list
npm run studio -- project:list
npm run studio -- video:prep --in "workspace/inbox/<video>.mp4" --out-dir "workspace/projects/<slug>/prep"
npm run studio -- backup
```

## Roteamento de Skills Core

- Início de qualquer pedido de vídeo ou estilo → ativar `engine-orchestrator`.
- Recolher/organizar referências de vídeo → ativar `ref-collector`.
- Estudar referências e criar `GUIA.md` → ativar `style-guide-builder`.
- Converter `GUIA.md` validado em Skill reutilizável → ativar `style-skill-factory`.
- Produzir demo ou vídeo completo → ativar `video-producer`.
- Auditar frames renderizados e corrigir falhas → ativar `visual-critic`.

---
name: style-guide-builder
description: >-
  Performs frame-by-frame reverse engineering of reference videos for a style,
  selects the optimal 3D rendering engine or combination (Three.js, Babylon.js,
  PlayCanvas, A-Frame, CesiumJS, OGL, React Three Fiber), writes a detailed
  GUIA.md with measured metrics and a QA checklist, and registers it in SQLite.
---

# Style Guide Builder (`style-guide-builder`)

Esta skill aplica o método de engenharia reversa quadro a quadro para transformar 2–5 vídeos de referência num manual técnico reutilizável (`workspace/styles/<slug>/GUIA.md`).

## Passo 1: Carregar Referências e Skills Auxiliares

1. Executa `npm run studio -- style:show --slug "<slug>"` para localizar todos os vídeos e contact sheets.
2. Usa as skills externas instaladas (como `Watch` / `REA Video` / `Shot Director`) para desmontar cada vídeo cena por cena e quadro por quadro.

## Passo 2: Estudo Quadro a Quadro (Métricas Obrigatórias)

Analisa as referências e **mede números concretos** (nunca uses apenas adjetivos vagos como "rápido" ou "bonito"):

1. **Roteiro & Gancho (Hook)**:
   - Duração do gancho inicial (ex.: primeiros 1.5s–3s).
   - Estrutura narrativa (problema → virada → explicação → clímax/fecho).
   - Ritmo de fala (palavras por minuto estimadas) e pausas.
2. **Direção & Linguagem de Câmara**:
   - Planos usados (close-up, plano médio, plano geral, top-down, órbita, dolly-in).
   - Frequência de cortes ou mudança de enquadramento (ex.: a cada 1.8s–2.5s).
   - FOV aproximado, altura da câmara, curvas de easing.
3. **Paleta de Cores & Iluminação**:
   - Códigos HEX aproximados (fundo, luz principal, luz de recorte, acentos, texto).
   - Tipo de iluminação (HDRI céu, 3-point lighting, cel-shaded/flat, volumetric/fog).
4. **Personagens, Cenário & Materiais**:
   - Proporções, silhueta, materiais (matte, metálico, PBR, pixel, cartão 2D recortado).
   - Regra de consistência visual entre planos.
5. **Tipografia, Legendas & Elementos 2D/HUD**:
   - Fonte aproximada, peso, contorno/sombra, posição segura (safe zones 9:16), destaque palavra-a-palavra.
6. **Áudio & Ritmo**:
   - Estilo de narração, presença de SFX em transições (whoosh, pop, impacto), nível de música de fundo.

## Passo 3: Matriz de Seleção Multi-Engine 3D

Com base no estudo acima, decide o **motor principal** e eventuais **motores combinados** (consulta `npm run studio -- engines`):

| Característica Dominante do Estilo | Motor Principal Recomendado | Combinações Úteis |
| :--- | :--- | :--- |
| Cenário 3D geral, palito 2D/3D, blocos, low-poly | `threejs` | `+ ogl` (shaders), `+ react-three-fiber` (overlays) |
| Mapas reais, geopolítica, rotas aéreas, cidades 3D | `cesiumjs` | `+ threejs` ou `+ react-three-fiber` (cartões/HUD) |
| 3D realista com física real (colisões, gravidade, partículas) | `babylonjs` | `+ cesiumjs` (terreno) |
| Infográficos 3D modernos, cartões flutuantes, explainers | `react-three-fiber` | `+ threejs`, `+ ogl` |
| Shaders estilizados, pixel art 3D, motion graphics abstratos | `ogl` | `+ threejs` |
| Cenas leves estilo jogo com lightmaps/performance | `playcanvas` | `+ threejs` |
| Prototipagem declarativa rápida ou cenas 360°/expositivas | `aframe` | `+ threejs` |
| Acabamento 2D cinematográfico impossível só em código | `threejs` (esboço) + gerador IA via MCP | Ex.: Seedance / OpenArt |

## Passo 4: Escrever `workspace/styles/<slug>/GUIA.md`

O ficheiro `GUIA.md` deve conter obrigatoriamente:
- Resumo do estilo e **Motores 3D selecionados** (com justificativa).
- Todas as **métricas medidas** (tempos, FOV, HEX, safe zones, ritmo de cortes).
- **Arquitetura técnica da cena** (como montar câmera, luz, assets, animações e overlays no motor escolhido).
- **Armadilhas conhecidas a evitar** (ex.: personagem cortado na borda, texto em cima do rosto, câmera muito colada).
- **Checklist de Conferência Visual** no final (lista objetiva sim/não que o `visual-critic` vai usar).

## Passo 5: Registar o Guia na BD

```powershell
npm run studio -- guide:add --style "<slug>" --path "workspace/styles/<slug>/GUIA.md"
```

## Próximo Passo

Recomenda ao utilizador validar o guia criando uma **demo curta (10–20s)** via `video-producer` + `visual-critic`. Assim que o guia estiver afinado, converte-o em Skill permanente com `style-skill-factory`.

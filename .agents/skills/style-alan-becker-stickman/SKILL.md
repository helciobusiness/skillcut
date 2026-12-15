---
name: style-alan-becker-stickman
description: >-
  Produces 24fps procedural stickman animation videos in the Alan Becker style
  using 2-bone Inverse Kinematics (IK), curved Bezier spines, Three.js, and OGL
  bloom/glow shaders. Supports Variant A (Stickman vs. Code/Geometry/Physics on
  pure #000000 background with syntax highlighting and golden bloom) and Variant B
  (Stickman in a 2.5D/3D crisp pixel Voxel block world). Use whenever the user
  requests an Alan Becker, stickman IK, Animation vs. Coding/Math/Physics, or
  stickman-in-blocks video or demo.
---

# Style Skill: Stickman Animado IK (`style-alan-becker-stickman`)

Skill permanente gerada por engenharia reversa de **6 vídeos virais do Alan Becker** (`27M`–`213M` views, `24 fps`). Para métricas detalhadas, paleta completa e fórmulas, consulta [GUIA.md](./references/GUIA.md).

## 1. Escolher a Variante Antes de Começar

Confirma com o utilizador (ou infere pelo tema) qual variante produzir:
- **Variante A — Stickman vs. Código / Geometria / Física / Hábitos**: fundo `#000000` puro, código com *syntax highlighting* ao vivo (`#7DD3FC`, `#E89B7C`, `#F8D048`, erro `#700800`/`#E87868`) ou linhas/equações brancas (`#FFFFFF`), protagonista Laranja vazado (`#F87000`) ou Amarelo sólido (`#F8C800`), e **bloom dourado/néon** (`#F8D000` → `#B08000`) nos momentos de clímax.
- **Variante B — Stickman vs. Mundo de Blocos / Voxel**: céu azul `#98D8F8`, plataformas em blocos 16×16 nítidos (`NearestFilter` em `Three.js` `InstancedMesh`), elenco colorido (`#F87000`, `#58C820`, `#38B6FF`, `#F8C800`, `#E02020`, `#9320C8`), portais/partículas, cronómetro pixel e parkour com física parabólica.

## 2. Motor(es) 3D & Especificação Técnica (100% Código)

- **Motor Principal**: `threejs` (2.5D/3D stage + `InstancedMesh` Voxel na Var. B + câmera com *tracking pan* e *punch-in* dramático em reações).
- **Motores Combinados**: `ogl` / shaders GLSL customizados (bloom dourado aditivo, lens-flare, ondas de choque) + `react-three-fiber` (opcional para overlays de terminal/HUD).
- **Framerate**: **`24 fps`** (obrigatório para cadência cinematográfica fiel ao Alan Becker).
- **Rig Obrigatório do Stickman**:
  - **2-Bone Analytical IK** para braços e pernas (nunca segmentos rígidos estáticos).
  - **Espinha em curva Bézier (`spineBend`)** que inclina para a frente em curiosidade/corrida e arqueia para trás no impacto/susto.
  - **Antecipação + Squash-and-Stretch**: agachar `0.12s–0.20s` antes de saltar e amortecer nos joelhos ao aterrar.
- **Áudio**:
  - **Modo Clássico (Mudo + SFX)**: gerar SFX procedurais via `FFmpeg`/WebAudio sincronizados exatamente ao frame (teclas, erro grave, salto *whoosh*, aterragem *thud*, brilho harmónico no clímax).
  - **Modo Narrado (Opcional)**: combinar SFX subtis com a voz clonada (`vs-<sua-voz>`) ou `duarte-pt` via `npm run studio -- voice:speak`, normalizado a `-15 LUFS`.
- **Demo obrigatória**: produzir sempre **10–15 segundos** primeiro + *contact sheet* + auditoria cega pelo `visual-critic`.

## 3. Erros Proibidos (Regras Críticas de Física & QA)

- **PROIBIDO** deixar pés a flutuar ou a atravessar a linha/chão/bloco — travar sempre `footTarget.y = groundY` durante contacto.
- **PROIBIDO** deixar mão separada do objeto que segura (portátil, linha geométrica, bloco) — ligar ambos à mesma coordenada exata.
- **PROIBIDO** deslizar o stickman como sprite congelado sem passos IK nem flexão de espinha/joelhos.
- **PROIBIDO** usar `LinearFilter` nas texturas de blocos da Variante B — usar sempre `THREE.NearestFilter` para pixels afiados sem blur.
- **PROIBIDO** escurecer cores em `THREE.ShaderMaterial` com dupla conversão gamma — usar `THREE.NoColorSpace` ao enviar `CanvasTexture` 2D para shaders customizados.
- **PROIBIDO** sobrecarregar o ecrã na Variante A — preservar `> 75%` de espaço negativo `#000000` para contraste máximo e nunca sobrepor texto/legendas ao stickman.
- **PROIBIDO** inverter o vetor de dobra (*pole vector*) no solver 2-Bone IK (efeito "pernas de avestruz" ou "cotovelos de louva-a-deus") — em coordenadas de ecrã (`+X` direita, `+Y` baixo) com stickman virado para a esquerda, usar `kneeDir = +1` (joelhos dobram `<` para a frente/esquerda) e `elbowDir = -1` (cotovelos caem `└` junto ao tronco); manter mãos/braços fora do raio da cabeça para zero clipping.
- **PROIBIDO** aplicar Golden Bloom aditivo por cima do stickman amarelo `#F8C800` ou de símbolos/rótulos (`φ`, `1.618`) — usar **compositing em 2 camadas** no Three.js (Bloom GLSL na camada de fundo + stickman, portátil, `φ` e espiral na camada frontal transparente com leve contorno escuro) e respeitar a razão áurea real `61.8% : 38.2%` em diagramas de `φ`.

## 4. Checklist Antes de Entregar

Executar o subagente `visual-critic` (cego ao código) sobre `demo-sheet.jpg` validando os 7 pontos de [GUIA.md §7](./references/GUIA.md) antes do render final em MP4.

---
name: style-doc-3d-narrativo
description: >-
  Produces 3D cutaway documentary and scientific/engineering explainer videos
  (Veritasium / Zack D. Films 3D style) using Three.js and optional React Three
  Fiber overlays, featuring PBR metallic hero objects, 3-point + RoomEnvironment
  lighting, clean HUD badges, 9:16 / 16:9 safe-zone captions, and synchronized
  voiceover. Use whenever the user requests a 3D documentary, architectural
  cutaway, engineering explainer, or doc-3d-narrativo video.
---

# Style Skill: Documentário 3D Narrativo (`style-doc-3d-narrativo`)

Skill permanente validada com a demo `esfera-660-toneladas` (`1080×1920`, `30 fps`, 2 rondas de auditoria cega pelo `visual-critic`). Para a especificação completa de métricas, iluminação e checklist, consulta [GUIA.md](./references/GUIA.md).

## 1. Motor(es) 3D & Arquitetura de Cena

- **Motor Principal**: `threejs` (geometria procedural em *cutaway* transparente, materiais PBR metálicos/vidro, `RoomEnvironment` via `PMREMGenerator`, `ACESFilmicToneMapping`, sombras `PCFSoftShadowMap`, câmaras keyframed determinísticas via `window.renderAtTime(t)`).
- **Motor Secundário / Opcional**: `react-three-fiber` (para composições React/drei/Remotion e overlays avançados).
- **Formato**: `9:16` (`1080×1920 @ 30fps`) para Shorts/Reels/TikTok ou `16:9` (`1920×1080 @ 30fps`) para YouTube.
- **Renderização GPU**: usar `--use-gl=angle --use-angle=d3d11` no Chromium/Edge headless (muito mais rápido que software SwiftShader) e começar sempre por uma **demo curta (10–20s)** + *contact sheet* + `visual-critic`.

## 2. Identidade Visual, Câmara & Áudio

- **Paleta Estúdio Noturno**: fundo `#090E1A` + `FogExp2`, estrutura aço `#CBD5E1` / `#1E293B`, objeto herói dourado PBR `#F5B731` (`metalness: 0.88`, `roughness: 0.20`), perigo/força externa `#FF4D4F`, tecnologia/estabilidade `#38BDF8`.
- **Coreografia de 4 Planos (15s)**:
  1. **Gancho (Plano Geral Aberto)**: movimento imediato no segundo 0, estrutura inteira visível (base ao topo), cidade noturna iluminada com profundidade e efeito físico no chão.
  2. **Revelação (Dolly-In)**: aproxima do mecanismo interno mantendo todo o mecanismo (cabos, pistões, bases) 100% visível.
  3. **Física em Ação (Corte 3/4 Lateral Real)**: mudança clara de ângulo e escala com vetores/setas 3D explicativos.
  4. **Fecho Heroico (Pull-Back Completo)**: efeito luminoso de estabilização + afastamento revelando o conjunto inteiro com respiro superior.
- **Narração**: gerar via `npm run studio -- voice:speak` (voz clonada `vs-<sua-voz>` ou neural `duarte-pt`/`antonio-br`) + cama grave ambiente subtil (`-15 LUFS`).

## 3. Erros Proibidos (Lições Aprendidas no QA Visual)

- **PROIBIDO** deixar subtítulos do HUD soltos fora do cartão escuro — colocar **título e subtítulo juntos dentro da mesma caixa escura** (`rgba(9, 14, 26, 0.88)`) para garantir 100% de contraste sobre pilares brancos/cabos.
- **PROIBIDO** deixar a legenda inferior tapar pistões, bases ou o mecanismo em ação — em `9:16`, respeitar `bottom >= 360px`, `right >= 165px`, e **baixar ligeiramente `camTarget.y`** nos planos fechados para elevar o mecanismo acima da faixa de legendas.
- **PROIBIDO** posicionar setas/vetores 3D atrás de pilares estruturais, atrás do HUD ou a atravessar o objeto herói — em vistas 3/4, colocar vetores 3D **à frente do plano dos pilares (`z > PILLAR_OFFSET`)**, compactos e com cores contrastantes (nunca a mesma cor do objeto herói).
- **PROIBIDO** repetir o mesmo ângulo frontal em planos consecutivos — garantir um corte real (ex.: salto para ângulo 3/4 lateral no plano de explicação física).
- **PROIBIDO** usar `RingGeometry` fino/apagado para indicadores de energia/estabilidade — usar `TorusGeometry` 3D com cor emissiva/brilhante bem legível.
- **PROIBIDO** cabos ou pistões soltos/com clipping — calcular posições e orientações matematicamente a cada frame entre os pontos exatos de ancoragem, garantindo folga estrutural (`raio + deslocamento < vão interno`).

## 4. Checklist Antes de Entregar

Validar todos os pontos de [GUIA.md §4](./references/GUIA.md) com o subagente `visual-critic` (cego ao código) sobre `demo-sheet.jpg` antes do render final em MP4.

---
name: style-deep-primate-psychology
description: >-
  Produces illustrated psychology essay and explainer videos in the "Deep Primate"
  visual style (Variant A: Editorial Cartoon with emotion-coded pastel backgrounds;
  Variant B: Minimalist Cream-Paper Pencil/Watercolor Mannequin) using Three.js,
  React Three Fiber, OGL paper-grain post-processing, and optional hybrid
  image-generator illustrations. Use whenever the user requests a video, demo,
  or scene in the Deep Primate / Psicologia Ilustrada style.
---

# Style Skill: Psicologia Ilustrada (`style-deep-primate-psychology`)

Skill permanente gerada a partir da engenharia reversa quadro a quadro de 3 vídeos virais do canal **Deep Primate** (`2.87M`, `1.39M` e `2.42M` views). Para todas as tabelas detalhadas e métricas completas, consulta [GUIA.md](./references/GUIA.md).

## 1. Escolher a Variante Antes de Começar

Confirma com o utilizador (ou infere pelo tom do tema) qual variante usar:
- **Variante A — Cartoon Editorial Colorido**: traço preto `3–4px`, cores flat/cel-shaded suaves, fundos pastel codificados por emoção (`#A8D8E0` calma, `#F8E088` tensão/estudo, `#D8D0C0` reflexão, `#789860` estagnação), protagonista expressivo consistente e **1 troca de cena a cada `3.75s` (`2.5s–5.0s`)**.
- **Variante B — Caderno Minimalista (Lápis & Aquarela)**: papel creme constante (`#F0F0E0` / `#F8F0E8`), boneco minimalista sem rosto (`#D9C2A3` sombreado a grafite `#4A4640`), 1–2 cores de acento simbólico (`#E9B84A` dourado, `#E07B39` terracota) e **1 cross-dissolve suave a cada `5.5s–6.2s`**.

## 2. Motor(es) 3D / 2.5D & Pipeline de Produção

- **Motor Principal**: `threejs` (palco 2.5D em camadas com parallax + Ken Burns suave `1.00x → 1.05x` + auras/partículas; ou `MeshToonMaterial` + outlines em 3D para a Variante B).
- **Motores Combinados**: `react-three-fiber` (legendas karaokê palavra-a-palavra sincronizadas via `.vtt` e cartões tipográficos) + `ogl` / shader GLSL de grão de papel (`paper grain`).
- **Modo Híbrido (Opcional)**: para ilustrações editoriais complexas e metáforas ricas, gerar primeiro uma **Ficha de Personagem** fixa e 1 arte por batida via `image-generator` (Nano Banana), depois compor tudo no palco 2.5D `Three.js` + `FFmpeg` com cross-dissolves (`0.35s–0.60s`).
- **Formato**: `16:9` (`1920x1080 @ 30fps`) para YouTube ou `9:16` (`1080x1920 @ 30fps`) para Shorts/Reels mantendo o sujeito nos 60% centrais.
- **Demo obrigatória**: produzir sempre **15–20 segundos** primeiro + *contact sheet* + revisão cega pelo `visual-critic`.

## 3. Direção de Roteiro, Áudio & Legendas

1. **Roteiro em 2ª pessoa (`~185–195 WPM`)**:
   - `0–18s`: cena cotidiana relacionável (*"Já alguma vez..."* / *"Imagina isto..."*) em 4–6 micro-batidas visuais.
   - `18–35s`: quebra de crença (*"Aqui está a parte estranha: o problema não é..."*).
   - `35s+`: cada conceito vira uma **metáfora física concreta** (balança, âncora, portas, espelho, labirinto, cérebro rotulado).
2. **Áudio & Voz**:
   - Gerar narração via `npm run studio -- voice:speak` (usando a voz clonada `vs-<sua-voz>` ou `duarte-pt` / `antonio-br`).
   - Normalizar mix final para **`-15 LUFS`** (`LRA ~3 LU`) com música ambiente muito baixa (`-24` a `-28 dB` abaixo da voz).
3. **Legenda Karaokê**:
   - Centrada na base (`y = 88%–93%` em 16:9; `bottom = 390px` em 9:16), 3–6 palavras, fonte sans-serif Black branca `#FFFFFF` com contorno preto `4–6px`, palavra ativa destacada em **`#FFE600`** (amarelo) ou **`#39FF14`** (verde-lima).

## 4. Erros Proibidos (Lições das Referências & QA)

- **PROIBIDO** desenhar qualquer título, rótulo ou balão nos **16% inferiores** do quadro — essa faixa pertence exclusivamente à legenda karaokê (evita sobreposição ilegível vista na Ref 2).
- **PROIBIDO** variar aparência/roupa do protagonista entre cenas sem justificação narrativa — travar sempre uma Ficha de Personagem antes de gerar os quadros.
- **PROIBIDO** deixar um quadro totalmente estático — toda ilustração precisa de movimento suave contínuo (Ken Burns `3%–6%`, micro-pan ou partículas/brilho).
- **PROIBIDO** deixar marcas d'água, estrelas de IA ou artefactos em qualquer um dos 4 cantos.
- **PROIBIDO** copiar roteiro ou arte das referências — reproduzir apenas a estética, ritmo e linguagem visual com história 100% original.
- **PROIBIDO** escurecer a paleta pastel com dupla conversão gamma em `THREE.ShaderMaterial` — ao usar `CanvasTexture` 2D com shader customizado de *paper grain*, usar `THREE.NoColorSpace` (ou `#include <colorspace_fragment>`) para preservar os HEX luminosos exatos.
- **PROIBIDO** deixar a palavra ativa da legenda karaokê colidir horizontalmente com palavras vizinhas — reservar sempre `gap >= 18px` + margem lateral na classe `.active`.
- **PROIBIDO** deixar tronco flutuante sob mesas visíveis ou clipping em balanças/diagramas — desenhar pernas + estrutura da cadeira sob secretárias (ou variar para plano médio-fechado) e apoiar pratos de balanças em suportes verticais *acima* da barra.

## 5. Checklist Antes de Entregar

Verifica todos os itens do [GUIA.md §5](./references/GUIA.md) com o subagente `visual-critic` (cego ao código) antes do render final em MP4.

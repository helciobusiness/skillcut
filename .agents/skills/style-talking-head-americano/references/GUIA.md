# GUIA DE ESTILO: Talking-Head Estilo Americano (`talking-head-americano`)

> **Versão**: `v1.0` (Base modular expansível — novas referências e modelos de efeitos enviados pelo utilizador são integrados incrementalmente em `EFFECTS_CATALOG.md` e nas variantes abaixo).  
> **Tipo de Vídeo**: Vídeo real gravado em câmara (*Talking Head* / criador a falar) enriquecido com **cortes de retenção**, **overlays 2D/3D transparentes**, **B-rolls full-screen de Motion Graphics**, **legendas cinéticas** e **design sonoro (SFX)** sincronizados à fala real.

---

## 1. Referências Analisadas (Base Inicial — 5 Vídeos)

| # | Criador / Título | URL | Resolução / FPS | Duração | Foco Principal |
|---|---|---|---|---|---|
| 1 | Lucas Leite — *Como eu edito meus vídeos com Claude Code* | `https://youtu.be/W7E7Ln0z6aY` | 4K (`3840×2160`) / `30 fps` | `526s` | **Variante A (Tech / Cyber-Neon Dark)**: ícones 3D orbitais, cards glassmorphism, terminal live-type, warp de partículas, pattern interrupt Pop-Art. |
| 2 | Limale Studio — *Cómo editar al Estilo Americano en CapCut PC* | `https://youtu.be/txq3ej5Cf1Q` | 1080p / `30 fps` | `1582s` | **Ritmo Americano**: jump cuts sem silêncios, zoom-ins rítmicos, legendas dinâmicas palavra-a-palavra, SFX constantes de retenção. |
| 3 | Arthur o Editor — *7 Técnicas de Edição Profissional* | `https://youtu.be/vOSgyRv-FE8` | 1080p / `30 fps` | `1388s` | **Variante B (Editorial Minimalista Dark)**: cards brancos limpos com setas desenhadas à mão, PiP flutuante com título gigante atrás, tipografia glow branca/dourada, câmara a navegar sobre quadro 2.5D. |
| 4 | Oswald Frame — *Como Fazer Edição de Vídeo Profissional com IA* | `https://youtu.be/8HGcITB5-2Q` | 1440p / `30 fps` | `801s` | **Fluxo Híbrido IA + Motion**: roteiro visual guiado pela transcrição, inserção cadenciada de B-roll e callouts de alto contraste. |
| 5 | Zane Hoyer — *Claude Edited This Netflix-Level Documentary* | `https://youtu.be/e2Fykz51Nxg` | 4K / `30 fps` | `343s` | **Ritmo Documental & J/L-Cuts**: áudio entra `0.3s–0.8s` antes da imagem, vinheta escura, risers cinematográficos antes de revelações e pausas visuais intencionais. |

Contact sheets locais de referência:
- `workspace/styles/talking-head-americano/frames/ref01_lucas_leite_sheet.jpg`
- `workspace/styles/talking-head-americano/frames/ref03_arthur_editor_sheet.jpg`

---

## 2. Métricas Reais Medidas (Engenharia Reversa)

### 2.1 Ritmo de Retenção & Cadência Visual
- **Intervalo médio entre cortes / mudanças visuais (*visual beats*)**:
  - Ref 1 (`W7E7Ln0z6aY`, 35s analisados via `ffmpeg scdet`): `8` cortes → **1 mudança a cada `4.38s`**.
  - Ref 3 (`vOSgyRv-FE8`, 35s analisados via `ffmpeg scdet`): `6` cortes → **1 mudança a cada `5.83s`**.
  - **Regra alvo do estilo**:
    - **16:9 YouTube**: novo estímulo visual (punch-in zoom, overlay lateral, B-roll ou texto cinético) a cada **`3.5s – 6.0s`**.
    - **9:16 Reels / Shorts / TikTok**: novo estímulo visual a cada **`2.0s – 3.5s`**.
- **Remoção de silêncios (*Jump Cuts*)**:
  - Cortar pausas mortas `> 0.45s` abaixo de `-32 dB` (preservando micro-respiração natural de `0.08s–0.15s` para não soar robótico).
- **Framerate padrão**: **`30 fps`** (ou corresponder nativamente ao `fps` detetado no vídeo bruto via `video:prep`).

### 2.2 Paletas de Cor Medidas (Duas Variantes Principais)

#### Variante A — Tech / Cyber-Neon Dark (Ref 1 — Lucas Leite)
- **Fundos B-Roll / Cards**: `#000808`, `#080808`, `#101010`, painel glassmorphism `rgba(14, 20, 17, 0.90)` com borda `rgba(16, 232, 120, 0.25)`.
- **Acento Principal (Verde Néon / Esmeralda)**: `#00E676` / `#10E878` (badges, glow, barra de progresso, ícones 3D), glow médio `#087850`, aura profunda `#085038` / `#105840`.
- **Acento de Erro / Rejeição**: `#EF4444` (riscado vermelho sobre tags rejeitadas `teste-01`, `erro`).
- **Acento Quente (Prompt Mágico / Clímax)**: `#F59E0B` / `#FDE68A` sobre vinheta castanha-escura `#1A0E06`.
- **Pattern Interrupt Pop-Art (ocasional, `1.5s–2.5s`)**: amarelo `#FFE600`, magenta `#FF0080`, ciano `#00C8FF`, contornos `#000000` grossos.
- **Texto**: `#FFFFFF` (títulos bold sans-serif), `#A3B8AE` (metadados / legendas secundárias).

#### Variante B — Editorial Minimalista Dark / High-Contrast (Ref 3 — Arthur o Editor)
- **Fundos B-Roll / Vinheta**: gradiente radial `#1E1E1E` (centro) → `#080808` (bordas), partículas de pó sutis em `#FFFFFF` a `15%–30%` de opacidade.
- **Cards de Tópicos**: `#FFFFFF` sólido com `border-radius: 14px`, sombra suave `rgba(0,0,0,0.45)`, tipografia `#111111` Bold (Inter / Montserrat / Plus Jakarta Sans).
- **Tipografia Cinética sobre Vídeo**: `#FFFFFF` Bold/ExtraBold em maiúsculas com **glow suave** (`text-shadow: 0 0 18px rgba(255,255,255,0.45)`) e leve *directional blur* na entrada (`0.12s`).
- **Acento Dourado / Ênfase**: `#FACC15` / `#EAB308` com aura quente (`#989058`) para palavras-chave de alto impacto (`VÍDEO DE VENDAS`, resultados, números).
- **Anotações Orgânicas**: setas curvas desenhadas à mão em `#FFFFFF` (`stroke-width: 3px`, `stroke-linecap: round`, animação `stroke-dashoffset`).

### 2.3 Zonas Seguras Obrigatórias (Regra do Rosto Livre)
Em vídeos *Talking Head*, **o rosto e os olhos do apresentador são o ponto focal primário**:
- **Zona Sagrada do Rosto**: manter 100% livre de cards, ícones ou legendas a faixa onde estão os olhos e a boca (tipicamente `x: 32%–68%, y: 12%–58%` em 16:9 centrado; ou `x: 10%–45%` quando o apresentador está deslocado para o terço esquerdo).
- **Overlays Laterais (`OVL-01`)**: ocupar o terço livre (`x: 56%–94%` em 16:9) — opcionalmente aplicando um leve *reframe/pan* no vídeo do apresentador para o terço esquerdo durante o card.
- **Legendas Dinâmicas (`OVL-04`)**:
  - **16:9**: `bottom: 8%–14%` (abaixo do queixo/peito, nunca sobre a boca).
  - **9:16 (Reels/Shorts/TikTok)**: `y: 66%–78%` (acima da UI do TikTok/Reels nos `20%` inferiores e à esquerda da barra de ícones nos `15%` direitos).
- **Terminal / Prompt Bar (`OVL-03`)**: largura `58%–70%` centrado horizontalmente, `y: 66%–84%` (sobre o peito/mesa, sempre abaixo do queixo).

---

## 3. Motores & Arquitetura de Performance (Otimizada para CPU Local)

| Camada | Motor / Ferramenta | Função |
|---|---|---|
| **Análise & Transcrição** | `FFmpeg` (`ffprobe`, `silencedetect`, `loudnorm`) + `VoiceStudio Faster-Whisper` (`npm run studio -- video:prep`) | Extrai metadados, silêncios, WAV 16kHz e timestamps por palavra/frase (`prep_manifest.json` + `transcript_whisper.json`). |
| **Overlays 2D/3D Transparentes** | `react-three-fiber` + `threejs` + `HTML/CSS` (Playwright Edge headless D3D11 com fundo `transparent`) | Renderiza **apenas** os segmentos curtos (`2s–5s`) de overlays (cards, terminal, ícones 3D orbitais, setas, legendas) em PNG/WebM com canal alpha (`rgba`). |
| **B-Rolls Full-Screen Motion** | `threejs` + `ogl` (GLSL shaders de partículas/glow) + `react-three-fiber` | Renderiza cutaways completos (`2s–5s`) como quadros de tópicos com câmara móvel, steppers `4-5-6-7`, warp de partículas e carrossel PiP. |
| **Composição Final & Câmera** | `FFmpeg` (`filter_complex`: `trim`, `crop`/`scale` punch-in zooms, `overlay`, `amix` SFX + voz) | Monta tudo diretamente sobre o vídeo original da câmara em velocidade nativa — **sem nunca re-renderizar 10 minutos de vídeo real no browser**. |

> **Por que esta arquitetura é crítica?**  
> Num portátil CPU/GPU integrada (ex.: Intel i5 + R5 M330), re-renderizar vídeo real inteiro dentro do Chromium seria 20× mais lento e perderia qualidade de compressão. Renderizar apenas overlays/B-rolls de `2s–5s` e compor em `FFmpeg` mantém o vídeo do utilizador em nitidez original e torna a edição rápida e reproduzível.

---

## 4. Pipeline Oficial de Edição Talking-Head (5 Etapas)

### Etapa 1 — Ingestão e Preparação (`video:prep`)
O utilizador coloca o vídeo bruto em `workspace/inbox/` (ou fornece o caminho) e executamos:
```powershell
npm run studio -- video:prep --in "workspace/inbox/<video>.mp4" --out-dir "workspace/projects/<slug>/prep"
```
Saídas automáticas em `workspace/projects/<slug>/prep/`:
- `speech_16k.wav` (áudio normalizado `-15 LUFS`, 16kHz mono).
- `transcript_whisper.json` (se VoiceStudio estiver aberto em `http://127.0.0.1:3900` — senão, gera com `--no-transcribe` ou pede abertura do VoiceStudio para timestamps exatos).
- `prep_manifest.json` (`width`, `height`, `fps`, `durationSec`, lista `silences[]`).

### Etapa 2 — Decupagem & Roteiro Visual (Beat Sheet)
A partir de `transcript_whisper.json` e `silences[]`:
1. Remover pausas longas (`> 0.45s`) gerando a lista de segmentos ativos (`keep_segments`).
2. A cada **`3.0s–5.0s`** (ou a cada mudança semântica na frase), mapear um efeito do catálogo [EFFECTS_CATALOG.md](./EFFECTS_CATALOG.md):
   - Escolher a variante (**A: Tech/Neon** ou **B: Editorial Dark**, ou híbrido).
   - Alternar tipos de estímulo (nunca repetir o mesmo efeito 3× seguidas): ex. `Hook Kinetic Text` → `Punch-in 1.12x` → `Side Glass Card` → `Full-Screen Stepper B-Roll` → `Talking Head Limpo (respiro)`.
   - Aplicar **J-Cut** (`0.3s`) na entrada de B-rolls principais: a voz continua fluindo enquanto o B-roll entra sobre a fala.

### Etapa 3 — Renderização Modular de Overlays & B-Rolls (Demo de 10–20s Primeiro!)
- **Regra de Ouro**: editar primeiro um **trecho demo de 10–20 segundos** (idealmente o gancho inicial do vídeo do utilizador).
- Renderizar cada overlay (`transparent: true` em Playwright) ou B-roll (`2s–5s`) em pastas isoladas (`overlays/ovl_01/`, `brolls/bro_01/`) no mesmo `fps` e resolução do vídeo original.

### Etapa 4 — Design Sonoro (SFX + Mixagem de Voz)
- **Voz do apresentador**: normalizar para **`-14` a `-15 LUFS`** (`loudnorm=I=-14:TP=-1.5:LRA=5`), filtro `highpass=f=80` + compressão suave (`acompressor`).
- **SFX obrigatórios** (gerados proceduralmente ou de biblioteca local, misturados `-14 dB` a `-18 dB` abaixo da voz):
  - `whoosh` curto (`0.18s–0.30s`) em transições, slides de cards e entrada de B-rolls.
  - `pop / bloop` seco (`0.08s`) no aparecimento de palavras-chave, badges e ícones.
  - `click / keystroke` suave no terminal `OVL-03` e no avanço de steppers `BRO-03`.
  - `riser + sub-thud` (`0.6s`) antes da revelação principal / clímax.
- **Música de fundo (opcional)**: se incluída, manter em **`-24 dB` a `-28 dB`** (sempre sob a voz, com leve ducking nos silêncios).

### Etapa 5 — Composição FFmpeg + Auditoria Cega (`visual-critic`)
1. Compor o trecho demo (`10–20s`) via `FFmpeg` gerando `demo.mp4` e `demo-sheet.jpg` (`4×3` ou `4×4` quadros).
2. Executar o subagente cego `visual-critic` sobre `demo-sheet.jpg` validando o Checklist da §5.
3. Só após aprovação do `visual-critic` e do utilizador, renderizar o vídeo completo.

---

## 5. Checklist Obrigatório para o Agente Crítico (`visual-critic`)

Antes de aprovar qualquer demo ou vídeo final neste estilo, o crítico cego deve verificar **todos os 8 pontos**:

1. **Rosto e Olhos 100% Livres**: Nenhum overlay, legenda, terminal ou ícone 3D cobre os olhos, nariz ou boca do apresentador em nenhum frame.
2. **Alinhamento & Safe Zones**: Em 9:16 ou 16:9, legendas e cards respeitam margens de segurança (`≥ 6%` das bordas; zona inferior/direita livre de UI em Reels/Shorts).
3. **Contraste e Legibilidade**: Texto branco/néon tem contraste impecável contra o fundo (usar drop shadow ou backdrop translúcido quando sobreposto a roupa clara ou cenário iluminado).
4. **Coerência de Paleta**: O vídeo segue de forma consistente a variante escolhida (A: Tech Neon Dark ou B: Editorial Minimalista Dark) sem mistura caótica de fontes ou cores aleatórias.
5. **Acabamento dos Recortes / Alpha**: Overlays transparentes não apresentam bordas serrilhadas, fundo preto indesejado (halos) nem caixas cortadas no limite do ecrã.
6. **Ritmo Visual (Zero Monotonia, Zero Poluição)**: Há variedade clara entre talking-head limpo, punch-ins, overlays e B-rolls (evitando tanto "20 segundos parados sem nada" como "efeitos empilhados em cima uns dos outros").
7. **Integração de Tipografia & Setas**: Setas apontam exatamente para o card/elemento correto; barras de progresso e steppers têm texto alinhado sem clipping nem overflow.
8. **Qualidade do Enquadramento nos Punch-Ins**: Cortes de zoom (`1.0x → 1.12x–1.18x`) mantêm os olhos do apresentador perto da linha do terço superior (nunca cortam a testa/queixo de forma estranha).

---

## 6. Protocolo de Evolução Contínua (Expandir com Novos Modelos)

Sempre que o utilizador enviar novos links ou vídeos de referência para melhorar este estilo:
1. Registar a nova referência na BD: `npm run studio -- ref:add --style "talking-head-americano" ...`
2. Baixar trecho curto + gerar contact sheet em `workspace/styles/talking-head-americano/frames/`.
3. Catalogar os novos efeitos observados como novas entradas (`OVL-XX`, `BRO-XX`, `CAM-XX`, `SFX-XX`) em `EFFECTS_CATALOG.md`.
4. Atualizar a variante ou criar uma **Variante C / D** neste `GUIA.md` e sincronizar com `.agents/skills/style-talking-head-americano/references/`.
5. Registar a nova versão do guia/skill na BD (`guide:add` + `skill:add`) sem apagar lições nem efeitos anteriores.

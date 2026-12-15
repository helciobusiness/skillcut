---
name: style-talking-head-americano
description: >-
  Edits real talking-head camera footage in the viral American YouTube and
  Reels/Shorts style: automatic silence removal and Whisper word-timestamp prep
  via `video:prep`, rhythmic punch-in zooms, transparent 2D/3D overlays (glass
  cards, orbiting 3D icons, live prompt terminal, kinetic captions), full-screen
  motion-graphics B-rolls, and synchronized SFX composited natively in FFmpeg.
  Supports Variant A (Tech Cyber-Neon Dark), Variant B (Editorial Minimalist
  Dark with white cards and hand-drawn arrows), and incremental expansion as the
  user supplies new reference videos. Use whenever the user wants to edit a real
  video of themselves speaking to camera, add American-style animations/SFX/text
  overlays, or expand the talking-head effects catalog.
---

# Style Skill: Talking-Head Estilo Americano (`style-talking-head-americano`)

Skill modular e expansível para editar **vídeos reais gravados em câmara** (*talking head*) com retenção estilo americano, overlays 2D/3D, B-rolls de Motion Graphics e SFX sincronizados.

- Métricas medidas, paletas HEX, zonas seguras e checklist QA: [GUIA.md](./references/GUIA.md)
- Biblioteca modular de efeitos (`OVL-*`, `BRO-*`, `CAM-*`, `SFX-*`): [EFFECTS_CATALOG.md](./references/EFFECTS_CATALOG.md)

## 1. Escolher a Variante Visual

Confirmar com o utilizador (ou escolher conforme o tema do vídeo):
- **Variante A — Tech / Cyber-Neon Dark**: fundos `#000808`–`#101010`, verde-esmeralda néon `#00E676`/`#10E878`, glassmorphism lateral (`OVL-01`), ícones 3D orbitais (`OVL-02`), barra de terminal live-type (`OVL-03`), stepper `4-5-6-7` (`BRO-03`), warp de partículas (`BRO-04`) e quebra de padrão Pop-Art (`BRO-05`).
- **Variante B — Editorial Minimalista Dark**: vinheta radial `#1E1E1E`→`#080808`, tipografia branca glow (`OVL-04`), acento dourado `#FACC15`, quadros de cards brancos com câmara 2.5D + setas desenhadas à mão (`BRO-01`), PiP flutuante com título gigante atrás (`CAM-02`) e listas cinéticas (`BRO-02`).
- **Modo Híbrido**: combinar o ritmo editorial da Variante B com cards/terminais da Variante A (mantendo apenas 1 cor de acento principal).

## 2. Pipeline Obrigatório (Rápido em CPU Local + Alta Qualidade)

1. **Ingestão & Análise (`video:prep`)**:
   - Pedir ao utilizador o ficheiro de vídeo (ou usar o que estiver em `workspace/inbox/`).
   - Executar:
     ```powershell
     npm run studio -- video:prep --in "<caminho/video.mp4>" --out-dir "workspace/projects/<slug>/prep"
     ```
   - Isto gera `prep_manifest.json` (`width`, `height`, `fps`, `durationSec`, `silences[]`), `speech_16k.wav` (normalizado `-15 LUFS`) e `transcript_whisper.json` (se o VoiceStudio local estiver aberto em `http://127.0.0.1:3900`; caso contrário, usar `--no-transcribe` ou pedir para abrir o VoiceStudio para timestamps exatos).
2. **Decupagem & Beat Sheet**:
   - Planear cortes de silêncio (`> 0.45s` abaixo de `-32 dB`, mantendo micro-respiração `0.08s–0.15s`).
   - Mapear **1 estímulo visual a cada `3.5s–6.0s` (16:9)** ou **`2.0s–3.5s` (9:16)** usando os IDs de [EFFECTS_CATALOG.md](./references/EFFECTS_CATALOG.md), alternando entre talking-head limpo, `CAM-01` punch-in (`1.0x ↔ 1.15x`), overlays (`OVL-*`), B-rolls (`BRO-*`) e `CAM-03` J/L-cuts (`0.3s–0.6s`).
3. **Demo Curta Primeiro (`10–20s`)**:
   - Editar e validar primeiro um trecho de **10–20 segundos** antes de processar o vídeo completo.
4. **Renderização Modular + Composição FFmpeg**:
   - Renderizar **apenas** os segmentos curtos (`2s–5s`) de overlays (`transparent: true` em Playwright Edge D3D11 com `react-three-fiber`/`threejs`/`HTML+CSS`) e B-rolls (`threejs`/`ogl`).
   - Compor tudo diretamente sobre o vídeo original da câmara via `FFmpeg` (`filter_complex`: `trim`, `crop`/`scale` punch-ins, `overlay` alpha, `amix` de voz `-14/-15 LUFS` + SFX `-15` a `-19 dB`).
5. **Auditoria Cega (`visual-critic`)**:
   - Gerar `demo-sheet.jpg` e submeter ao subagente `visual-critic` (cego ao código) para validar os **8 critérios de [GUIA.md §5](./references/GUIA.md)**.

## 3. Erros Proibidos (Regras Críticas)

- **PROIBIDO** re-renderizar um vídeo longo inteiro dentro do Chromium/Playwright — renderizar somente overlays/B-rolls curtos (`2s–5s`) e compor no `FFmpeg` sobre o vídeo nativo.
- **PROIBIDO** cobrir os olhos, nariz ou boca do apresentador com cards, legendas, terminais ou ícones 3D — respeitar sempre a *Zona Sagrada do Rosto* (`GUIA.md §2.3`).
- **PROIBIDO** cortar a testa ou descentrar os olhos durante um `CAM-01` punch-in zoom — ancorar o `crop` na linha dos olhos.
- **PROIBIDO** empilhar múltiplos efeitos simultâneos sem respiro visual ou deixar halos pretos/bordas cortadas em overlays alpha.
- **PROIBIDO** deixar SFX mais altos do que a fala — voz sempre líder em `-14/-15 LUFS`, SFX entre `-14 dB` e `-19 dB` relativos à voz, música opcional entre `-24 dB` e `-28 dB`.
- **PROIBIDO** ignorar safe zones de UI em `9:16` (manter legendas em `y: 66%–78%`, fora dos `20%` inferiores e `15%` direitos).
- **PROIBIDO** escurecer cores em `THREE.ShaderMaterial` — usar `THREE.NoColorSpace` ao passar `CanvasTexture` para shaders customizados.

## 4. Modo Expansão (Adicionar Novos Modelos / Referências)

Quando o utilizador enviar novos vídeos ou links de referência para enriquecer esta Skill:
1. Registar na BD: `npm run studio -- ref:add --style "talking-head-americano" ...`
2. Extrair trecho curto + contact sheet para `workspace/styles/talking-head-americano/frames/`.
3. Acrescentar os novos efeitos com novos IDs (`OVL-XX`, `BRO-XX`, `CAM-XX`, `SFX-XX`) em `workspace/styles/talking-head-americano/EFFECTS_CATALOG.md` (e atualizar a tabela de versões na §5).
4. Se surgir uma nova estética distinta, adicionar nova Variante em `workspace/styles/talking-head-americano/GUIA.md`.
5. Sincronizar ambos para `.agents/skills/style-talking-head-americano/references/` e registar a nova versão na BD (`guide:add` + `skill:add`) mantendo intacto todo o histórico anterior.

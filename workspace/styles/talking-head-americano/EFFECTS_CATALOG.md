# Catálogo Modular de Efeitos — `talking-head-americano`

> **Catálogo Vivo e Expansível (`v1.0`)**: Cada efeito tem um **ID único**, origem de referência, motor recomendado, parâmetros e regras de segurança visual.  
> Sempre que o utilizador enviar novos vídeos/modelos americanos de referência, **adicionar novos IDs ao final da categoria correspondente** sem apagar os existentes.

---

## 1. Overlays sobre o Apresentador (`OVL-*`)

### `OVL-01` — Glassmorphism Info / Skill Card Lateral + Badge Inclinado
- **Origem**: Ref 1 (`W7E7Ln0z6aY`, frames 10–11).
- **Descrição**: Cartão escuro translúcido (`rgba(14, 20, 17, 0.90)`, borda `1px solid rgba(16,232,120,0.28)`, `border-radius: 16px`) que desliza no terço direito enquanto o apresentador fica no terço esquerdo. Inclui ícone de ficheiro, tag `• SKILL`, título bold, barra de progresso animada verde `#10E878`, badge inclinado (`rotate(6deg)`) no canto superior direito (`de graça`, `#10E878`) e pills riscadas em vermelho (`#EF4444`) abaixo.
- **Motor**: `HTML/CSS` + `react-three-fiber` (Playwright alpha `transparent`) → `FFmpeg overlay`.
- **Duração típica**: `3.0s – 5.5s`.
- **SFX**: `SFX-01` (whoosh na entrada) + `SFX-02` (pop no badge) + `SFX-03` (click nas barras/pills).

### `OVL-02` — Ícones 3D em Órbita ao Redor do Apresentador
- **Origem**: Ref 1 (`W7E7Ln0z6aY`, frame 2).
- **Descrição**: Anel orbital elíptico fino em verde néon envolvendo o tronco/ombros do apresentador, com `3` a `4` cards quadrados arredondados 3D escuros (`#0D1512`) com ícones luminosos (`Play`, `Waveform`, `Tesoura`, `Claquete` ou ícones do tema) a flutuar em profundidade (`scale` + `z-index` subtil).
- **Motor**: `threejs` / `react-three-fiber` (canvas transparente com `RoundedBox` + emissive neon) → `FFmpeg overlay`.
- **Duração típica**: `2.5s – 4.0s`.
- **Regra de segurança**: Órbita posicionada na altura do peito/mãos (`y: 45%–82%`), **nunca** a cruzar os olhos/boca.
- **SFX**: `SFX-01` (whoosh orbital) + `SFX-02` (pops escalonados `0.12s` entre ícones).

### `OVL-03` — Barra de Terminal / Prompt Animado (Typewriter Live)
- **Origem**: Ref 1 (`W7E7Ln0z6aY`, frame 7).
- **Descrição**: Caixa escura estilo CLI/prompt no terço inferior (`y: 66%–84%`, largura `62%`), com mini cabeçalho à esquerda (`Nome da Ferramenta`) + indicador verde pulsante à direita (`• UM ÚNICO PROMPT`), e texto monoespaçado a ser digitado ao vivo com cursor retangular branco (`> edita meu vídeo inteiro█`).
- **Motor**: `HTML/CSS` (Playwright alpha) → `FFmpeg overlay`.
- **Duração típica**: `2.5s – 4.5s`.
- **SFX**: `SFX-03` (teclas rápidas sincronizadas ao ritmo da digitação).

### `OVL-04` — Legendas Dinâmicas & Palavras-Chave Cinéticas (Highlight / Glow)
- **Origem**: Ref 1 (`W7E7Ln0z6aY`), Ref 2 (`txq3ej5Cf1Q`), Ref 3 (`vOSgyRv-FE8`, frames 1 e 10).
- **Descrição**: Dois sub-modos sincronizados ao `transcript_whisper.json`:
  - **Sub-modo A (Clean Creator Subtitle)**: 2–4 palavras por bloco, fonte sans-serif Bold branca com leve sombra, destaque colorido (`#10E878` ou `#FACC15`) na palavra ativa.
  - **Sub-modo B (Keyword Punch — Ref 3)**: palavra-chave isolada em MAIÚSCULAS brancas com glow suave e entrada com micro *motion-blur* (`CONCEITO,`, `NESSE VÍDEO`) ancorada ao lado ou abaixo do rosto.
- **Motor**: `HTML/CSS` alpha ou `FFmpeg ASS` estilizado.
- **Regra de segurança**: Máximo `3–5` palavras por linha; manter sempre fora da zona dos olhos/boca e respeitar safe zones 9:16.
- **SFX**: `SFX-02` (pop suave) apenas nas palavras de ênfase (não em cada palavra comum).

---

## 2. B-Rolls Full-Screen de Motion Graphics (`BRO-*`)

### `BRO-01` — Quadro de Tópicos 2.5D com Câmara Dinâmica + Setas Desenhadas à Mão
- **Origem**: Ref 3 (`vOSgyRv-FE8`, frames 5–8).
- **Descrição**: Fundo de vinheta escura (`#1C1C1C` → `#080808`), título principal em branco bold no topo (`7 TÉCNICAS`), grelha de cards brancos arredondados (`#FFFFFF`) com texto preto bold (`#111111`). A câmara começa aberta mostrando todos os cards e depois faz **zoom + pan suave** até ao card ativo, enquanto uma **seta branca desenhada à mão** se desenha a apontar para o item falado.
- **Motor**: `react-three-fiber` ou `Three.js` câmara 2.5D + SVG `stroke-dashoffset`.
- **Duração típica**: `3.0s – 6.0s` (ou reaproveitado ao longo do vídeo para marcar capítulos).
- **SFX**: `SFX-01` (whoosh de câmara) + `SFX-02` (pop do card) + `SFX-05` (risco suave de caneta/giz na seta).

### `BRO-02` — Tipografia Cinética Minimalista com Glow & Partículas em Fundo Escuro
- **Origem**: Ref 3 (`vOSgyRv-FE8`, frames 11–12) + Ref 1 (frame 12).
- **Descrição**: Lista vertical ou frase central sobre fundo escuro com vinheta radial e partículas subtis a flutuar. Palavras surgem em sequência com desfoque → foco nítido (`blur(8px) → blur(0)`), texto anterior escurece para `45%` enquanto o termo atual brilha a `100%` (branco ou dourado `#FACC15`).
- **Motor**: `HTML/CSS` + `ogl` / `Three.js` partículas leves.
- **Duração típica**: `2.0s – 4.0s`.
- **SFX**: `SFX-04` (sub-riser subtil) + `SFX-02` (pop suave a cada item).

### `BRO-03` — Stepper / Timeline Neon Sequencial (`4 — 5 — 6 — 7`)
- **Origem**: Ref 1 (`W7E7Ln0z6aY`, frames 1 e 8).
- **Descrição**: Sequência horizontal de módulos/números em quadrados escuros metálicos ligados por linha fina sobre grelha escura `#050908`. O passo ativo recebe borda + bloom esmeralda (`#00E676`) com *pulse* suave, enquanto o passo seguinte ou bloqueado surge contornado a vermelho/tracejado. Também inclui variação **Timeline de Edição Neon** com faixas `V1–V4` / `A1–A2` e playhead branco em movimento.
- **Motor**: `threejs` + `ogl` (bloom GLSL em 2 camadas) ou `react-three-fiber`.
- **Duração típica**: `2.0s – 3.5s`.
- **SFX**: `SFX-03` (tick mecânico por passo) + `SFX-04` (impacto no passo destacado).

### `BRO-04` — Transição Warp de Partículas + Viewfinder Neon
- **Origem**: Ref 1 (`W7E7Ln0z6aY`, frame 3).
- **Descrição**: Explosão radial de centenas de linhas/partículas luminosas (verde-esmeralda `#00E676` ou cor da marca) a acelerar do centro para as bordas, emoldurada por 4 cantoneiras finas de visor de câmara (`[ ]`). Ideal como ponte rápida entre blocos ou antes de um clímax.
- **Motor**: `threejs` / `ogl` (instanced streaks / GLSL shader).
- **Duração típica**: `0.6s – 1.2s`.
- **SFX**: `SFX-01` (whoosh intenso) + `SFX-04` (riser → impact).

### `BRO-05` — Pattern Interrupt Pop-Art / Comic (Quebra de Padrão)
- **Origem**: Ref 1 (`W7E7Ln0z6aY`, frame 6).
- **Descrição**: Corte inesperado de `1.2s–2.2s` para estética de banda desenhada vibrante (fundo amarelo halftone `#FFE600`, magenta `#FF0080`, ciano `#00C8FF`, contornos pretos espessos e faixa branca inclinada com texto bold `QUALQUER ESTILO`). Quebra a habituação visual em pontos de viragem do argumento.
- **Motor**: `Canvas 2D` / `SVG` / `HTML+CSS` em Playwright.
- **Duração típica**: `1.2s – 2.2s` (usar no máximo 1–2× por vídeo para manter o fator surpresa).
- **SFX**: `SFX-02` (pop estalado) + `SFX-04` (hit energético).

---

## 3. Movimentos de Câmara & Enquadramento (`CAM-*`)

### `CAM-01` — Punch-In Zoom Rítmico (`1.00x → 1.12x–1.18x`)
- **Origem**: Ref 1, Ref 2 (`txq3ej5Cf1Q`), Ref 3 (`vOSgyRv-FE8`, frames 9–10).
- **Descrição**: Corte seco ou micro-rampa de `10%–18%` de aproximação no apresentador no momento de uma frase forte, mantendo os olhos no eixo superior. Alternar `1.00x` (plano médio) ↔ `1.15x` (plano próximo) a cada mudança de ideia ou corte de silêncio para mascarar *jump cuts*.
- **Motor**: `FFmpeg` (`scale` + `crop` ancorado no rosto, sem perda de qualidade em fonte 4K/1080p).

### `CAM-02` — Enquadramento PiP Flutuante + Título Gigante Atrás / Carrossel 3D
- **Origem**: Ref 3 (`vOSgyRv-FE8`, frames 2–4).
- **Descrição**: O vídeo do apresentador (ou clipe de exemplo) encolhe suavemente para uma janela de cantos arredondados (`border-radius: 18px`, sombra projetada) flutuando sobre fundo escuro com vinheta, enquanto um **título gigante em branco** fica parcialmente por trás da borda superior do vídeo (`SEM GRAÇA`), ou um **badge dourado** surge ao lado (`VÍDEO DE VENDAS`), ou 3 janelas formam um carrossel horizontal com profundidade.
- **Motor**: `FFmpeg` (máscara arredondada + `scale` + `overlay`) combinado com camada de fundo renderizada em `HTML/CSS` / `Three.js`.
- **Duração típica**: `2.5s – 5.0s`.

### `CAM-03` — J-Cut & L-Cut (Transição Assíncrona de Áudio/Imagem)
- **Origem**: Ref 5 (`e2Fykz51Nxg`) & Ref 3 (`vOSgyRv-FE8`).
- **Descrição**:
  - **J-Cut**: o áudio da próxima frase/cena entra **`0.3s – 0.6s`** antes do corte visual.
  - **L-Cut**: o áudio da cena atual continua **`0.3s – 0.6s`** sobre o início do B-roll seguinte.
- **Motor**: `FFmpeg` (`trim`/`atrim` desfasados no `filter_complex`).

---

## 4. Biblioteca de Efeitos Sonoros (`SFX-*`)

| ID | Efeito | Duração | Nível Alvo (rel. à voz) | Quando Usar |
|---|---|---|---|---|
| `SFX-01` | **Whoosh** (vento filtrado suave/médio) | `0.18s – 0.35s` | `-16 dB` | Entrada/saída de cards (`OVL-01`), pan de câmara (`BRO-01`), warp (`BRO-04`). |
| `SFX-02` | **Pop / Bloop** (senoidal pitch-up curto) | `0.06s – 0.12s` | `-15 dB` | Badges, palavras-chave cinéticas (`OVL-04`), ícones orbitais (`OVL-02`). |
| `SFX-03` | **Click / Keystroke** (transiente percussivo) | `0.03s – 0.06s` | `-18 dB` | Digitação no terminal (`OVL-03`), avanço de números no stepper (`BRO-03`). |
| `SFX-04` | **Riser + Sub-Thud** (rampa ascendente + grave 55–80Hz) | `0.50s – 1.00s` | `-14 dB` | Revelações de capítulos, transição para clímax, pattern interrupt (`BRO-05`). |
| `SFX-05` | **Scribble / Pen Stroke** (ruído filtrado suave) | `0.25s – 0.45s` | `-19 dB` | Animação das setas desenhadas à mão (`BRO-01`). |

---

## 5. Registo de Expansões Futuras (Template)

> Quando o utilizador enviar novos vídeos de referência para aumentar a base desta Skill, acrescentar os novos efeitos nas secções 1–4 acima e registar uma linha nesta tabela:

| Versão | Data | Referência(s) Adicionada(s) | Novos Efeitos Catalogados |
|---|---|---|---|
| `v1.0` | `2026-12-15` | `W7E7Ln0z6aY`, `txq3ej5Cf1Q`, `vOSgyRv-FE8`, `8HGcITB5-2Q`, `e2Fykz51Nxg` | `OVL-01..04`, `BRO-01..05`, `CAM-01..03`, `SFX-01..05` |

# GUIA DE ESTILO — Psicologia Ilustrada (`deep-primate-psychology`)

> Engenharia reversa quadro a quadro realizada sobre 3 vídeos virais do canal **Deep Primate** (`2.87M`, `1.39M` e `2.42M` visualizações):
> - Ref 1: `https://youtu.be/Zf3swklBNDA` (*Psychology of Intelligence*, `865s`)
> - Ref 2: `https://youtu.be/wN46orVbGn8` (*The Psychology of Men Who Never Grow Up*, `593s`)
> - Ref 3: `https://youtu.be/3NGL3K6_iEk` (*The Psychology of People Who Want to Do Everything*, `905s`)

---

## 1. Essência do Estilo & Duas Variantes Irmãs

Este estilo combina **narração psicológica em 2ª pessoa** (intimista, ritmo contínuo e empático) com **ilustrações editoriais 2D/2.5D** cheias de metáforas visuais (cérebros rotulados, balanças, caminhos, âncoras, espelhos, relógios) e **legendas karaokê palavra-a-palavra** na base inferior.

O estudo das 3 referências revelou **2 variantes estéticas oficiais** que partilham a mesma estrutura narrativa, áudio e legendas:

| Variante | Referências | Visual & Personagem | Ritmo de Troca Medido |
| :--- | :--- | :--- | :--- |
| **Variante A — Cartoon Editorial Colorido** | Ref 1 & Ref 2 | Ilustração 2D limpa com contorno preto firme (`3–4px`), preenchimento flat/cel-shaded suave, fundos pastel codificados por emoção e protagonista humano expressivo recorrente (olhos grandes, cabelo espetado, gestos claros). | **1 cena a cada `3.75s`** (`28` cortes em `105s`; faixa `2.5s–5.0s`) |
| **Variante B — Caderno Minimalista (Lápis & Aquarela)** | Ref 3 | Fundo de papel creme texturizado constante (`#F0F0E0` / `#F8F0E8`), boneco minimalista sem rosto (tom areia/barro `#D9C2A3` sombreado a lápis grafite `#4A4640`) e apenas 1–2 cores simbólicas por plano (dourado `#E9B84A`, terracota `#E07B39`). | **1 troca a cada `6.18s`** (`17` cross-dissolves em `105s`; faixa `4.5s–7.0s`) |

---

## 2. Arquitetura Multi-Engine 3D / 2.5D Recomendada

- **Motor Principal**: `threejs` (palco 2.5D com planos ilustrados em camadas de profundidade, câmara ortográfica/perspetiva suave para Ken Burns + parallax, materiais `MeshToonMaterial` + outline para a Variante B em 3D real, e partículas/brilhos sutis como auras douradas ou lâmpadas).
- **Motores Secundários / Combinados**:
  - `react-three-fiber` — overlays declarativos de legendas karaokê palavra-a-palavra sincronizadas via `.vtt`, diagramas tipográficos e cartões de capítulo.
  - `ogl` (ou shaders GLSL em Three.js) — pós-processamento leve de **textura de papel/grão animado** (`paper grain`) e vinheta editorial subtil.
- **Camada Híbrida Opcional (`image-generator` / Nano Banana)**:
  - Para **Variante A** (muitos cenários editoriais e metáforas detalhadas) e **Variante B** (traço orgânico de lápis/aquarela), gerar ilustrações consistentes guiadas por uma **Ficha de Personagem fixa** (1 imagem por batida de `3.5s–6.0s`) e compô-las dentro do palco 2.5D `Three.js` + `FFmpeg` (com movimento Ken Burns `3%–6%`, micro-parallax, brilhos animados e cross-dissolves `0.35s–0.55s`).

---

## 3. Métricas Medidas nas Referências

### 3.1 Formato, Resolução & Câmara
- **Proporção nativa (YouTube longo)**: `16:9` (`1920x1080` ou `2560x1428` @ `30 fps`).
- **Adaptação Shorts/Reels (`9:16` · `1080x1920`)**: manter sujeito e metáfora visual dentro dos `60%` centrais horizontais, com legenda na safe zone (`bottom >= 380px`).
- **Movimento de câmara (nunca imagem morta)**:
  - Zoom lento contínuo (*Ken Burns*): `1.00x → 1.05x` (ou `1.05x → 1.00x`) ao longo dos `3.5s–6.0s` de cada ilustração.
  - Micro-pan horizontal/vertical de `1%–3%` na direção do olhar ou movimento do personagem.
  - Transições entre ilustrações: **cross-dissolve suave** (`0.35s–0.45s` na Variante A; `0.50s–0.65s` na Variante B).
  - Enquadramento: plano médio (personagem na secretária/quarto/cenário) alternado com planos conceituais isolados (metáfora sobre fundo limpo sem cenário).

### 3.2 Paleta de Cores Real (HEX Medidos nos Pixels)

#### Variante A — Cartoon Editorial Colorido (codificada por estado emocional)
- **Calma / Explicação / Início**: Azul-menta `#A8D8E0` · `#A8E0E8`
- **Tensão / Alerta / Esforço / Estudo**: Amarelo-creme `#F8E088` · `#F8E890` · `#F0E8A8`
- **Reflexão / Diagrama Científico / Neutralidade**: Cinza-papel `#D8D0C0` · `#E8E8E4` · `#C0C0C0`
- **Estagnação / Rotina**: Verde-oliva suave `#789860` · `#93C7B8`
- **Quente / Casa / Madeira / Pele**: `#E8D8B8` · `#D8A880` · `#B08050`
- **Contorno (Lineart)**: Preto carvão `#181818` (`3–4px` em 1080p)

#### Variante B — Caderno Minimalista (Lápis & Aquarela)
- **Papel de fundo (constante)**: Creme quente `#F0F0E0` · `#F8F0E8` · `#F8F8E8`
- **Traço de lápis & sombras**: Grafite `#4A4640` · Cinza-azulado `#98A8A8`
- **Personagem minimalista (manequim sem rosto)**: Areia/barro `#D9C2A3` (sombra `#BFA382`)
- **Acento Propósito / Ideia / Clareza**: Dourado luminoso `#E9B84A` (halo suave)
- **Acento Emoção / Objeto-chave**: Terracota `#E07B39` ou Verde-musgo `#7C986B`

### 3.3 Tipografia, Diagramas & Legendas Karaokê
- **Legenda inferior (assinatura do estilo)**:
  - Posição: centrada em `y = 88%–93%` (16:9) ou `bottom = 390px` (9:16).
  - Blocos curtos de **3 a 6 palavras** por linha única.
  - Fonte: Sans-serif Heavy / Black (ex.: `Montserrat Black`, `Impact`, `Poppins ExtraBold`), branco `#FFFFFF` com contorno preto grosso (`4–6px`) e sombra projetada subtil.
  - **Destaque Karaokê palavra-a-palavra**: a palavra pronunciada naquele exato instante muda para **Amarelo vivo `#FFE600`** (Variante A tipo Ref 1) ou **Verde-lima néon `#39FF14` / `#2EE62E`** (Variante A Ref 2 e Variante B Ref 3), opcionalmente com escala `1.05x`.
- **Títulos / Rótulos dentro da ilustração** (ex.: `SCREEN TIME HABITS`, `RECOGNITION vs REMEMBERING`, `RESPONSIBILITY`):
  - Posicionar **exclusivamente no terço superior (`top 6%–18%`)** ou dentro de balões/objetos no centro — **NUNCA nos 16% inferiores** (onde ficam as legendas).

### 3.4 Estrutura do Roteiro Viral & Áudio (Medidos na Ref 1)
- **Cadência de Narração**: **`~185–195 WPM`** (medido: `191 palavras` nos primeiros `60s` da Ref 1). Frases curtas (`7–14` palavras), pausas curtas (`250–450ms`) entre ideias.
- **Loudness & Mixagem**:
  - Integrado: **`-15.0 LUFS`** (medido: `-15.1 LUFS`), faixa dinâmica controlada (**`LRA 3.0 LU`**).
  - Voz clonada/neural seca e clara em 1º plano (`vs-<sua-voz>` ou `duarte-pt`/`antonio-br`).
  - Música ambiente lo-fi / piano minimalista extremamente discreta (`-24 dB` a `-28 dB` abaixo da voz) + SFX suaves ocasionais (whoosh de virar página, pop subtil em surgimento de ícone, tique-taque).
- **Fórmula do Gancho (0s – 35s)**:
  1. **0s – 18s (Espelho Relacionável em 2ª Pessoa)**: *"Já alguma vez... / Imagina isto..."* — descreve um micro-hábito universal em 4–6 cenas rápidas de `~3s` cada.
  2. **18s – 35s (Quebra de Crença / Diagnóstico)**: *"Aqui está a parte estranha: o problema não é [crença comum]..."* — recontextualiza o comportamento com um mecanismo psicológico claro.
  3. **35s+ (Metáforas Visuais & Ciclos)**: cada conceito abstrato vira um objeto físico concreto (balança, âncora, 5 portas, espelho, emaranhado de fios, cérebro rotulado).

---

## 4. Armadilhas Reais a Evitar (Observadas nas Referências)

1. **Colisão texto-da-cena × legenda** *(defeito real visto na Ref 2)*: rótulos no rodapé da ilustração ficam por trás da legenda karaokê e tornam ambos ilegíveis. **Regra**: manter os **16% inferiores livres** de qualquer texto desenhado na arte.
2. **Inconsistência do protagonista**: mudar cor de roupa, cabelo ou proporções do personagem sem motivo narrativo quebra a imersão. **Regra**: travar uma Ficha de Personagem única por vídeo.
3. **Imagem congelada > 6 segundos**: ilustrações completamente paradas matam a retenção. **Regra**: aplicar sempre Ken Burns contínuo (`3%–6%`) e nunca exceder `5.0s` (Variante A) ou `7.0s` (Variante B) sem troca de plano ou novo elemento animado.
4. **Marcas d'água / estrelas de IA nos cantos** *(defeito real visto na Ref 1)*: inspecionar os 4 cantos de cada frame; zero marcas d'água toleradas.
5. **Excesso de texto em diagramas**: no máximo 2–4 rótulos curtos por diagrama para leitura instantânea dentro dos `3.75s` da cena.

---

## 5. Checklist de Conferência Visual (Para o `visual-critic`)

- [ ] A variante escolhida (**A: Cartoon Editorial** ou **B: Caderno Minimalista**) mantém paleta HEX e estilo de traço 100% consistentes do 1º ao último quadro?
- [ ] O protagonista respeita exatamente a Ficha de Personagem em todos os planos?
- [ ] Existe movimento contínuo (Ken Burns / parallax / brilho) e nenhuma cena estática excede `5.0s` (Var. A) ou `7.0s` (Var. B)?
- [ ] As transições usam cross-dissolve suave (`0.35s–0.60s`) sem cortes secos bruscos indesejados?
- [ ] A legenda karaokê destaca a palavra ativa (`#FFE600` ou `#39FF14`) com contorno preto legível e **zero colisão** com textos desenhados na ilustração (16% inferiores livres)?
- [ ] Zero marcas d'água, artefatos ou cortes estranhos nas bordas dos 4 cantos?
- [ ] O roteiro abre em 2ª pessoa relacionável (0–18s), faz a virada psicológica (18–35s) e traduz cada conceito numa metáfora visual clara?
- [ ] O áudio final está normalizado próximo de `-15 LUFS` com voz perfeitamente limpa acima do fundo?

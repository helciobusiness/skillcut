# GUIA DE ESTILO — Stickman Animado IK (`alan-becker-stickman`)

> Engenharia reversa quadro a quadro realizada sobre **6 vídeos virais** do canal **Alan Becker** (`27M` a `213M` visualizações, `1920×1080`, **`24 fps`**):
> - Ref 1: `https://youtu.be/KoB2cqmYZNg` (*Animation vs. Addiction*, `688s`, `30.6M` views)
> - Ref 2: `https://youtu.be/EFmxPMdBqmU` (*Animation vs. Coding*, `567s`, `27.1M` views)
> - Ref 3: `https://youtu.be/VEJWE6cpqw0` (*Animation vs. Geometry*, `542s`, `35.0M` views)
> - Ref 4: `https://youtu.be/ErMSHiQRnc8` (*Animation vs. Physics*, `968s`, `50.9M` views)
> - Ref 5: `https://youtu.be/q4dANhP7BVg` (*Parkour — Animation vs. Minecraft Shorts Ep. 22*, `1035s`, `213.4M` views)
> - Ref 6: `https://youtu.be/mlLl8eFJgkU` (*Blue's New Superpower — #TeamTrees*, `171s`, `56.8M` views)

---

## 1. Essência do Estilo & Duas Variantes Oficiais (100% em Código)

A assinatura visual é **storytelling físico expressivo** protagonizado por **stickmen coloridos sem rosto**, articulados com **Cinemática Inversa (IK)** e **espinha curvável**, onde **a postura corporal substitui completamente as expressões faciais** (antecipação antes de saltar, recuo ao ver um erro, inclinação de curiosidade, agarrar linhas/objetos reais).

| Variante | Referências | Cenário & Estética | Câmara & Ritmo Medidos |
| :--- | :--- | :--- | :--- |
| **Variante A — Stickman vs. Código / Geometria / Física / Hábitos** | Refs 1, 2, 3 e 4 | Fundo **preto absoluto `#000000`**, código com *syntax highlighting* ao vivo, linhas vetoriais brancas, equações/física interativa e explosões de **bloom/glow dourado ou néon**. | Planos contínuos dinâmicos (`4s–12s`) com *punch-in* em reações (`TypeError`, descoberta de `φ = 1.618`) e picos visuais a cada ~`5s` em clímax. |
| **Variante B — Stickman vs. Mundo de Blocos / Voxel** | Refs 5 e 6 | Céu azul luminoso (`#98D8F8`), plataformas em **blocos pixel art 16×16** (`NearestFilter`, sem blur), portais/beacons/partículas, cronómetros pixel e saltos parabólicos de parkour. | Planos laterais 2.5D/3D em acompanhamento (*tracking pan*) da corrida/salto + *zoom-in* em cronómetros e metas. |

---

## 2. Arquitetura Multi-Engine 3D / 2.5D (Custo Zero Externo)

- **Motor Principal**: `threejs`
  - **Variante A**: Palco 2.5D/3D em fundo `#000000` com `CanvasTexture` (`THREE.NoColorSpace` em shaders customizados para cores vivas exatas) ou geometria vetorial `TubeGeometry` / `Line2` + pós-processamento de brilho (`UnrealBloomPass` ou shader aditivo de halo dourado/raios).
  - **Variante B**: Mundo Voxel em `THREE.InstancedMesh` (blocos 1×1×1) com texturas 16×16 procedurais (`magFilter = THREE.NearestFilter`, `minFilter = THREE.NearestFilter`) + sistema de partículas 3D + stickmen articulados renderizados com silhueta limpa em 2D/3D sincronizada à física das plataformas.
- **Motores Secundários / Combinados**:
  - `ogl` (ou shaders GLSL em Three.js) — bloom anamórfico dourado, lens-flares radiais e ondas de choque em impactos (como os Quadros 4–5 da `ref03_geometry_sheet.jpg`).
  - `react-three-fiber` — opcional para composições modulares com overlays de terminal/código/HUD.
- **Framerate obrigatório**: **`24 fps`** (cadência cinematográfica exata das 6 referências — dá peso e organicidade à animação).
- **Formato**: `16:9` (`1280×720` ou `1920×1080` para YouTube) ou `9:16` (`1080×1920` para Shorts/Reels/TikTok, enquadrando o stickman + elemento interativo no centro).

---

## 3. Anatomia & Rig IK Obrigatório do Stickman

Para nunca parecer um boneco "duro/robótico":
1. **Proporções medidas** (altura total `H = 1.0`):
   - **Cabeça**: círculo de raio `~0.11 H` (oco/anel de traço `~0.035 H` para o protagonista Laranja `#F87000`; sólido preenchido para Amarelo `#F8C800`, Verde `#58C820`, Azul `#38B6FF`, Vermelho `#E02020`, Roxo `#9320C8`).
   - **Espessura dos membros e tronco**: uniforme (`~0.042 H` a `0.048 H`), extremidades arredondadas (`lineCap = 'round'`, `lineJoin = 'round'`).
   - **Espinha (Quadril → Ombros)**: curva quadrática Bézier controlável (`spineBend`), nunca reta rígida! Inclinar para frente ao correr/investigar, arquear para trás no susto/alegria.
   - **Braços (Ombro → Cotovelo → Mão)** e **Pernas (Quadril → Joelho → Pé)**: resolvidos por **2-Bone Analytical IK** (lei dos cossenos) a partir dos alvos `(handTarget, footTarget)`.
2. **Princípios de Animação Obrigatórios (12 Principles)**:
   - **Antecipação (`0.12s–0.20s`)**: antes de saltar ou arremessar, agachar o quadril para baixo dobrando joelhos.
   - **Arcos & Física Real**: saltos seguem parábola gravitacional `y(t) = v0*t - 0.5*g*t²`; aterragem tem amortecimento (*squash* nos joelhos por `0.12s`).
   - **Contacto físico 100% exato**: pés assentam **exatamente** no topo da linha/bloco/chão (erro `= 0px`); mãos seguram o portátil, a linha ou a borda do bloco no ponto geométrico exato (zero folga ou flutuação).

---

## 4. Paleta de Cores Real (HEX Medidos nos Pixels)

### Variante A — Stickman vs. Código / Geometria / Física (`#000000`)
- **Fundo absoluto**: `#000000`
- **Stickman Laranja (cabeça vazada)**: `#F87000` / `#F86800`
- **Stickman Amarelo (cabeça sólida)**: `#F8C000` / `#F8C800` / `#F8D000`
- **Portátil / Props neutros**: `#C8C8C8` (tampa/teclado), `#E5E7EB` (tela)
- **Syntax Highlighting (Terminal/Código)**:
  - Variáveis: `#7DD3FC` (azul-ciano claro)
  - Strings: `#E89B7C` (salmão/coral)
  - Funções / Parênteses: `#F8D048` (amarelo claro)
  - Operadores / Output: `#FFFFFF` (branco puro)
  - Erro (`TypeError` / Exception): destaque fundo `#700800` / `#380000` + texto `#E87868`
- **Geometria & Bloom Dourado (Clímax)**:
  - Linhas & símbolos (`φ`, `√3`, vetores): `#FFFFFF` (`2–3px`)
  - Halo / Explosão dourada: `#FFFFFF` (núcleo) → `#F8D000` → `#B08000` → `#986800`

### Variante B — Stickman vs. Mundo de Blocos / Voxel
- **Céu claro**: `#98D8F8` · `#A8E0F8` · `#B0E0F8`
- **Elenco de Stickmen**: Laranja `#F87000`, Verde `#58C820`, Ciano `#38B6FF`, Amarelo `#F8C800`, Vermelho `#E02020`, Roxo `#9320C8`
- **Blocos Voxel (`16×16 NearestFilter`)**: Relva `#5CA832` / `#468A24`, Terra `#7D5636` / `#614126`, Obsidiana `#1A1025`, Portal `#A855F7`, Beacon `#4EF5E8`
- **Placas / Cronómetro**: Fundo `#181818` + fonte pixel monoespaçada `#FFFFFF`

---

## 5. Áudio, SFX & Narração Opcional

- **Assinatura original do Alan Becker**: **sem diálogo falado** — a história é 100% contada por **atuação física + SFX precisos sincronizados ao frame** (clique de tecla em cada letra digitada, *buzz* grave em `TypeError`, *whoosh* no salto, *thud* na aterragem, brilho harmónico crescente no bloom dourado, *pop* em blocos) + trilha rítmica subtil.
- **Modo Educativo Narrado (opcional para Shorts/Reels do utilizador)**: pode combinar os SFX sincronizados com a **voz clonada** (`vs-<sua-voz>`) ou neural (`duarte-pt`) narrando o conceito enquanto o stickman executa a cena (`-15 LUFS`, SFX a `-10` a `-14 dB` abaixo da voz).

---

## 6. Armadilhas Críticas a Evitar

1. **Pés a atravessar ou flutuar sobre o chão/blocos**: calcular sempre a coordenada exata `groundY` da superfície e travar `footTarget.y = groundY` durante apoio/caminhada.
2. **Mão separada do objeto que segura** (portátil, linha, bloco): vincular a posição do objeto ao `handTarget` (ou vice-versa) no mesmo sistema de coordenadas.
3. **Boneco robótico/rígido**: nunca mover o stickman como um sprite estático a deslizar — usar sempre o solver **2-Bone IK** com ciclo de passos, flexão de joelhos e curvatura de espinha (`spineBend`).
4. **Textura voxel borrada**: na Variante B, usar obrigatoriamente `NearestFilter` (pixels nítidos), nunca `LinearFilter`.
5. **Cores lavadas/escurecidas em ShaderMaterial**: usar `THREE.NoColorSpace` ao passar `CanvasTexture` 2D para shaders customizados.
6. **Excesso de elementos ou texto sobre o stickman**: manter espaço negativo generoso (na Variante A, `#000000` domina `> 75%` do ecrã para máximo impacto visual!).

---

## 7. Checklist de Conferência Visual (Para o `visual-critic`)

- [ ] A taxa de quadros está a **`24 fps`** e o movimento mostra poses orgânicas (espinha curvada, antecipação, arcos de salto) sem rigidez robótica?
- [ ] Todos os pés mantêm contacto exato (`0px` de erro) com a linha/chão/bloco quando apoiados (zero flutuação, zero clipping)?
- [ ] Todas as mãos encostam exatamente nos objetos que seguram/digitam/puxam (portátil, linha geométrica, borda de bloco)?
- [ ] Na **Variante A**, o fundo é `#000000` puro, o código/equação é 100% legível com *syntax highlighting* nítido e o bloom/glow destaca o clímax sem ofuscar o stickman?
- [ ] Na **Variante B**, os blocos voxel têm pixels nítidos (`NearestFilter`, zero blur) e o céu/paleta respeitam `#98D8F8` + cores vivas dos stickmen?
- [ ] A câmara acompanha a ação com *zoom/punch-in* intencional em momentos de reação (erro, descoberta, salto) sem cortar o stickman nas bordas?
- [ ] Se houver legendas/HUD (modo narrado), nunca tapam o stickman nem o código/equação principal?

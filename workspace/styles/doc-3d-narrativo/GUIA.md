# GUIA DE ESTILO — Documentário 3D Narrativo (`doc-3d-narrativo`)

## 1. Resumo do Estilo & Motor 3D

- **Conceito**: Explainer/documentário curto em 3D (estilo *Veritasium / Zack D. Films / Kurzgesagt 3D*) com visualização em corte transparente (*cutaway*), iluminação cinematográfica de alto contraste, movimentos de câmara suaves e cartões/rótulos informativos minimalistas.
- **Motor Principal**: `threejs` (controlo fino de geometria procedural, materiais PBR/glass, câmaras keyframed e render determinístico frame a frame).
- **Motor Secundário / Opcional**: `react-three-fiber` (para projetos futuros com overlays React/Remotion).
- **Formato Padrão**: `9:16` Vertical (`1080x1920`, `30 fps`, demo curta `15s` = `450 frames`).

## 2. Métricas Medidas & Parâmetros Técnicos

- **Ritmo de Planos / Novidade Visual**: Mudança clara de enquadramento ou elemento visual novo a cada **2.0s a 4.0s** (mínimo 4 planos distintos numa demo de 15s).
- **Gancho (Hook)**: Primeiros **0.0s – 3.5s** devem apresentar movimento imediato (nunca tela estática no segundo 0) e tensão visual clara.
- **Câmara**:
  - `FOV`: `38°` a `46°` (evitar distorção excessiva de grande angular).
  - Transições suaves (`cubic-in-out` / `smoothstep`) com variação real entre plano geral, dolly-in, close-up lateral e pull-back heroico.
- **Paleta de Cores (HEX)**:
  - Fundo / Céu noturno estúdio: `#090E1A` → `#121C30` (gradiente sutil com névoa exponencial `#0B1222`).
  - Arquitetura / Estrutura primária: `#CBD5E1` (aço claro) e `#1E293B` (estruturas escuras).
  - Destaque Herói (objeto principal): `#F5B731` (ouro metálico PBR, `metalness: 0.85, roughness: 0.22`).
  - Acento Perigo / Força Externa: `#FF4D4F` (vermelho coral emissivo).
  - Acento Estabilidade / Tecnologia: `#38BDF8` (ciano luminoso).
  - Texto principal: `#FFFFFF` com sombra suave `rgba(0,0,0,0.75)` e destaque `#FACC15`.
- **Iluminação (3-Point + Ambiente)**:
  - `HemisphereLight` (`#93C5FD` / `#0F172A`, intensidade `0.9`).
  - `DirectionalLight` principal quente/neutra (`#FFF7ED`, intensidade `2.4`, com sombras suaves).
  - `DirectionalLight` de recorte (rim light) fria (`#38BDF8`, intensidade `1.4`) para separar a silhueta do fundo escuro.
  - `PointLight` quente junto ao objeto herói para realçar reflexos metálicos.
- **Safe Zones (9:16 Shorts / Reels / TikTok)**:
  - Margem superior segura: `>= 140px` (topo livre de barra de estado).
  - Margem inferior segura: `>= 360px` (zona de legenda/botões da plataforma).
  - Margem direita segura: `>= 150px` (ícones de like/comentário/partilha).
  - **Cartões informativos (HUD)**: posicionar no terço superior (`top: 160px–260px`), centrados ou alinhados à esquerda, nunca sobre o objeto principal.
  - **Legendas**: posicionar em `bottom: 420px–480px`, largura máxima `78%`, fonte bold sans-serif (`54px–60px`), máximo 2 linhas por frase.

## 3. Armadilhas Conhecidas a Evitar

1. **Clipping / Interpenetração**: objetos em movimento (como pêndulos, pistões ou cabos) nunca podem atravessar pilares, pisos ou paredes.
2. **Elementos flutuantes sem ligação física**: cabos devem ligar exatamente do ponto de ancoragem no teto ao ponto de fixação na esfera em todos os frames.
3. **Câmara colada ou objeto cortado**: manter margem de respiro mínima de 10% nas bordas laterais para o elemento herói.
4. **Texto sobre o foco visual**: nunca colocar cartões ou legendas por cima do mecanismo principal em ação.
5. **Cena parada**: evitar qualquer intervalo superior a 2s sem movimento de câmara, animação física ou novo dado visual.

## 4. Checklist de Conferência Visual (Para o `visual-critic`)

- [ ] Existe movimento claro logo no primeiro segundo (0.0s–1.0s)?
- [ ] Há pelo menos 4 mudanças de plano/enquadramento distintas nos 15s?
- [ ] O objeto herói (dourado) tem contraste nítido e reflexo metálico contra o fundo?
- [ ] Zero clipping (nenhum cabo, pistão ou esfera atravessa pilares ou lajes)?
- [ ] Todos os cabos/pistões mantêm contacto físico real com os seus pontos de ancoragem?
- [ ] Todos os cartões HUD e legendas estão dentro das safe zones 9:16 e nunca tapam o objeto principal?
- [ ] Cada plano corresponde exatamente ao que está descrito no `SCRIPT.md` naquele timestamp?

---
name: visual-critic
description: >-
  Acts as a blind visual QA critic that inspects rendered video frames and
  contact sheets without reading the scene code, compares them against the style
  reference and GUIA.md checklist, lists concrete visual/physical defects,
  drives point-by-point fixes, and logs QA reviews and lessons learned to SQLite.
---

# Visual Critic (`visual-critic`)

Inspirado no conceito do **Agente Crítico** do método de produção 3D: para evitar "cegueira de quem escreveu o código", a revisão visual olha **apenas para os quadros renderizados** (e para a referência/checklist), nunca para o código-fonte.

## Modo Ideal de Execução

Sempre que possível, delega a inspeção visual a um subagente (`invoke_subagent` do tipo `research`, que é read-only) dando-lhe **apenas**:
1. Os caminhos das imagens/contact sheets renderizados (`workspace/projects/<slug>/frames/`).
2. A folha de quadros da referência (`workspace/styles/<slug>/frames/`).
3. A checklist visual do `GUIA.md` e o `SCRIPT.md` (para conferir sincronia com a fala).
**Não passes o código da cena ao subagente crítico.**

## Checklist Obrigatória de Inspeção Visual

O crítico deve procurar e listar com timestamps/números de quadro:
1. **Física & Geometria**: objetos atravessando outros (clipping), mão que não encosta no que segura, personagem a flutuar sem contacto com o chão, escala incoerente.
2. **Enquadramento & Câmara**: personagem ou elemento principal cortado na borda, câmara colada demais ou longe demais, falta de variação de plano entre cortes.
3. **Iluminação & Materiais**: objeto branco a parecer cinza, falta de contraste entre figura e fundo, sombras ausentes ou artificiais, HDRI/luz diferente da referência.
4. **Tipografia & Legendas**: etiqueta ou legenda em cima do rosto, texto fora da safe zone de Shorts/Reels/TikTok (margens inferior e direita), baixo contraste.
5. **Ritmo & Narrativa**: cenas estáticas por mais tempo do que o ritmo do guia (ex.: > 2s sem novidade visual), cena que não bate com o que está a ser dito no roteiro.
6. **Consistência de Personagens**: alterações de cor, roupa, rosto ou proporção entre planos (inclusive personagens de fundo).

## Procedimento de Correção e Memória

1. Lista cada defeito de forma objetiva (ex.: `Quadro 3: personagem cortado na borda esquerda; enquadrar da cintura para cima`).
2. Corrige **ponto por ponto** no código da cena e volta a renderizar os frames.
3. Regista a revisão na BD local:
   ```powershell
   npm run studio -- qa:add --project "<project-slug>" --sheet "workspace/projects/<project-slug>/frames/demo-sheet.jpg" --issues "erro 1|erro 2" --fixes "correcao 1|correcao 2" --lesson "Regra permanente a evitar neste estilo"
   ```
   (Adiciona `--approved` quando a nova folha de quadros passar em 100% da checklist.)
4. Se surgir uma lição recorrente importante, atualiza a secção **"Erros Proibidos"** em `.agents/skills/style-<slug>/SKILL.md` (via `style-skill-factory`) para que o erro nunca volte a acontecer.

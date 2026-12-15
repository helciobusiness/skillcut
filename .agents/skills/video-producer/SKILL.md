---
name: video-producer
description: >-
  Guides the user through creating a new video from scratch or from a saved
  style in the database. Interviews the user for topic, platform, duration, and
  style, writes an original script, selects or combines the right 3D rendering
  engines, builds a 10-20s demo first, generates a contact sheet, and hands off
  to visual-critic before final rendering.
---

# Video Producer (`video-producer`)

Este é o módulo interativo voltado para a criação de vídeos reais para redes sociais (Shorts, Reels, TikTok, YouTube) usando os estilos guardados na BD ou um estilo novo pedido pelo utilizador.

## Regra de Ouro

1. **Reproduzir o estilo, nunca copiar a referência**: a história, o roteiro e os personagens são sempre 100% novos.
2. **Demo curta primeiro (10–20 segundos)**: nunca renderizes um vídeo inteiro antes de aprovar uma demonstração curta de 10–20s.

## Passo 1: Entrevista Rápida com o Utilizador

Se o utilizador ainda não forneceu tudo, pergunta de forma breve e clara:
1. **Estilo**: quer usar um estilo já guardado (`npm run studio -- style:list`) ou criar um estilo novo/personalizado?
2. **Tema / Ideia**: sobre o que é o vídeo (ou quer que o agente sugira 3 ideias virais)?
3. **Voz / Narração**: qual perfil de voz guardado na BD (`npm run studio -- voice:list`) prefere usar (ex.: `duarte-pt`, `raquel-pt`, `antonio-br`, `francisca-br`, ou uma voz clonada)?
4. **Plataforma & Formato**: Shorts/Reels/TikTok (`9:16`), YouTube horizontal (`16:9`) ou quadrado (`1:1`)?
5. **Duração alvo**: começando pela demo de `10–20s`, qual será a duração final desejada?

## Passo 2: Carregar a Skill do Estilo + Motores 3D

- Se o estilo já tiver Skill (`.agents/skills/style-<slug>/SKILL.md`), **lê-a obrigatoriamente** antes de escrever qualquer linha de código.
- Se tiver apenas `GUIA.md`, lê `workspace/styles/<slug>/GUIA.md`.
- Verifica os motores 3D definidos para o estilo (`threejs`, `babylonjs`, `playcanvas`, `aframe`, `cesiumjs`, `ogl`, `react-three-fiber`) e ativa as skills técnicas relevantes em `.agents/skills/` (ex.: `threejs-*`, `shot-director`, `webapp-testing`).

## Passo 3: Criar Pasta do Projeto e Registar na BD

```powershell
New-Item -ItemType Directory -Force -Path "workspace/projects/<project-slug>/scene", "workspace/projects/<project-slug>/frames", "workspace/projects/<project-slug>/output"
npm run studio -- project:add --slug "<project-slug>" --title "<Título>" --style "<style-slug>" --platform "shorts" --ratio "9:16" --duration 15 --engines "<engine1,engine2>" --dir "workspace/projects/<project-slug>"
```

## Passo 4: Roteiro, Direção de Planos e Áudio

Cria `workspace/projects/<project-slug>/SCRIPT.md` contendo:
- Narração original com timestamps exatos (segundo a segundo).
- Tabela de planos (tempo, enquadramento, movimento de câmara, ação na cena, legenda na tela, SFX).
- Ficha dos personagens (se aplicável, garantindo consistência de cores/formas em todos os planos).

Gera a narração com o perfil de voz escolhido pelo utilizador usando o CLI do estúdio:

```powershell
npm run studio -- voice:speak --voice "<voice-slug>" --text "<narração completa>" --out "workspace/projects/<project-slug>/output/narration.wav" --subtitles "workspace/projects/<project-slug>/output/narration.vtt" --duration 15 --ambient
```

## Passo 5: Construir a Demo (10–20s) no(s) Motor(es) 3D

- Monta a cena em `workspace/projects/<project-slug>/scene/` respeitando todas as métricas do guia (FOV, paleta HEX, iluminação/HDRI, safe zones 9:16, ritmo de cortes).
- Para **estilos híbridos** (ex.: acabamento 2D cinematográfico), gera primeiro o esboço de planos e câmara em código 3D e depois usa o gerador de vídeo IA conectado (via MCP) passando os frames do esboço + ficha dos personagens.
- Captura os quadros-chave da demo e monta uma **folha de quadros (*contact sheet*)** em `workspace/projects/<project-slug>/frames/demo-sheet.jpg` (comparável lado a lado com a referência).

## Passo 6: Passagem Obrigatória pelo Agente Crítico

Antes de entregar o vídeo final ao utilizador, ativa a skill `visual-critic` para auditar `demo-sheet.jpg` sem olhar para o código, corrigir cada defeito encontrado e só então renderizar a versão final.

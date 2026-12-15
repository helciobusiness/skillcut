---
name: ref-collector
description: >-
  Guides the user to select a target video style, gather 2 to 5 viral reference
  videos (links or local files), organize them in workspace/styles/<slug>/refs/,
  extract metadata/keyframes when tools are available, and register both the
  style and references in the local SQLite database.
---

# Reference Collector (`ref-collector`)

Esta skill prepara a matéria-prima de qualquer estilo novo: **2 a 5 vídeos de referência** (preferencialmente vídeos que já viralizaram) organizados e registados na BD local.

## Regras Fundamentais

- Vídeos que já viralizaram são muito melhores modelos do que vídeos recentes sem validação.
- **Reproduzimos o estilo, nunca o vídeo**: a história, o roteiro e os personagens criados depois serão sempre originais.
- 2 a 5 referências é o intervalo ideal (menos de 2 limita o padrão; mais de 5 dilui o foco e consome contexto desnecessário).

## Procedimento Passo a Passo

### 1. Definir o Estilo e Criar o Registo na BD

Pergunta ao utilizador (se ainda não disse):
- Nome do estilo e uma frase curta que descreva o visual (ex.: *"cenário 3D realista com personagens palito em 2D"*).
- Qual(is) motor(es) 3D parecem encaixar melhor inicialmente (podes consultar `npm run studio -- engines` e atualizar depois na fase do guia).

Cria a pasta do estilo e regista na BD:

```powershell
# Exemplo (trocar valores):
New-Item -ItemType Directory -Force -Path "workspace/styles/<slug>/refs", "workspace/styles/<slug>/frames"
npm run studio -- style:add --slug "<slug>" --name "<Nome>" --desc "<Descrição em 1 frase>" --engine "threejs"
```

Se o estilo combinar vários motores (ex.: mapa geoespacial + elementos 3D customizados), inclui `--secondary "cesiumjs,react-three-fiber"`.

### 2. Recolher as Referências (2 a 5 vídeos)

Aceita qualquer uma das fontes:
- **Ficheiros locais** fornecidos ou colocados em `workspace/styles/<slug>/refs/` (ou copiados de `refs/`).
- **Links de vídeos** (YouTube Shorts, Reels, TikTok, etc.):
  - Se `yt-dlp` estiver instalado, baixa para `workspace/styles/<slug>/refs/`.
  - Se `yt-dlp` não estiver instalado, orienta o utilizador a colocar os ficheiros MP4 na pasta `workspace/styles/<slug>/refs/` ou instala `yt-dlp` com aprovação do utilizador.

### 3. Extrair Metadados e Contact Sheets (Opcional mas Recomendado)

- Se `ffmpeg` / `ffprobe` estiverem disponíveis, extrai duração, resolução, FPS e gera uma folha de quadros (*contact sheet*) em `workspace/styles/<slug>/frames/<ref>-sheet.jpg`.
- Se a skill externa `Watch` (`claude-video`) ou `REA Video` estiver instalada em `.agents/skills/`, usa os scripts dela para inspeção quadro a quadro.

### 4. Registar Cada Referência na BD

Para cada vídeo recolhido:

```powershell
npm run studio -- ref:add --style "<slug>" --title "<Título da ref>" --url "<url-se-houver>" --path "workspace/styles/<slug>/refs/<ficheiro>.mp4" --ratio "9:16"
```

### 5. Validação e Próximo Passo

Verifica com `npm run studio -- style:show --slug "<slug>"` se todas as referências estão registadas e avança para a skill `style-guide-builder`.

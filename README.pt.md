# SkillCut — Estúdio Open-Source de Vídeos com IA & Skills Modulares

> 🇵🇹 **Português** | [🇺🇸 Read in English](./README.md)

[![Licença: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933.svg)](https://nodejs.org/)
[![Skills](https://img.shields.io/badge/Agent%20Skills-28%20Inclu%C3%ADdas-blue.svg)](#skills-incluídas-28-prontas-a-usar)
[![Motores 3D](https://img.shields.io/badge/Motores%203D-7%20Suportados-purple.svg)](#arquitetura-multi-engine-3d)
[![Instagram](https://img.shields.io/badge/Instagram-%40helcionicolau-E4405F.svg?logo=instagram&logoColor=white)](https://www.instagram.com/helcionicolau)

O **SkillCut** é um **estúdio local e open-source de criação e edição de vídeos com IA**, guiado por **Agent Skills reutilizáveis** (`.agents/skills/`), **7 motores 3D/WebGL combináveis**, **composição nativa em FFmpeg**, **clonagem de voz local / Whisper ASR** e **base de dados SQLite local** (`data/studio.db`).

Em vez de reescrever prompts enormes em cada vídeo, o SkillCut permite-te:
1. **Fazer engenharia reversa de qualquer estilo viral** a partir de 2–5 vídeos de referência, gerar um `GUIA.md` com métricas reais e transformá-lo numa **Style Skill permanente e reutilizável**.
2. **Criar vídeos originais em 3D, ilustração ou animação procedural** (Shorts, Reels, TikTok, YouTube) do zero — validando sempre uma **demo curta de 10–20s** com um **Agente Crítico Visual cego** antes do render final.
3. **Editar vídeos reais gravados em câmara (*talking head*) no estilo americano viral** — deteção automática de silêncios, timestamps palavra-a-palavra via Whisper (`video:prep`), *punch-in zooms*, overlays 2D/3D transparentes, B-rolls de motion graphics em ecrã inteiro e SFX sincronizados compostos diretamente em FFmpeg.

> Compatível com agentes e IDEs que suportem `.agents/skills/` e `AGENTS.md` (como **Antigravity**, **Claude Code**, **Cursor**, **Codex** e similares).

---

## Índice

- [Como o SkillCut Funciona](#como-o-skillcut-funciona)
- [Arquitetura Multi-Engine 3D](#arquitetura-multi-engine-3d)
- [Skills Incluídas (28 Prontas a Usar)](#skills-incluídas-28-prontas-a-usar)
- [Pré-requisitos e Instalação](#pré-requisitos-e-instalação)
- [Como Usar: 3 Fluxos Reais Passo a Passo](#como-usar-3-fluxos-reais-passo-a-passo)
  - [Fluxo 1: Criar um Vídeo Usando uma Skill de Estilo Existente](#fluxo-1-criar-um-vídeo-usando-uma-skill-de-estilo-existente)
  - [Fluxo 2: Editar o Teu Próprio Vídeo Talking-Head (Estilo Americano)](#fluxo-2-editar-o-teu-próprio-vídeo-talking-head-estilo-americano)
  - [Fluxo 3: Aprender um Novo Estilo Visual e Criar uma Nova Skill](#fluxo-3-aprender-um-novo-estilo-visual-e-criar-uma-nova-skill)
- [Como Expandir Skills Existentes ou Adicionar Novas](#como-expandir-skills-existentes-ou-adicionar-novas)
- [Narração, Clonagem de Voz Local e Whisper](#narração-clonagem-de-voz-local-e-whisper)
- [Referência Completa de Comandos CLI](#referência-completa-de-comandos-cli)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Regras de Ouro da Qualidade](#regras-de-ouro-da-qualidade)
- [Como Contribuir](#como-contribuir)
- [Autor & Contacto](#autor--contacto)
- [Licença](#licença)

---

## Como o SkillCut Funciona

O estúdio opera em dois modos integrados, com memória persistente na base de dados SQLite local (`data/studio.db`):

```mermaid
flowchart LR
    A[Ideia ou Vídeo Bruto] --> B[engine-orchestrator]
    B -->|Aprender Novo Estilo| C[ref-collector<br/>2-5 Referências]
    C --> D[style-guide-builder<br/>Métricas + GUIA.md]
    D --> E[Demo Curta 10-20s]
    E --> F[visual-critic<br/>QA Cego nos Frames]
    F -->|Corrigir Falhas| E
    F -->|Aprovado| G[style-skill-factory<br/>.agents/skills/style-slug]

    B -->|Estilo Já Existente| H[video-producer<br/>ou video:prep Talking-Head]
    G --> H
    H --> I[Render Multi-Engine<br/>+ Composição FFmpeg]
    I --> J[Auditoria visual-critic]
    J -->|Aprovado| K[Vídeo Final MP4]
```

---

## Arquitetura Multi-Engine 3D

O SkillCut **não está preso a um único motor**. O agente seleciona ou **combina** os motores ideais para cada estilo visual:

| ID do Motor | Tecnologia | Melhor Para |
|---|---|---|
| `threejs` | **Three.js** | Cenas 3D procedurais, stickman 2D/3D com IK, mundos voxel, documentários 3D cutaway PBR e coreografia de câmara. |
| `react-three-fiber` | **React Three Fiber** | Three.js declarativo (`drei`, `postprocessing`), overlays HTML/CSS de motion graphics, cards glassmorphism e UI cinética. |
| `ogl` | **OGL** | WebGL ultraleve para shaders GLSL customizados, bloom dourado/néon, textura de papel, warp de partículas e motion puro. |
| `babylonjs` | **Babylon.js** | PBR avançado, iluminação global, física integrada (Havok) e simulações complexas de partículas. |
| `playcanvas` | **PlayCanvas** | Performance WebGL/WebGPU, lightmaps e ambientes 3D estilo jogo. |
| `aframe` | **A-Frame** | Declarativo HTML/ECS sobre Three.js para prototipagem rápida, cenas expositivas e 360°. |
| `cesiumjs` | **CesiumJS** | Globo 3D geoespacial real, terreno, mapas 3D, rotas e documentários geopolíticos. |

---

## Skills Incluídas (28 Prontas a Usar)

Todas as Skills ficam em `.agents/skills/` e são carregadas automaticamente por agentes compatíveis.

### 1. Pipeline Core do Estúdio (6 Skills)
| Skill | Função |
|---|---|
| `engine-orchestrator` | Entrada principal do estúdio: encaminha entre aprender um estilo, produzir um vídeo ou consultar a BD SQLite. |
| `ref-collector` | Recolhe 2–5 vídeos virais de referência, extrai metadados/keyframes e regista na BD. |
| `style-guide-builder` | Faz engenharia reversa quadro a quadro (ritmo, paletas HEX, luz, zonas seguras) e escreve o `GUIA.md`. |
| `style-skill-factory` | Converte um `GUIA.md` validado + lições de QA numa Skill permanente — inclui **Modo Evolução** para expandir Skills existentes com novos modelos. |
| `video-producer` | Entrevista o utilizador (tema, plataforma, formato, duração, voz), cria roteiro original, renderiza demo de 10–20s primeiro e depois o vídeo final. |
| `visual-critic` | **Agente Crítico Cego**: analisa os *contact sheets* renderizados sem olhar para o código, lista falhas reais (física, alinhamento, contraste) e regista lições na BD. |

### 2. Skills de Estilos Prontos a Produzir (4 Estilos Validados)
| Style Skill | Descrição & Variantes | Motores Principais |
|---|---|---|
| [`style-doc-3d-narrativo`](./.agents/skills/style-doc-3d-narrativo/SKILL.md) | Documentário 3D cutaway e explicador de engenharia/ciência (estilo Veritasium / Zack D. Films) com objetos PBR metálicos, cartões HUD e legendas em zona segura. | `threejs` + `react-three-fiber` |
| [`style-deep-primate-psychology`](./.agents/skills/style-deep-primate-psychology/SKILL.md) | Ensaios ilustrados de psicologia com **Variante A** (Cartoon Editorial com fundos pastel emocionais) e **Variante B** (Manequim a Lápis/Aguarela em Papel Creme) + legendas karaokê. | `threejs` + `react-three-fiber` + `ogl` |
| [`style-alan-becker-stickman`](./.agents/skills/style-alan-becker-stickman/SKILL.md) | Animação procedural 24fps de Stickman com 2-Bone Analytical IK e espinha em curva Bézier. **Variante A**: Stickman vs. Código/Matemática/Física em `#000000` com Golden Bloom. **Variante B**: Mundo Voxel pixelado 2.5D/3D. | `threejs` + `ogl` |
| [`style-talking-head-americano`](./.agents/skills/style-talking-head-americano/SKILL.md) | Edição viral estilo americano para **vídeos reais gravados em câmara**: preparação automática via `video:prep` (silêncios + Whisper), punch-in zooms, overlays 2D/3D transparentes (glass cards, ícones 3D orbitais, terminal ao vivo), B-rolls full-screen e SFX compostos em FFmpeg. **Variante A** (Tech Cyber-Neon Dark) e **Variante B** (Editorial Minimalista Dark) + catálogo expansível [`EFFECTS_CATALOG.md`](./workspace/styles/talking-head-americano/EFFECTS_CATALOG.md). | `react-three-fiber` + `threejs` + `ogl` + `FFmpeg` |

### 3. Skills Técnicas e Multimédia (18 Skills)
- **13 Skills Especializadas de Three.js**: `threejs-fundamentals`, `threejs-geometry`, `threejs-materials`, `threejs-lighting`, `threejs-textures`, `threejs-animation`, `threejs-shaders`, `threejs-postprocessing`, `threejs-loaders`, `threejs-interaction`, `threejs-performance`, `threejs-asset-pipeline`, `threejs-react-three-fiber`.
- **5 Skills de Direção & Mídia**: `shot-director` (direção cinematográfica e 22 movimentos de câmara), `rea-video` (desconstrução de vídeos), `watch` (inspeção de vídeos/transcrições), `voicestudio` (API local de TTS e clonagem de voz) e `webapp-testing` (Playwright).

---

## Pré-requisitos e Instalação

### 1. Ferramentas Obrigatórias
- **Node.js 20+** — [nodejs.org](https://nodejs.org/)
- **FFmpeg** (processamento de vídeo/áudio e composição final):
  - Windows: `winget install Gyan.FFmpeg`
  - macOS: `brew install ffmpeg`
  - Linux (Ubuntu/Debian): `sudo apt install ffmpeg`
- **Microsoft Edge / Google Chrome / Chromium** (usado em modo headless pelo `playwright-core` para renderizar quadros 3D/HTML).

### 2. Ferramentas Opcionais (Muito Recomendadas)
- **yt-dlp** (para baixar trechos curtos de referência no Modo Engenharia de Estilo):
  - Windows: `winget install yt-dlp.yt-dlp`
  - macOS: `brew install yt-dlp`
  - Linux: `pip install yt-dlp`
- **edge-tts** (vozes neurais gratuitas em Python):
  ```bash
  pip install edge-tts
  ```
- **VoiceStudio** (clonagem de voz 100% local + Faster-Whisper em `http://127.0.0.1:3900`):
  - Descarregar em [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio)

### 3. Clonar e Inicializar o SkillCut

```bash
git clone https://github.com/helciobusiness/skillcut.git
cd skillcut
npm install
npm run build
npm run db:init
npm run studio -- voice:seed
```

Confirmar que está tudo pronto:
```bash
npm run studio -- status
npm run studio -- engines
```

---

## Como Usar: 3 Fluxos Reais Passo a Passo

Abre a pasta do repositório no teu agente de IA (**Antigravity**, **Claude Code**, **Cursor**, etc.) — ele lê automaticamente o `AGENTS.md` e deteta todas as 28 Skills em `.agents/skills/`.

### Fluxo 1: Criar um Vídeo Usando uma Skill de Estilo Existente
Basta descrever o que queres ao agente:
> *"Cria uma demo vertical 9:16 de 15 segundos usando `style-alan-becker-stickman` (Variante A) a explicar como funciona recursão, com SFX procedurais."*

O que acontece automaticamente:
1. O `video-producer` ativa a Skill escolhida e lê o `GUIA.md`.
2. Escreve um roteiro original plano a plano e regista o projeto em `data/studio.db`.
3. Renderiza primeiro uma **demo curta de 10–20s** + *contact sheet* (`demo-sheet.jpg`).
4. Invoca o **Agente Crítico Cego (`visual-critic`)** que avalia os frames sem ler o código e aponta falhas reais.
5. Corrige cada detalhe, regista o QA na BD e gera o MP4 final.

### Fluxo 2: Editar o Teu Próprio Vídeo Talking-Head (Estilo Americano)
1. Coloca o teu vídeo bruto gravado em câmara (ex.: `meu-video.mp4`) dentro de `workspace/inbox/`.
2. *(Opcional)* Abre o **VoiceStudio** localmente para gerar timestamps exatos palavra-a-palavra via Whisper.
3. Executa a preparação automática (ou pede ao agente para executar):
   ```bash
   npm run studio -- video:prep --in "workspace/inbox/meu-video.mp4" --out-dir "workspace/projects/meu-video/prep"
   ```
   Isto analisa resolução/FPS/duração, deteta intervalos de silêncio (`silences[]`), gera `speech_16k.wav` normalizado (`-15 LUFS`) e guarda `transcript_whisper.json` + `prep_manifest.json`.
4. Pede ao agente:
   > *"Edita `workspace/inbox/meu-video.mp4` com `style-talking-head-americano` (Variante B: Editorial Minimalista Dark). Começa por uma demo de 15 segundos do gancho inicial."*
5. O SkillCut renderiza **apenas** os overlays transparentes e B-rolls curtos (`2s–5s`) e compõe tudo diretamente sobre o teu vídeo original em **FFmpeg** (rápido até em portáteis sem GPU NVIDIA!), mantendo sempre o teu rosto e olhos 100% livres.

### Fluxo 3: Aprender um Novo Estilo Visual e Criar uma Nova Skill
Encontraste um estilo viral no YouTube ou Reels que queres dominar?
> *"Aprende um novo estilo chamado `mapas-geopoliticos-3d` com estes 3 links de referência: [link1], [link2], [link3]."*

O estúdio executa automaticamente:
1. `ref-collector` regista o estilo e as referências na BD e baixa trechos curtos.
2. `style-guide-builder` extrai *contact sheets*, mede ritmo de corte, paletas HEX, iluminação e câmara, escolhe o(s) motor(es) 3D ideais (ex.: `cesiumjs` + `threejs`) e escreve `workspace/styles/<slug>/GUIA.md`.
3. Produz uma demo curta de 10–20s e passa pela auditoria cega do `visual-critic`.
4. `style-skill-factory` empacota o guia validado + lições de QA em `.agents/skills/style-<slug>/SKILL.md` para reutilizares para sempre num único pedido.

---

## Como Expandir Skills Existentes ou Adicionar Novas

O SkillCut foi construído para **evoluir continuamente** com novos modelos e contribuições da comunidade.

### Expandir uma Skill Existente (Modo Evolução)
Encontraste novos exemplos de transições, cards ou efeitos para a `style-talking-head-americano` (ou para qualquer outra Skill)?
Basta mandar os links ao agente:
> *"Analisa estes 2 novos vídeos de referência e expande a Skill `style-talking-head-americano` com os novos efeitos."*

O **Modo Evolução** (`style-skill-factory` + `style-talking-head-americano`) faz automaticamente:
1. Regista as novas referências na BD (`npm run studio -- ref:add ...`).
2. Cataloga os novos efeitos modulares (`OVL-XX`, `BRO-XX`, `CAM-XX`, `SFX-XX`) em `EFFECTS_CATALOG.md` (ou cria uma nova Variante em `GUIA.md`).
3. Sincroniza `workspace/styles/<slug>/` → `.agents/skills/style-<slug>/references/` e incrementa a versão na BD SQLite **sem apagar efeitos nem lições anteriores**.

### Criar uma Nova Skill Manualmente (ou via Pull Request)
Estrutura padrão de qualquer Skill de estilo:
```text
.agents/skills/style-<nome-do-estilo>/
├── SKILL.md                  # Frontmatter YAML + regras objetivas + Erros Proibidos
└── references/
    ├── GUIA.md               # Métricas medidas, paletas HEX, coreografia e checklist QA
    └── EFFECTS_CATALOG.md    # Opcional: catálogo modular de efeitos
```
Consulta o guia completo em **[CONTRIBUTING.md](./CONTRIBUTING.md)** para abrir o teu Pull Request!

---

## Narração, Clonagem de Voz Local e Whisper

O SkillCut suporta dois motores de voz integrados:

1. **Vozes Neurais (`edge-tts`)**: Configuradas com `npm run studio -- voice:seed` (inclui 5 vozes PT-PT e PT-BR padrão; podes adicionar qualquer idioma via `voice:add`).
2. **Clonagem de Voz 100% Local + Whisper (`VoiceStudio`)**:
   - Abre a app [VoiceStudio](https://github.com/debpalash/VoiceStudio) (`http://127.0.0.1:3900`).
   - Grava ou importa uma amostra limpa da tua voz dentro do VoiceStudio.
   - Sincroniza as vozes locais com a BD do SkillCut:
     ```bash
     npm run studio -- voice:vs-health
     npm run studio -- voice:vs-sync
     npm run studio -- voice:list
     ```
   - Define a voz padrão e gera narração normalizada a `-15 LUFS`:
     ```bash
     npm run studio -- voice:default --slug "<slug-da-tua-voz>"
     npm run studio -- voice:speak --text "Olá mundo!" --out "teste.wav"
     ```

---

## Referência Completa de Comandos CLI

Todos os comandos correm via `npm run studio -- <comando>`:

| Comando | Função |
|---|---|
| `init` / `status` | Inicializa `data/studio.db` ou mostra contadores (estilos, refs, guias, skills, vozes, projetos, QA). |
| `backup` | Cria backup com timestamp de `data/studio.db` em `data/backups/`. |
| `engines` | Lista os 7 motores 3D suportados e recomendações de uso. |
| `style:add` / `style:list` / `style:show` | Regista, lista ou inspeciona estilos guardados e respetivas referências. |
| `ref:add` | Regista uma referência de vídeo (URL/caminho e metadados) num estilo. |
| `guide:add` | Regista uma nova versão do `GUIA.md` de um estilo (`--validated`). |
| `skill:add` | Regista ou atualiza a versão de uma Style Skill permanente na BD. |
| `project:add` / `project:list` | Gere projetos de vídeo, plataformas, proporções e motores usados. |
| `qa:add` | Regista revisões do `visual-critic` (falhas, correções, aprovação e lições). |
| `voice:seed` / `voice:list` / `voice:add` / `voice:default` | Gere perfis de voz neurais e clonados na BD SQLite. |
| `voice:speak` | Gera áudio WAV normalizado (`-15 LUFS`) + legendas ou cama ambiente opcional. |
| `voice:vs-health` / `voice:vs-sync` | Verifica o servidor local do VoiceStudio e sincroniza vozes clonadas. |
| `video:prep` | Prepara vídeo *talking head*: `ffprobe`, deteção de silêncios, WAV 16kHz normalizado e transcrição Whisper local. |
| `help` | Mostra todos os comandos e flags disponíveis. |

---

## Estrutura do Projeto

```text
skillcut/
├── AGENTS.md                        # Regras globais e roteamento de Skills do estúdio
├── CONTRIBUTING.md                  # Guia para contribuir com novas Skills, efeitos e código
├── LICENSE                          # Licença MIT
├── README.md                        # Documentação em Inglês
├── README.pt.md                     # Documentação em Português
├── .agents/skills/                  # 28 Agent Skills modulares (6 core + 4 estilos + 18 técnicas)
├── src/
│   ├── cli.ts                       # CLI do estúdio (`npm run studio -- ...`)
│   ├── db/                          # Camada SQLite local (sql.js) + catálogo de 7 motores
│   ├── audio/                       # Integração edge-tts e VoiceStudio local
│   └── video/                       # Preparação de vídeos talking-head (`talkingHeadPrep.ts`)
├── workspace/
│   ├── inbox/                       # Pasta para vídeos brutos gravados em câmara (ignorado no Git)
│   ├── styles/<slug>/               # Guias de estilo (`GUIA.md`) e catálogos de efeitos
│   ├── projects/                    # Projetos e renders locais (gerados localmente)
│   └── voices/                      # Amostras e testes locais de voz (ignorado no Git)
└── data/                            # Base de dados SQLite local e backups (ignorado no Git)
```

---

## Regras de Ouro da Qualidade

1. **Reproduzir o estilo, nunca copiar o vídeo**: roteiro, história e composição são sempre 100% originais.
2. **Sempre demo curta primeiro (10–20s)**: validar o visual e o ritmo antes de produzir um vídeo completo.
3. **Revisão cega (`visual-critic`)**: auditar *contact sheets* sem olhar para o código para apanhar falhas físicas, de luz, alinhamento ou contraste.
4. **Composição leve para CPU local**: em vídeos *talking head*, renderizar apenas overlays/B-rolls de `2s–5s` e compor nativamente em FFmpeg.
5. **Memória persistente**: todos os estilos, versões de guias, Skills e lições de QA ficam registados na BD SQLite local.

---

## Como Contribuir

Queremos transformar o **SkillCut** numa grande biblioteca aberta de Skills de edição e criação de vídeos construída pela comunidade!
- Queres publicar uma nova Skill de estilo visual?
- Queres adicionar novos efeitos de edição americana ou transições em `style-talking-head-americano`?
- Queres melhorar o suporte macOS/Linux ou ajudar a construir uma futura interface Web?

Lê o **[CONTRIBUTING.md](./CONTRIBUTING.md)** e abre um Pull Request ou uma Issue!

---

## Autor & Contacto

Criado por **Hélcio Nicolau**. Dúvidas, parcerias, feedback ou sugestões de novos estilos de vídeo? Entra em contacto diretamente:

- **Instagram**: [@helcionicolau](https://www.instagram.com/helcionicolau)
- **GitHub**: [@helciobusiness](https://github.com/helciobusiness)

---

## Licença

Distribuído sob a **[Licença MIT](./LICENSE)**. Skills de terceiros incluídas em `.agents/skills/` mantêm as suas respetivas licenças originais onde indicado.

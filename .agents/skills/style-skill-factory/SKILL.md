---
name: style-skill-factory
description: >-
  Converts a validated style GUIA.md and its QA lessons learned into a permanent,
  reusable Antigravity Skill under .agents/skills/style-<slug>/SKILL.md and
  registers it in the local SQLite database so future videos never repeat past
  mistakes.
---

# Style Skill Factory (`style-skill-factory`)

Quando um `GUIA.md` já foi testado e validado numa demo curta, esta skill transforma-o numa **Skill Antigravity dedicada** (`.agents/skills/style-<slug>/`) para que o agente possa reproduzir esse estilo instantaneamente e sem repetir erros anteriores.

## Quando Ativar

- Depois de `GUIA.md` existir em `workspace/styles/<slug>/GUIA.md` e (idealmente) ter passado por pelo menos 1 ciclo de demo + `visual-critic`.
- Ou quando o utilizador pedir explicitamente para atualizar/versionar a skill de um estilo após novas lições aprendidas.

## Procedimento Passo a Passo

### 1. Reunir Todo o Conhecimento do Estilo

1. Lê `workspace/styles/<slug>/GUIA.md`.
2. Consulta a BD (`npm run studio -- style:show --slug "<slug>"`) para confirmar o motor principal, motores secundários/combinados e eventuais revisões QA (`qa_reviews`) com lições aprendidas.

### 2. Criar a Estrutura da Skill do Estilo

```text
.agents/skills/style-<slug>/
├── SKILL.md                 # Instruções enxutas + regras críticas + checklist
├── references/
│   └── GUIA.md              # Cópia versionada do guia completo com métricas
└── resources/               # (Opcional) presets de paleta, câmera, templates de cena
```

### 3. Regras para Escrever `.agents/skills/style-<slug>/SKILL.md`

- Frontmatter obrigatório:
  ```yaml
  ---
  name: style-<slug>
  description: >-
    Produces 3D videos in the "<Nome>" style using <Motor(es)>. Use when the
    user requests a video, demo, or scene in the <Nome> visual style.
  ---
  ```
- **Progressive Disclosure**: mantém o `SKILL.md` conciso e direto à execução; coloca os detalhes longos e tabelas de métricas em `./references/GUIA.md` e liga com link relativo.
- Inclui obrigatoriamente uma secção **"Erros Proibidos (Lições Aprendidas)"** com todas as correções descobertas pelo `visual-critic` (ex.: *"nunca deixar cabeça cinza — usar #FFFFFF"*, *"manter objeto novo a cada 2s"*, *"nunca colar câmara demais"*).
- Inclui a secção **"Motor(es) 3D e Arquitetura"** especificando exatamente qual(is) engine(s) usar (`threejs`, `babylonjs`, `playcanvas`, `aframe`, `cesiumjs`, `ogl`, `react-three-fiber`) e como combiná-los.

### 4. Registar na Base de Dados e Fazer Backup

```powershell
npm run studio -- skill:add --style "<slug>" --name "style-<slug>" --dir ".agents/skills/style-<slug>" --guide-version 1
npm run studio -- backup
```

### 5. Verificação

Confirma que `.agents/skills/style-<slug>/SKILL.md` tem frontmatter YAML válido e que `npm run studio -- style:show --slug "<slug>"` devolve `status: "skill_ready"`.

## Modo Evolução: Expandir uma Skill Existente com Novos Modelos/Referências

Sempre que o utilizador enviar novos vídeos de referência para enriquecer uma Skill já existente (ex.: novos efeitos para `style-talking-head-americano` ou novas variações para qualquer `style-<slug>`):
1. **Registar as novas referências na BD** via `npm run studio -- ref:add --style "<slug>" ...` e guardar os novos *contact sheets* em `workspace/styles/<slug>/frames/`.
2. **Extrair apenas os novos padrões/efeitos** (cores, animações, transições, tipografia, SFX) sem apagar o que já foi validado.
3. **Adicionar ao catálogo / guia** (`workspace/styles/<slug>/GUIA.md`, `.agents/skills/style-<slug>/references/GUIA.md` e, quando existir, `references/EFFECTS_CATALOG.md`) e atualizar `SKILL.md` com os novos blocos disponíveis.
4. **Versionar na BD e fazer backup**: executar novamente `npm run studio -- guide:add --style "<slug>" ... --validated`, `npm run studio -- skill:add --style "<slug>" ...` (que incrementa automaticamente `version` para v2, v3...) e `npm run studio -- backup`.

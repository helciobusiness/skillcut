import { StudioDB } from './db/database.js';
import { RENDER_ENGINES, type RenderEngineId } from './db/engines.js';
import { synthesizeSpeech } from './audio/tts.js';
import { checkVoiceStudioHealth, listVoiceStudioVoices } from './audio/voicestudio.js';
import { prepareTalkingHeadVideo } from './video/talkingHeadPrep.js';

function parseFlags(args: string[]): Record<string, string> {
  const flags: Record<string, string> = {};
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = args[i + 1];
      if (next && !next.startsWith('--')) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = 'true';
      }
    }
  }
  return flags;
}

function splitCsv(value?: string): RenderEngineId[] {
  if (!value) return [];
  return value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean) as RenderEngineId[];
}

async function main() {
  const [, , command, ...rest] = process.argv;
  const flags = parseFlags(rest);

  if (!command || command === 'help' || command === '--help') {
    console.log(`
Video Edition Skills Engine CLI
===============================
Comandos disponíveis:
  init                                     Inicializa a BD SQLite local (data/studio.db)
  status                                   Mostra contadores e estado da BD
  backup                                   Cria backup com timestamp em data/backups/
  engines                                  Lista os 7 motores 3D suportados e recomendações

  style:add --slug <s1> --name <n> --desc <d> [--engine threejs] [--secondary cesiumjs,ogl] [--hybrid <tool>]
  style:list                               Lista todos os estilos registados
  style:show --slug <s1>                   Mostra detalhes e referências de um estilo

  ref:add --style <s1> --title <t> [--url <u>] [--path <p>] [--duration <sec>] [--ratio 9:16]
  guide:add --style <s1> --path <p> [--validated]
  skill:add --style <s1> --name <skill-name> --dir <dir> [--guide-version <n>]

  project:add --slug <p1> --title <t> [--style <s1>] [--platform shorts] [--ratio 9:16] [--duration 15] [--engines threejs] --dir <dir>
  project:list                             Lista todos os projetos de vídeo
  qa:add --project <p1> --issues "erro1|erro2" [--fixes "fix1"] [--approved] [--lesson "..."] [--sheet <path>]

  voice:seed                               Regista as vozes neurais PT-PT e PT-BR padrão (edge-tts)
  voice:list                               Lista todos os perfis de voz guardados na BD
  voice:add --slug <v> --name <n> --voice-id <id> [--provider edge-tts] [--lang pt-PT] [--rate +0%] [--pitch +0Hz] [--sample <wav>] [--default]
  voice:default --slug <v>                 Define o perfil de voz padrão do estúdio
  voice:speak [--voice <v>] --text "..." --out <out.wav> [--subtitles <out.vtt>] [--duration <sec>] [--ambient]
  voice:vs-health                          Verifica o estado do backend local do VoiceStudio (http://127.0.0.1:3900)
  voice:vs-sync                            Sincroniza vozes clonadas do VoiceStudio local para a BD SQLite

  video:prep --in <video.mp4> --out-dir <dir> [--noise -32dB] [--min-silence 0.45] [--no-transcribe]
                                           Prepara vídeo real (talking head): probe, silêncios, áudio 16kHz e transcrição Whisper
`);
    return;
  }

  if (command === 'engines') {
    console.log(JSON.stringify(RENDER_ENGINES, null, 2));
    return;
  }

  const db = await StudioDB.open();
  try {
    switch (command) {
      case 'init':
      case 'status': {
        console.log(JSON.stringify(db.getStats(), null, 2));
        break;
      }
      case 'backup': {
        const backupPath = db.backup();
        console.log(JSON.stringify({ ok: true, backupPath }, null, 2));
        break;
      }
      case 'style:add': {
        if (!flags.slug || !flags.name || !flags.desc) {
          throw new Error('Obrigatório: --slug, --name e --desc');
        }
        const style = db.createStyle({
          slug: flags.slug,
          name: flags.name,
          description: flags.desc,
          category: flags.category,
          primaryEngine: (flags.engine as RenderEngineId) ?? 'threejs',
          secondaryEngines: splitCsv(flags.secondary),
          hybridAiTool: flags.hybrid ?? null,
          notes: flags.notes ?? null,
        });
        console.log(JSON.stringify(style, null, 2));
        break;
      }
      case 'style:list': {
        console.log(JSON.stringify(db.listStyles(), null, 2));
        break;
      }
      case 'style:show': {
        if (!flags.slug) throw new Error('Obrigatório: --slug');
        const style = db.getStyleBySlug(flags.slug);
        if (!style) throw new Error(`Estilo não encontrado: ${flags.slug}`);
        const references = db.listReferences(flags.slug);
        console.log(JSON.stringify({ style, references }, null, 2));
        break;
      }
      case 'ref:add': {
        if (!flags.style || !flags.title) throw new Error('Obrigatório: --style e --title');
        const refs = db.addReference({
          styleSlug: flags.style,
          title: flags.title,
          sourceUrl: flags.url ?? null,
          localPath: flags.path ?? null,
          durationSec: flags.duration ? Number(flags.duration) : null,
          aspectRatio: flags.ratio ?? null,
          contactSheetPath: flags.sheet ?? null,
        });
        console.log(JSON.stringify(refs, null, 2));
        break;
      }
      case 'guide:add': {
        if (!flags.style || !flags.path) throw new Error('Obrigatório: --style e --path');
        const guide = db.registerGuide({
          styleSlug: flags.style,
          filePath: flags.path,
          validated: flags.validated === 'true',
        });
        console.log(JSON.stringify(guide, null, 2));
        break;
      }
      case 'skill:add': {
        if (!flags.style || !flags.name || !flags.dir) {
          throw new Error('Obrigatório: --style, --name e --dir');
        }
        const skill = db.registerSkill({
          styleSlug: flags.style,
          skillName: flags.name,
          skillDir: flags.dir,
          guideVersion: flags['guide-version'] ? Number(flags['guide-version']) : null,
        });
        console.log(JSON.stringify(skill, null, 2));
        break;
      }
      case 'project:add': {
        if (!flags.slug || !flags.title || !flags.dir) {
          throw new Error('Obrigatório: --slug, --title e --dir');
        }
        const project = db.createProject({
          slug: flags.slug,
          title: flags.title,
          styleSlug: flags.style ?? null,
          platform: (flags.platform as 'shorts' | 'reels' | 'tiktok' | 'youtube' | 'custom') ?? 'shorts',
          aspectRatio: flags.ratio ?? '9:16',
          targetDurationSec: flags.duration ? Number(flags.duration) : 15,
          renderEngines: flags.engines ? splitCsv(flags.engines) : ['threejs'],
          brief: flags.brief ?? null,
          projectDir: flags.dir,
        });
        console.log(JSON.stringify(project, null, 2));
        break;
      }
      case 'project:list': {
        console.log(JSON.stringify(db.listProjects(), null, 2));
        break;
      }
      case 'qa:add': {
        if (!flags.project || !flags.issues) throw new Error('Obrigatório: --project e --issues');
        const review = db.addQaReview({
          projectSlug: flags.project,
          contactSheetPath: flags.sheet ?? null,
          issues: flags.issues.split('|').map((s) => s.trim()).filter(Boolean),
          fixesApplied: flags.fixes ? flags.fixes.split('|').map((s) => s.trim()).filter(Boolean) : [],
          approved: flags.approved === 'true',
          lessonLearned: flags.lesson ?? null,
        });
        console.log(JSON.stringify(review, null, 2));
        break;
      }
      case 'voice:seed': {
        console.log(JSON.stringify(db.seedDefaultPortugueseVoices(), null, 2));
        break;
      }
      case 'voice:list': {
        console.log(JSON.stringify(db.listVoiceProfiles(), null, 2));
        break;
      }
      case 'voice:add': {
        if (!flags.slug || !flags.name || !flags['voice-id']) {
          throw new Error('Obrigatório: --slug, --name e --voice-id');
        }
        const voice = db.upsertVoiceProfile({
          slug: flags.slug,
          name: flags.name,
          provider: (flags.provider as 'edge-tts' | 'local-clone' | 'elevenlabs' | 'windows-sapi') ?? 'edge-tts',
          voiceId: flags['voice-id'],
          language: flags.lang ?? 'pt-PT',
          rate: flags.rate ?? '+0%',
          pitch: flags.pitch ?? '+0Hz',
          samplePath: flags.sample ?? null,
          isDefault: flags.default === 'true',
          notes: flags.notes ?? null,
        });
        console.log(JSON.stringify(voice, null, 2));
        break;
      }
      case 'voice:default': {
        if (!flags.slug) throw new Error('Obrigatório: --slug');
        console.log(JSON.stringify(db.setDefaultVoice(flags.slug), null, 2));
        break;
      }
      case 'voice:speak': {
        if (!flags.text || !flags.out) throw new Error('Obrigatório: --text e --out');
        const voice = flags.voice ? db.getVoiceBySlug(flags.voice) : db.getDefaultVoiceProfile();
        if (!voice) {
          throw new Error(
            flags.voice
              ? `Perfil de voz não encontrado: ${flags.voice}`
              : 'Nenhum perfil de voz registado. Executa primeiro: npm run studio -- voice:seed',
          );
        }
        const result = await synthesizeSpeech({
          provider: voice.provider,
          voiceId: voice.voice_id,
          text: flags.text,
          outputPath: flags.out,
          rate: flags.rate ?? voice.rate,
          pitch: flags.pitch ?? voice.pitch,
          subtitlesPath: flags.subtitles,
          fitDurationSec: flags.duration ? Number(flags.duration) : undefined,
          ambientDrone: flags.ambient === 'true',
        });
        console.log(JSON.stringify({ voice: voice.slug, ...result }, null, 2));
        break;
      }
      case 'voice:vs-health': {
        const health = await checkVoiceStudioHealth();
        console.log(JSON.stringify(health, null, 2));
        break;
      }
      case 'voice:vs-sync': {
        const discovered = await listVoiceStudioVoices();
        const synced = [];
        const keepSlugs: string[] = [];
        for (const v of discovered) {
          const slugBase = v.name
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') || v.id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          const slug = `vs-${slugBase}`;
          keepSlugs.push(slug);
          const saved = db.upsertVoiceProfile({
            slug,
            name: `${v.name} (VoiceStudio Local)`,
            provider: 'local-clone',
            voiceId: v.id,
            language: v.language ?? 'pt-PT',
            notes: 'Sincronizado automaticamente do VoiceStudio local (http://127.0.0.1:3900).',
          });
          synced.push(saved);
        }
        db.pruneLocalCloneVoicesExcept(keepSlugs);
        console.log(JSON.stringify({ discovered: discovered.length, synced }, null, 2));
        break;
      }
      case 'video:prep': {
        if (!flags.in || !flags['out-dir']) {
          throw new Error('Obrigatório: --in <video.mp4> e --out-dir <dir>');
        }
        const prep = await prepareTalkingHeadVideo({
          inputPath: flags.in,
          outDir: flags['out-dir'],
          noiseDb: flags.noise ?? '-32dB',
          minSilenceSec: flags['min-silence'] ? Number(flags['min-silence']) : 0.45,
          transcribe: flags['no-transcribe'] !== 'true',
        });
        console.log(JSON.stringify(prep, null, 2));
        break;
      }
      default:
        throw new Error(`Comando desconhecido: ${command}. Usa 'help' para ver a lista.`);
    }
  } finally {
    db.close();
  }
}

main().catch((err) => {
  console.error('Erro:', err instanceof Error ? err.message : err);
  process.exit(1);
});

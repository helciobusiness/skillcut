import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { generateVoiceStudioWav } from './voicestudio.js';

export interface SynthesizeOptions {
  provider: 'edge-tts' | 'local-clone' | 'elevenlabs' | 'windows-sapi';
  voiceId: string;
  text: string;
  outputPath: string;
  rate?: string;
  pitch?: string;
  subtitlesPath?: string;
  fitDurationSec?: number;
  ambientDrone?: boolean;
}

export interface SynthesizeResult {
  outputPath: string;
  subtitlesPath: string | null;
  durationSec: number;
  provider: string;
  voiceId: string;
}

function getDurationSec(filePath: string): number {
  try {
    const out = execFileSync(
      'ffprobe',
      ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
      { encoding: 'utf8' },
    ).trim();
    return Number.parseFloat(out) || 0;
  } catch {
    return 0;
  }
}

function postProcessAudio(
  rawPath: string,
  outAbs: string,
  fitDurationSec?: number,
  ambientDrone?: boolean,
): void {
  const ffArgs: string[] = ['-y', '-i', rawPath];

  if (ambientDrone) {
    const rawDur = getDurationSec(rawPath);
    const dur = fitDurationSec ?? Math.max(1, Math.ceil(rawDur));
    const fadeOutStart = Math.max(0, dur - 2.0);
    ffArgs.push(
      '-f',
      'lavfi',
      '-i',
      `sine=frequency=58:duration=${dur}`,
      '-filter_complex',
      `[0:a]${fitDurationSec ? `apad=whole_dur=${fitDurationSec},` : ''}volume=1.15[v];[1:a]volume=0.035,afade=t=in:d=1.0,afade=t=out:st=${fadeOutStart}:d=2.0[bg];[v][bg]amix=inputs=2:duration=first[out]`,
      '-map',
      '[out]',
      '-t',
      String(dur),
    );
  } else if (fitDurationSec) {
    ffArgs.push('-af', `apad=whole_dur=${fitDurationSec}`, '-t', String(fitDurationSec));
  }

  ffArgs.push(outAbs);
  execFileSync('ffmpeg', ffArgs, { stdio: 'pipe' });
  if (rawPath !== outAbs && fs.existsSync(rawPath)) {
    fs.unlinkSync(rawPath);
  }
}

export async function synthesizeSpeech(opts: SynthesizeOptions): Promise<SynthesizeResult> {
  const outAbs = path.resolve(opts.outputPath);
  fs.mkdirSync(path.dirname(outAbs), { recursive: true });

  if (opts.provider === 'local-clone') {
    const needsPost = Boolean(opts.fitDurationSec || opts.ambientDrone || path.extname(outAbs).toLowerCase() !== '.wav');
    const rawWav = needsPost ? `${outAbs}.raw.wav` : outAbs;

    await generateVoiceStudioWav({
      voiceId: opts.voiceId,
      text: opts.text,
      outputWavPath: rawWav,
    });

    const probeDur = getDurationSec(rawWav);
    if (probeDur <= 0) {
      throw new Error(`Áudio gerado pelo VoiceStudio em ${rawWav} não pôde ser validado pelo ffprobe.`);
    }

    if (needsPost) {
      postProcessAudio(rawWav, outAbs, opts.fitDurationSec, opts.ambientDrone);
    }

    return {
      outputPath: outAbs,
      subtitlesPath: null,
      durationSec: getDurationSec(outAbs),
      provider: opts.provider,
      voiceId: opts.voiceId,
    };
  }

  if (opts.provider !== 'edge-tts') {
    throw new Error(
      `Provedor '${opts.provider}' preparado na BD, mas ainda não configurado nesta máquina. Usa 'edge-tts' ou 'local-clone' (VoiceStudio).`,
    );
  }

  const ext = path.extname(outAbs).toLowerCase();
  const rawMp3 = ext === '.mp3' && !opts.fitDurationSec && !opts.ambientDrone ? outAbs : `${outAbs}.raw.mp3`;

  const args = [
    '-m',
    'edge_tts',
    '--voice',
    opts.voiceId,
    '--rate',
    opts.rate ?? '+0%',
    '--pitch',
    opts.pitch ?? '+0Hz',
    '--text',
    opts.text,
    '--write-media',
    rawMp3,
  ];

  let subAbs: string | null = null;
  if (opts.subtitlesPath) {
    subAbs = path.resolve(opts.subtitlesPath);
    fs.mkdirSync(path.dirname(subAbs), { recursive: true });
    args.push('--write-subtitles', subAbs);
  }

  execFileSync('python', args, { stdio: 'inherit' });

  if (rawMp3 !== outAbs) {
    postProcessAudio(rawMp3, outAbs, opts.fitDurationSec, opts.ambientDrone);
  }

  return {
    outputPath: outAbs,
    subtitlesPath: subAbs,
    durationSec: getDurationSec(outAbs),
    provider: opts.provider,
    voiceId: opts.voiceId,
  };
}

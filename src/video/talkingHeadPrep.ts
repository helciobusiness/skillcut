import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { getVoiceStudioConfig } from '../audio/voicestudio.js';

export interface SilenceInterval {
  start: number;
  end: number;
  duration: number;
}

export interface TalkingHeadPrepResult {
  inputPath: string;
  outDir: string;
  width: number;
  height: number;
  fps: number;
  durationSec: number;
  hasAudio: boolean;
  audioWavPath: string | null;
  silences: SilenceInterval[];
  transcriptJsonPath: string | null;
  transcriptText: string | null;
  manifestPath: string;
}

function parseFrameRate(raw: string): number {
  const parts = raw.split('/').map(Number);
  if (parts.length === 2 && parts[1] > 0) return Number((parts[0] / parts[1]).toFixed(2));
  return Number(raw) || 30;
}

export function probeVideo(inputPath: string) {
  const out = execFileSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'stream=codec_type,width,height,r_frame_rate:format=duration',
      '-of',
      'json',
      inputPath,
    ],
    { encoding: 'utf8' },
  );
  const parsed = JSON.parse(out) as {
    streams?: Array<{ codec_type?: string; width?: number; height?: number; r_frame_rate?: string }>;
    format?: { duration?: string };
  };
  const streams = parsed.streams ?? [];
  const videoStream = streams.find((s) => s.codec_type === 'video') ?? streams[0] ?? {};
  const hasAudio = streams.some((s) => s.codec_type === 'audio');
  return {
    width: Number(videoStream.width ?? 1920),
    height: Number(videoStream.height ?? 1080),
    fps: parseFrameRate(String(videoStream.r_frame_rate ?? '30/1')),
    durationSec: Number.parseFloat(String(parsed.format?.duration ?? '0')) || 0,
    hasAudio,
  };
}

export function detectSilences(
  inputPath: string,
  noiseDb: string = '-32dB',
  minSilenceSec: number = 0.45,
): SilenceInterval[] {
  const res = spawnSync(
    'ffmpeg',
    [
      '-i',
      inputPath,
      '-af',
      `silencedetect=noise=${noiseDb}:d=${minSilenceSec}`,
      '-f',
      'null',
      '-',
    ],
    { encoding: 'utf8' },
  );
  const stderr = res.stderr || '';
  const silences: SilenceInterval[] = [];
  let pendingStart: number | null = null;

  for (const line of stderr.split(/\r?\n/)) {
    const startMatch = line.match(/silence_start:\s*([0-9.]+)/);
    if (startMatch) {
      pendingStart = Number.parseFloat(startMatch[1]);
    }
    const endMatch = line.match(/silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/);
    if (endMatch) {
      const end = Number.parseFloat(endMatch[1]);
      const duration = Number.parseFloat(endMatch[2]);
      silences.push({
        start: pendingStart ?? Math.max(0, Number((end - duration).toFixed(3))),
        end,
        duration,
      });
      pendingStart = null;
    }
  }
  return silences;
}

export async function prepareTalkingHeadVideo(opts: {
  inputPath: string;
  outDir: string;
  noiseDb?: string;
  minSilenceSec?: number;
  transcribe?: boolean;
}): Promise<TalkingHeadPrepResult> {
  const inputAbs = path.resolve(opts.inputPath);
  if (!fs.existsSync(inputAbs)) {
    throw new Error(`Vídeo de entrada não encontrado: ${inputAbs}`);
  }

  const outAbs = path.resolve(opts.outDir);
  fs.mkdirSync(outAbs, { recursive: true });

  const meta = probeVideo(inputAbs);
  const silences = meta.hasAudio
    ? detectSilences(inputAbs, opts.noiseDb ?? '-32dB', opts.minSilenceSec ?? 0.45)
    : [];

  // Extract clean 16kHz mono WAV for Whisper transcription & audio analysis (when audio stream exists)
  let audioWavPath: string | null = null;
  if (meta.hasAudio) {
    audioWavPath = path.join(outAbs, 'speech_16k.wav');
    execFileSync(
      'ffmpeg',
      ['-y', '-i', inputAbs, '-vn', '-ac', '1', '-ar', '16000', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=4', audioWavPath],
      { stdio: 'pipe' },
    );
  }

  // Optionally transcribe with local VoiceStudio Whisper (if running on http://127.0.0.1:3900)
  let transcriptJsonPath: string | null = null;
  let transcriptText: string | null = null;

  if (opts.transcribe !== false && audioWavPath) {
    const vs = getVoiceStudioConfig();
    try {
      const health = await fetch(`${vs.baseUrl}/health`);
      if (health.ok) {
        const outJson = path.join(outAbs, 'transcript_whisper.json');
        const curlArgs = [
          '-s',
          '-X',
          'POST',
          `${vs.baseUrl}/v1/audio/transcriptions`,
          '-F',
          `file=@${audioWavPath}`,
          '-F',
          'model=whisper-1',
          '-F',
          'response_format=verbose_json',
          '-o',
          outJson,
        ];
        if (vs.apiKey) {
          curlArgs.push('-H', `Authorization: Bearer ${vs.apiKey}`);
        }
        execFileSync('curl.exe', curlArgs, { stdio: 'pipe' });
        if (fs.existsSync(outJson) && fs.statSync(outJson).size > 2) {
          const parsed = JSON.parse(fs.readFileSync(outJson, 'utf8')) as { text?: string };
          transcriptJsonPath = outJson;
          transcriptText = parsed.text ?? null;
        }
      }
    } catch {
      // VoiceStudio offline — continue cleanly without failing prep
    }
  }

  const result: TalkingHeadPrepResult = {
    inputPath: inputAbs,
    outDir: outAbs,
    width: meta.width,
    height: meta.height,
    fps: meta.fps,
    durationSec: meta.durationSec,
    hasAudio: meta.hasAudio,
    audioWavPath,
    silences,
    transcriptJsonPath,
    transcriptText,
    manifestPath: path.join(outAbs, 'prep_manifest.json'),
  };

  fs.writeFileSync(result.manifestPath, JSON.stringify(result, null, 2), 'utf8');
  return result;
}

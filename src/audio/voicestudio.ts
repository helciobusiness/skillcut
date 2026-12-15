import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import path from 'node:path';

export interface VoiceStudioConfig {
  baseUrl: string;
  apiKey?: string;
}

export function getVoiceStudioConfig(): VoiceStudioConfig {
  const baseUrl = (process.env.VOICESTUDIO_URL || 'http://127.0.0.1:3900').replace(/\/+$/, '');
  const apiKey = process.env.VOICESTUDIO_API_KEY || process.env.OMNIVOICE_API_KEY || undefined;
  return { baseUrl, apiKey };
}

function buildHeaders(config: VoiceStudioConfig, contentType?: string): Record<string, string> {
  const headers: Record<string, string> = {};
  if (contentType) headers['Content-Type'] = contentType;
  if (config.apiKey) headers['Authorization'] = `Bearer ${config.apiKey}`;
  return headers;
}

export async function checkVoiceStudioHealth(config: VoiceStudioConfig = getVoiceStudioConfig()) {
  const url = `${config.baseUrl}/health`;
  try {
    const res = await fetch(url, { headers: buildHeaders(config) });
    const text = await res.text();
    let body: unknown = text;
    try {
      body = JSON.parse(text);
    } catch {
      // keep raw text
    }
    return { ok: res.ok, status: res.status, url, body };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      url,
      error: err instanceof Error ? err.message : String(err),
      hint: 'Abre a app VoiceStudio no Windows para iniciar o backend local em http://127.0.0.1:3900.',
    };
  }
}

export interface DiscoveredVoice {
  id: string;
  name: string;
  language?: string;
  raw: Record<string, unknown>;
}

export async function listVoiceStudioVoices(
  config: VoiceStudioConfig = getVoiceStudioConfig(),
): Promise<DiscoveredVoice[]> {
  // Prefer native /profiles (returns user cloned/designed profiles cleanly without OpenAI aliases)
  try {
    const profRes = await fetch(`${config.baseUrl}/profiles`, {
      headers: buildHeaders(config),
    });
    if (profRes.ok) {
      const profiles = (await profRes.json()) as Record<string, unknown>[];
      if (Array.isArray(profiles)) {
        return profiles
          .filter((p) => Number(p.is_demo ?? 0) !== 1)
          .map((p) => ({
            id: String(p.id ?? ''),
            name: String(p.name ?? p.id ?? ''),
            language: p.language && p.language !== 'Auto' ? String(p.language) : 'pt-PT',
            raw: p,
          }))
          .filter((v) => v.id.length > 0);
      }
    }
  } catch {
    // Fallback to OpenAI-compatible /v1/audio/voices below
  }

  const res = await fetch(`${config.baseUrl}/v1/audio/voices`, {
    headers: buildHeaders(config),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`VoiceStudio /v1/audio/voices falhou (${res.status}): ${body.slice(0, 300)}`);
  }
  const data = (await res.json()) as unknown;
  const items: Record<string, unknown>[] = Array.isArray(data)
    ? data
    : Array.isArray((data as Record<string, unknown>)?.voices)
      ? ((data as Record<string, unknown>).voices as Record<string, unknown>[])
      : Array.isArray((data as Record<string, unknown>)?.data)
        ? ((data as Record<string, unknown>).data as Record<string, unknown>[])
        : [];

  return items
    .filter((item) => item.type !== 'openai_alias' && item.id !== 'demo0001')
    .map((item) => {
      const id = String(item.id ?? item.profile_id ?? item.voice_id ?? item.name ?? '');
      const name = String(item.name ?? item.label ?? id);
      const language = item.language ? String(item.language) : undefined;
      return { id, name, language, raw: item };
    })
    .filter((v) => v.id.length > 0);
}

export async function generateVoiceStudioWav(params: {
  voiceId: string;
  text: string;
  outputWavPath: string;
  config?: VoiceStudioConfig;
  timeoutMs?: number;
}): Promise<string> {
  const config = params.config ?? getVoiceStudioConfig();
  const url = new URL(`${config.baseUrl}/v1/audio/speech`);
  const payload = JSON.stringify({
    model: 'tts-1',
    voice: params.voiceId,
    input: params.text,
    response_format: 'wav',
  });
  const headers: Record<string, string> = {
    ...buildHeaders(config, 'application/json'),
    'Content-Length': String(Buffer.byteLength(payload, 'utf8')),
  };

  const { statusCode, contentType, body } = await new Promise<{
    statusCode: number;
    contentType: string;
    body: Buffer;
  }>((resolve, reject) => {
    const client = url.protocol === 'https:' ? https : http;
    const req = client.request(
      url,
      {
        method: 'POST',
        headers,
        timeout: params.timeoutMs ?? 900_000, // 15 min for CPU synthesis / first model load
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode ?? 0,
            contentType: String(res.headers['content-type'] || ''),
            body: Buffer.concat(chunks),
          });
        });
      },
    );
    req.on('timeout', () => {
      req.destroy(new Error(`Timeout após ${Math.round((params.timeoutMs ?? 900_000) / 1000)}s a aguardar síntese do VoiceStudio.`));
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });

  if (statusCode < 200 || statusCode >= 300) {
    throw new Error(`VoiceStudio /v1/audio/speech falhou (${statusCode}): ${body.toString('utf8').slice(0, 400)}`);
  }

  if (contentType.includes('application/json') || contentType.includes('text/')) {
    throw new Error(`VoiceStudio devolveu resposta não-áudio (${contentType}): ${body.toString('utf8').slice(0, 400)}`);
  }

  if (body.length < 44) {
    throw new Error(`Ficheiro WAV devolvido pelo VoiceStudio é inválido (${body.length} bytes).`);
  }

  const outAbs = path.resolve(params.outputWavPath);
  fs.mkdirSync(path.dirname(outAbs), { recursive: true });
  fs.writeFileSync(outAbs, body);
  return outAbs;
}

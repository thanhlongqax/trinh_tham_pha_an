import { Buffer } from 'node:buffer';
import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const UPSTREAM_URL = 'https://translate.googleapis.com/translate_tts';
const CACHE_LIMIT = 100;
const audioCache = new Map();

async function synthesizeCloudVietnamese(text) {
  const upstreamUrl = new URL(UPSTREAM_URL);
  upstreamUrl.searchParams.set('ie', 'UTF-8');
  upstreamUrl.searchParams.set('client', 'gtx');
  upstreamUrl.searchParams.set('tl', 'vi');
  upstreamUrl.searchParams.set('q', text);

  const response = await fetch(upstreamUrl, {
    headers: {
      Referer: 'https://translate.google.com/',
      'User-Agent': 'Mozilla/5.0',
      'Accept-Language': 'vi-VN,vi;q=0.9',
    },
    signal: AbortSignal.timeout(8000),
  });

  const contentType = response.headers.get('content-type') || '';
  if (!response.ok || (!contentType.includes('audio') && !contentType.includes('mpeg'))) {
    throw new Error(`Vietnamese TTS upstream returned ${response.status} ${contentType || 'unknown content type'}`);
  }

  const audio = Buffer.from(await response.arrayBuffer());
  if (!audio.length) throw new Error('Vietnamese TTS upstream returned empty audio');
  return { audio, contentType: 'audio/mpeg' };
}

async function synthesizeOfflineVietnamese(text) {
  const tempDir = await mkdtemp(join(tmpdir(), 'vietnamese-tts-'));
  try {
    const outputPath = join(tempDir, 'voice.wav');
    await execFileAsync('espeak-ng', ['-v', 'vi', '-s', '150', '-w', outputPath, text], { timeout: 20000 });
    const audio = await readFile(outputPath);
    if (!audio.length) throw new Error('Offline Vietnamese TTS returned empty audio');
    return { audio, contentType: 'audio/wav' };
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
}

async function synthesizeVietnamese(text) {
  const cached = audioCache.get(text);
  if (cached) return cached;

  let result;
  try {
    result = await synthesizeCloudVietnamese(text);
  } catch (cloudError) {
    console.warn('[vietnamese-tts] Cloud TTS unavailable; using offline vi-VN fallback.', cloudError.message);
    try {
      result = await synthesizeOfflineVietnamese(text);
    } catch (offlineError) {
      const error = new Error(`Cloud TTS failed: ${cloudError.message}; offline TTS failed: ${offlineError.message}`);
      error.statusCode = 502;
      error.cause = offlineError;
      throw error;
    }
  }

  if (audioCache.size >= CACHE_LIMIT) audioCache.delete(audioCache.keys().next().value);
  audioCache.set(text, result);
  return result;
}

export function createVietnameseTtsMiddleware() {
  return async (req, res) => {
    try {
      const requestUrl = new URL(req.url || '', 'http://localhost');
      const text = (requestUrl.searchParams.get('q') || '').trim().slice(0, 180);
      if (!text) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'text/plain; charset=utf-8');
        res.end('Thiếu nội dung tiếng Việt cần đọc.');
        return;
      }

      const result = await synthesizeVietnamese(text);
      res.statusCode = 200;
      res.setHeader('Content-Type', result.contentType);
      res.setHeader('Content-Length', String(result.audio.length));
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.end(result.audio);
    } catch (error) {
      console.error('[vietnamese-tts]', error);
      res.statusCode = error.statusCode || 502;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end('Không thể tạo giọng đọc tiếng Việt lúc này.');
    }
  };
}

export function vietnameseTtsProxy() {
  return {
    name: 'vietnamese-tts-proxy',
    configureServer(server) {
      server.middlewares.use('/api/vietnamese-tts', createVietnameseTtsMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/vietnamese-tts', createVietnameseTtsMiddleware());
    },
  };
}

import { Buffer } from 'node:buffer';

const UPSTREAM_URL = 'https://translate.googleapis.com/translate_tts';
const CACHE_LIMIT = 100;
const audioCache = new Map();

async function synthesizeVietnamese(text) {
  const cached = audioCache.get(text);
  if (cached) return cached;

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
  });

  const contentType = response.headers.get('content-type') || '';
  if (!response.ok || (!contentType.includes('audio') && !contentType.includes('mpeg'))) {
    const error = new Error(`Vietnamese TTS upstream returned ${response.status} ${contentType || 'unknown content type'}`);
    error.statusCode = 502;
    throw error;
  }

  const audio = Buffer.from(await response.arrayBuffer());
  if (!audio.length) {
    const error = new Error('Vietnamese TTS upstream returned empty audio');
    error.statusCode = 502;
    throw error;
  }

  if (audioCache.size >= CACHE_LIMIT) audioCache.delete(audioCache.keys().next().value);
  audioCache.set(text, audio);
  return audio;
}

function createVietnameseTtsMiddleware() {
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

      const audio = await synthesizeVietnamese(text);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Content-Length', String(audio.length));
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.end(audio);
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

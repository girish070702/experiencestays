import { createHash } from 'crypto';

export interface ImageForensicsResult {
  sha256Hash: string;
  perceptualHash: string;
  isBroken: boolean;
  isAiGenerated: boolean;
  aiSignals: string[];
  format: 'jpeg' | 'png' | 'webp' | 'unknown';
}

const AI_METADATA_MARKERS = [
  'midjourney',
  'dall-e',
  'dall·e',
  'stable diffusion',
  'comfyui',
  'automatic1111',
  'c2pa',
  'ai generated',
  'ai-generated',
  'leonardo.ai',
  'adobe firefly',
  'bing image creator',
  'flux.1',
];

function detectFormatAndIntegrity(buf: Buffer): {
  format: 'jpeg' | 'png' | 'webp' | 'unknown';
  isBroken: boolean;
} {
  if (!buf || buf.length < 1024) {
    return { format: 'unknown', isBroken: true };
  }

  // PNG: 8-byte signature + IEND chunk
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    const hasIend = buf.includes(Buffer.from('IEND'));
    return { format: 'png', isBroken: !hasIend };
  }

  // JPEG: SOI (FF D8) + EOI (FF D9)
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    const tail = buf.subarray(Math.max(0, buf.length - 16));
    const hasEoi = tail.includes(Buffer.from([0xff, 0xd9]));
    return { format: 'jpeg', isBroken: !hasEoi };
  }

  // WEBP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    const declaredSize = buf.readUInt32LE(4) + 8;
    return { format: 'webp', isBroken: buf.length < Math.min(declaredSize, 1024) };
  }

  return { format: 'unknown', isBroken: true };
}

/**
 * Computes a 64-bit structural perceptual hash (16 hex chars) by sampling
 * 64 evenly spaced payload buckets and comparing each against the mean.
 */
function computeStructuralHash(buf: Buffer): string {
  const start = Math.min(64, Math.floor(buf.length * 0.05));
  const end = Math.max(start + 64, Math.floor(buf.length * 0.95));
  const span = Math.max(64, end - start);
  const step = Math.max(1, Math.floor(span / 64));

  const samples: number[] = [];
  for (let i = 0; i < 64; i++) {
    const idx = Math.min(buf.length - 1, start + i * step);
    samples.push(buf[idx] ?? 0);
  }

  const mean = samples.reduce((sum, v) => sum + v, 0) / samples.length;
  let bits = 0n;
  for (let i = 0; i < 64; i++) {
    if ((samples[i] ?? 0) >= mean) {
      bits |= 1n << BigInt(63 - i);
    }
  }
  return bits.toString(16).padStart(16, '0');
}

export function hammingDistanceHex(a: string, b: string): number {
  if (!a || !b || a.length !== b.length) return 64;
  let xor = BigInt(`0x${a}`) ^ BigInt(`0x${b}`);
  let dist = 0;
  while (xor > 0n) {
    dist += Number(xor & 1n);
    xor >>= 1n;
  }
  return dist;
}

export function analyzeImageBuffer(buf: Buffer): ImageForensicsResult {
  const sha256Hash = createHash('sha256').update(buf).digest('hex');
  const { format, isBroken } = detectFormatAndIntegrity(buf);
  const perceptualHash = isBroken ? '0000000000000000' : computeStructuralHash(buf);

  // Scan header/metadata region (first 64KB) for AI generator signatures
  const metaSlice = buf.subarray(0, Math.min(buf.length, 65536)).toString('latin1').toLowerCase();
  const aiSignals = AI_METADATA_MARKERS.filter((marker) => metaSlice.includes(marker));

  return {
    sha256Hash,
    perceptualHash,
    isBroken,
    isAiGenerated: aiSignals.length > 0,
    aiSignals,
    format,
  };
}

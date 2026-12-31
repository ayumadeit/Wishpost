import { decompressFromEncodedURIComponent } from 'lz-string';
import {
  ENVELOPE_THEMES,
  EnvelopeTheme,
  LETTER_LIMITS,
  LETTER_SCHEMA_VERSION,
  LetterData,
  PAPER_STYLES,
  PaperStyle,
  SEAL_STYLES,
  WaxSealStyle,
} from '../types/letter';
import { cleanText } from './validation';

export type DecodeErrorReason =
  | 'missing'
  | 'oversized'
  | 'corrupted'
  | 'unsupported_version'
  | 'invalid';

export type DecodeLetterResult =
  | { ok: true; data: LetterData }
  | { ok: false; reason: DecodeErrorReason };

/**
 * Extracts the compressed payload from a URL hash like `#letter=ENCODED_DATA`.
 * Returns `{ found: false, encoded: null }` if the hash is unrelated.
 */
export function extractLetterFromHash(hash: string): {
  found: boolean;
  encoded: string | null;
} {
  if (!hash) return { found: false, encoded: null };
  const stripped = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!stripped) return { found: false, encoded: null };

  const params = new URLSearchParams(stripped);
  if (!params.has('letter')) {
    return { found: false, encoded: null };
  }

  const raw = params.get('letter');
  return { found: true, encoded: raw && raw.trim() ? raw.trim() : null };
}

/**
 * Safely decompresses (LZ-String) and strictly validates a shared letter payload.
 * Never throws and never executes or injects HTML.
 */
export function decodeLetter(encoded: string | null | undefined): DecodeLetterResult {
  if (!encoded || !encoded.trim()) {
    return { ok: false, reason: 'missing' };
  }

  const trimmed = encoded.trim();
  if (trimmed.length > LETTER_LIMITS.maxEncodedLength) {
    return { ok: false, reason: 'oversized' };
  }

  try {
    const json = decompressFromEncodedURIComponent(trimmed);
    if (!json) {
      return { ok: false, reason: 'corrupted' };
    }

    const parsed: unknown = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, reason: 'corrupted' };
    }

    const obj = parsed as Record<string, unknown>;

    // Check schema version (accept version 1 explicitly, reject unknown future versions)
    if (obj.version !== undefined && obj.version !== LETTER_SCHEMA_VERSION) {
      return { ok: false, reason: 'unsupported_version' };
    }

    // Strict type checks for required fields
    if (
      typeof obj.sender !== 'string' ||
      typeof obj.recipient !== 'string' ||
      typeof obj.message !== 'string'
    ) {
      return { ok: false, reason: 'invalid' };
    }

    const sender = cleanText(obj.sender, LETTER_LIMITS.sender).trim();
    const recipient = cleanText(obj.recipient, LETTER_LIMITS.recipient).trim();
    const message = cleanText(obj.message, LETTER_LIMITS.message).trim();

    if (!sender || !recipient || !message) {
      return { ok: false, reason: 'invalid' };
    }

    // Optional text fields must be strings if present
    if (obj.title !== undefined && typeof obj.title !== 'string') {
      return { ok: false, reason: 'invalid' };
    }
    if (obj.signOff !== undefined && typeof obj.signOff !== 'string') {
      return { ok: false, reason: 'invalid' };
    }
    if (obj.previewMessage !== undefined && typeof obj.previewMessage !== 'string') {
      return { ok: false, reason: 'invalid' };
    }

    // Strictly validate envelope, paper, and wax seal themes
    if (typeof obj.envelope !== 'string' || !(obj.envelope in ENVELOPE_THEMES)) {
      return { ok: false, reason: 'invalid' };
    }
    if (typeof obj.paper !== 'string' || !(obj.paper in PAPER_STYLES)) {
      return { ok: false, reason: 'invalid' };
    }
    if (typeof obj.seal !== 'string' || !(obj.seal in SEAL_STYLES)) {
      return { ok: false, reason: 'invalid' };
    }

    return {
      ok: true,
      data: {
        version: LETTER_SCHEMA_VERSION,
        sender,
        recipient,
        title: cleanText(obj.title ?? '', LETTER_LIMITS.title).trim(),
        message,
        signOff: cleanText(obj.signOff ?? '', LETTER_LIMITS.signOff).trim(),
        envelope: obj.envelope as EnvelopeTheme,
        paper: obj.paper as PaperStyle,
        seal: obj.seal as WaxSealStyle,
        previewMessage: cleanText(obj.previewMessage ?? '', LETTER_LIMITS.previewMessage).trim(),
      },
    };
  } catch {
    return { ok: false, reason: 'corrupted' };
  }
}

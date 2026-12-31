import { compressToEncodedURIComponent } from 'lz-string';
import {
  ENVELOPE_THEMES,
  LETTER_LIMITS,
  LETTER_SCHEMA_VERSION,
  LetterData,
  PAPER_STYLES,
  SEAL_STYLES,
} from '../types/letter';
import { cleanText, validateLetterData } from './validation';

/**
 * Serialises, validates, and compresses a LetterData object using LZ-String
 * into a URL-safe string suitable for `#letter=...`.
 * Note: Compression reduces URL length — it does NOT encrypt the message.
 */
export function encodeLetter(data: LetterData): string {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid letter data. Please check your form and try again.');
  }

  const validation = validateLetterData(data);
  if (!validation.isValid) {
    const firstError = Object.values(validation.errors)[0];
    throw new Error(firstError || 'Please complete all required fields before sealing.');
  }

  if (!(data.envelope in ENVELOPE_THEMES)) {
    throw new Error('Invalid envelope theme selected.');
  }
  if (!(data.paper in PAPER_STYLES)) {
    throw new Error('Invalid paper style selected.');
  }
  if (!(data.seal in SEAL_STYLES)) {
    throw new Error('Invalid wax seal selected.');
  }

  const signOff = cleanText(data.signOff ?? '', LETTER_LIMITS.signOff).trim();

  const payload: LetterData = {
    version: LETTER_SCHEMA_VERSION,
    sender: cleanText(data.sender, LETTER_LIMITS.sender).trim(),
    recipient: cleanText(data.recipient, LETTER_LIMITS.recipient).trim(),
    title: cleanText(data.title, LETTER_LIMITS.title).trim(),
    message: cleanText(data.message, LETTER_LIMITS.message).trim(),
    ...(signOff ? { signOff } : {}),
    envelope: data.envelope,
    paper: data.paper,
    seal: data.seal,
    previewMessage: cleanText(data.previewMessage ?? '', LETTER_LIMITS.previewMessage).trim(),
  };

  const json = JSON.stringify(payload);
  const compressed = compressToEncodedURIComponent(json);

  if (!compressed) {
    throw new Error('Could not encode your letter. Please try again.');
  }

  if (compressed.length > LETTER_LIMITS.maxEncodedLength) {
    throw new Error(
      'This letter is a bit too long for a shareable link. Please shorten your message slightly.',
    );
  }

  return compressed;
}

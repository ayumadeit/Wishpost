import { LetterData } from '../types/letter';
import { encodeLetter } from './encodeLetter';

const MAX_SHARE_URL_LENGTH = 3500;

/**
 * Generates an absolute hash-based shareable Wishpost URL:
 *   `${window.location.origin}/#letter=COMPRESSED_ENCODED_DATA`
 *
 * Uses `window.location.origin` so it automatically works on localhost,
 * Vercel previews, and production domains with no hardcoded URLs.
 */
export function generateShareLink(data: LetterData): {
  url: string;
  encoded: string;
} {
  const encoded = encodeLetter(data);
  const origin =
    typeof window !== 'undefined' ? window.location.origin : '';
  const url = `${origin}/#letter=${encoded}`;

  if (url.length > MAX_SHARE_URL_LENGTH) {
    throw new Error(
      'This letter creates a link that is a bit too long for some messaging apps. Please shorten your wish slightly.',
    );
  }

  return { url, encoded };
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

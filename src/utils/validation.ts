import {
  EnvelopeTheme,
  LETTER_LIMITS,
  LetterData,
  PaperStyle,
  WaxSealStyle,
} from '../types/letter';

const VALID_ENVELOPES: EnvelopeTheme[] = ['cream', 'berry', 'sky', 'lavender'];
const VALID_PAPERS: PaperStyle[] = ['classic', 'vintage', 'minimal'];
const VALID_SEALS: WaxSealStyle[] = ['heart', 'star', 'flower'];

export interface ValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof LetterData, string>>;
}

export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').replace(/\r/g, '\n').slice(0, maxLength);
}

export function validateLetterData(data: Partial<LetterData>): ValidationResult {
  const errors: Partial<Record<keyof LetterData, string>> = {};

  const sender = (data.sender ?? '').trim();
  const recipient = (data.recipient ?? '').trim();
  const message = (data.message ?? '').trim();
  const title = (data.title ?? '').trim();
  const signOff = (data.signOff ?? '').trim();
  const previewMessage = (data.previewMessage ?? '').trim();

  if (!sender) {
    errors.sender = 'Please add your name so they know who sent it.';
  } else if (sender.length > LETTER_LIMITS.sender) {
    errors.sender = `Keep your name under ${LETTER_LIMITS.sender} characters.`;
  }

  if (!recipient) {
    errors.recipient = 'Who is this little letter for?';
  } else if (recipient.length > LETTER_LIMITS.recipient) {
    errors.recipient = `Keep the recipient's name under ${LETTER_LIMITS.recipient} characters.`;
  }

  if (!message) {
    errors.message = 'Write a little wish before sealing your envelope!';
  } else if (data.message && data.message.length > LETTER_LIMITS.message) {
    errors.message = `Your wish is a tiny bit too long (max ${LETTER_LIMITS.message} characters).`;
  }

  if (title.length > LETTER_LIMITS.title) {
    errors.title = `Keep the title under ${LETTER_LIMITS.title} characters.`;
  }

  if (signOff.length > LETTER_LIMITS.signOff) {
    errors.signOff = `Keep your sign-off under ${LETTER_LIMITS.signOff} characters.`;
  }

  if (previewMessage.length > LETTER_LIMITS.previewMessage) {
    errors.previewMessage = `Keep the envelope note under ${LETTER_LIMITS.previewMessage} characters.`;
  }

  if (data.envelope && !VALID_ENVELOPES.includes(data.envelope)) {
    errors.envelope = 'Please pick one of the envelope styles.';
  }

  if (data.paper && !VALID_PAPERS.includes(data.paper)) {
    errors.paper = 'Please pick one of the paper styles.';
  }

  if (data.seal && !VALID_SEALS.includes(data.seal)) {
    errors.seal = 'Please pick one of the wax seals.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function normalizeLetterData(raw: unknown): LetterData | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;

  const sender = cleanText(obj.sender, LETTER_LIMITS.sender).trim();
  const recipient = cleanText(obj.recipient, LETTER_LIMITS.recipient).trim();
  const message = cleanText(obj.message, LETTER_LIMITS.message).trim();
  const title = cleanText(obj.title, LETTER_LIMITS.title).trim();
  const previewMessage = cleanText(obj.previewMessage, LETTER_LIMITS.previewMessage).trim();

  if (!sender || !recipient || !message) return null;

  const envelope: EnvelopeTheme =
    typeof obj.envelope === 'string' && VALID_ENVELOPES.includes(obj.envelope as EnvelopeTheme)
      ? (obj.envelope as EnvelopeTheme)
      : 'cream';

  const paper: PaperStyle =
    typeof obj.paper === 'string' && VALID_PAPERS.includes(obj.paper as PaperStyle)
      ? (obj.paper as PaperStyle)
      : 'classic';

  const seal: WaxSealStyle =
    typeof obj.seal === 'string' && VALID_SEALS.includes(obj.seal as WaxSealStyle)
      ? (obj.seal as WaxSealStyle)
      : 'heart';

  return {
    sender,
    recipient,
    title,
    message,
    envelope,
    paper,
    seal,
    previewMessage,
  };
}

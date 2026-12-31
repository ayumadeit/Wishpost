export type EnvelopeTheme = 'cream' | 'berry' | 'sky' | 'lavender';
export type PaperStyle = 'classic' | 'vintage' | 'minimal';
export type WaxSealStyle = 'heart' | 'star' | 'flower';

export const LETTER_SCHEMA_VERSION = 1 as const;

export interface LetterData {
  version?: number;
  sender: string;
  recipient: string;
  title: string;
  message: string;
  signOff?: string;
  envelope: EnvelopeTheme;
  paper: PaperStyle;
  seal: WaxSealStyle;
  previewMessage?: string;
}

export interface EnvelopeThemeConfig {
  id: EnvelopeTheme;
  label: string;
  description: string;
  body: string;
  bodyDark: string;
  flapTop: string;
  flapLeft: string;
  flapRight: string;
  flapBottom: string;
  inner: string;
  border: string;
  accent: string;
  pageBg: string;
  text: string;
}

export const ENVELOPE_THEMES: Record<EnvelopeTheme, EnvelopeThemeConfig> = {
  cream: {
    id: 'cream',
    label: 'Cloud Cream',
    description: 'Warm, soft & timeless',
    body: '#FFF7E9',
    bodyDark: '#F2E2C4',
    flapTop: '#FCEFD9',
    flapLeft: '#F7E7C9',
    flapRight: '#F3DFBC',
    flapBottom: '#F9EEDB',
    inner: '#EEDAB7',
    border: '#24222D',
    accent: '#87394A',
    pageBg: '#C9C5F2',
    text: '#24222D',
  },
  berry: {
    id: 'berry',
    label: 'Berry Pop',
    description: 'Sweet rosy blush',
    body: '#F6C8D0',
    bodyDark: '#E8A7B3',
    flapTop: '#F9D6DC',
    flapLeft: '#F0B6C1',
    flapRight: '#E9AAB6',
    flapBottom: '#F5C4CD',
    inner: '#DF97A5',
    border: '#24222D',
    accent: '#87394A',
    pageBg: '#FFF7E9',
    text: '#24222D',
  },
  sky: {
    id: 'sky',
    label: 'Sky Dream',
    description: 'Breezy pastel blue',
    body: '#B7DFEF',
    bodyDark: '#92CAE2',
    flapTop: '#CAE9F5',
    flapLeft: '#A3D4E9',
    flapRight: '#96CAE1',
    flapBottom: '#BFE2F1',
    inner: '#81BAD5',
    border: '#24222D',
    accent: '#87394A',
    pageBg: '#F6C8D0',
    text: '#24222D',
  },
  lavender: {
    id: 'lavender',
    label: 'Lavender Haze',
    description: 'Dreamy twilight lilac',
    body: '#D1CEF5',
    bodyDark: '#B3ACEB',
    flapTop: '#DFDCF9',
    flapLeft: '#C0B9F0',
    flapRight: '#B4ADE9',
    flapBottom: '#CFCBF4',
    inner: '#A49BE2',
    border: '#24222D',
    accent: '#87394A',
    pageBg: '#A9D5E8',
    text: '#24222D',
  },
};

export interface PaperStyleConfig {
  id: PaperStyle;
  label: string;
  description: string;
  className: string;
  swatchBg: string;
  borderColor: string;
  accentColor: string;
}

export const PAPER_STYLES: Record<PaperStyle, PaperStyleConfig> = {
  classic: {
    id: 'classic',
    label: 'Classic',
    description: 'Crisp stationery & heart corners',
    className: 'paper-classic',
    swatchBg: '#FFFEFA',
    borderColor: '#E8D8C2',
    accentColor: '#87394A',
  },
  vintage: {
    id: 'vintage',
    label: 'Vintage',
    description: 'Lined parchment & warm charm',
    className: 'paper-vintage',
    swatchBg: '#FBF0D9',
    borderColor: '#D6BE96',
    accentColor: '#7A4F2B',
  },
  minimal: {
    id: 'minimal',
    label: 'Minimal',
    description: 'Clean white & modern calm',
    className: 'paper-minimal',
    swatchBg: '#FFFFFF',
    borderColor: '#D9D6EB',
    accentColor: '#5B5491',
  },
};

export interface SealStyleConfig {
  id: WaxSealStyle;
  label: string;
  color: string;
  colorLight: string;
  colorDark: string;
  iconColor: string;
}

export const SEAL_STYLES: Record<WaxSealStyle, SealStyleConfig> = {
  heart: {
    id: 'heart',
    label: 'Heart',
    color: '#87394A',
    colorLight: '#A84B5F',
    colorDark: '#642634',
    iconColor: '#F6C8D0',
  },
  star: {
    id: 'star',
    label: 'Star',
    color: '#D89B2B',
    colorLight: '#F0BC4D',
    colorDark: '#A87419',
    iconColor: '#FFF7E9',
  },
  flower: {
    id: 'flower',
    label: 'Flower',
    color: '#E06B5D',
    colorLight: '#F48B7D',
    colorDark: '#B34C40',
    iconColor: '#FFF7E9',
  },
};

export const LETTER_LIMITS = {
  sender: 50,
  recipient: 50,
  title: 90,
  message: 1000,
  signOff: 40,
  previewMessage: 80,
  maxEncodedLength: 4000,
} as const;

export const DEFAULT_LETTER_FORM: LetterData = {
  sender: '',
  recipient: '',
  title: '',
  message: '',
  signOff: '',
  envelope: 'cream',
  paper: 'classic',
  seal: 'heart',
  previewMessage: '',
};

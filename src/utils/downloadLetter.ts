import { ENVELOPE_THEMES, LetterData, PAPER_STYLES } from '../types/letter';

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push('');
      continue;
    }
    const words = para.split(/\s+/);
    let current = '';

    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
  }

  return lines;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function downloadLetterAsImage(letter: LetterData): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const width = 1080;
  const paddingX = 96;
  const cardMargin = 72;
  const cardWidth = width - cardMargin * 2;
  const contentWidth = cardWidth - paddingX * 2;

  const measureCanvas = document.createElement('canvas');
  const mctx = measureCanvas.getContext('2d');
  if (!mctx) return;

  mctx.font = '500 32px "DM Sans", sans-serif';
  const bodyLines = wrapText(mctx, letter.message, contentWidth);

  const hasTitle = Boolean(letter.title && letter.title.trim());
  const lineHeight = 52;
  const contentHeight =
    140 + // header
    90 + // Dear...
    (hasTitle ? 72 : 0) +
    bodyLines.length * lineHeight +
    150 + // With love + sender
    100; // footer

  const cardHeight = Math.max(1160, contentHeight + 130);
  const height = cardHeight + cardMargin * 2;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const envTheme = ENVELOPE_THEMES[letter.envelope];
  const paperTheme = PAPER_STYLES[letter.paper];

  // Outer pastel backdrop
  ctx.fillStyle = envTheme.pageBg;
  ctx.fillRect(0, 0, width, height);

  // Soft dot texture
  ctx.fillStyle = 'rgba(255, 254, 250, 0.32)';
  for (let x = 24; x < width; x += 48) {
    for (let y = 24; y < height; y += 48) {
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Card drop shadow
  ctx.fillStyle = 'rgba(36, 34, 45, 0.14)';
  roundRectPath(ctx, cardMargin, cardMargin + 12, cardWidth, cardHeight, 44);
  ctx.fill();

  // Card background
  ctx.fillStyle = paperTheme.swatchBg;
  roundRectPath(ctx, cardMargin, cardMargin, cardWidth, cardHeight, 44);
  ctx.fill();

  // Card border
  ctx.strokeStyle = '#24222D';
  ctx.lineWidth = 4;
  roundRectPath(ctx, cardMargin, cardMargin, cardWidth, cardHeight, 44);
  ctx.stroke();

  // Decorative inner border
  ctx.strokeStyle = paperTheme.borderColor;
  ctx.lineWidth = 3;
  ctx.setLineDash(letter.paper === 'classic' ? [10, 8] : []);
  roundRectPath(ctx, cardMargin + 26, cardMargin + 26, cardWidth - 52, cardHeight - 52, 28);
  ctx.stroke();
  ctx.setLineDash([]);

  // Vintage lines
  if (letter.paper === 'vintage') {
    ctx.strokeStyle = 'rgba(135, 92, 46, 0.12)';
    ctx.lineWidth = 2;
    for (let ly = cardMargin + 360; ly < cardMargin + cardHeight - 150; ly += lineHeight) {
      ctx.beginPath();
      ctx.moveTo(cardMargin + 64, ly);
      ctx.lineTo(cardMargin + cardWidth - 64, ly);
      ctx.stroke();
    }
  }

  const startX = cardMargin + paddingX;
  let y = cardMargin + 110;

  // Eyebrow
  ctx.fillStyle = paperTheme.accentColor;
  ctx.font = '700 22px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('A LITTLE LETTER FOR YOU', width / 2, y);

  // Small heart divider
  y += 38;
  ctx.fillStyle = paperTheme.accentColor;
  ctx.font = '600 24px "DM Sans", sans-serif';
  ctx.fillText('♡', width / 2, y);

  // Greeting
  y += 78;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#24222D';
  ctx.font = '700 50px "Caveat", cursive';
  ctx.fillText(`Dear ${letter.recipient},`, startX, y);

  // Optional title
  if (hasTitle) {
    y += 66;
    ctx.fillStyle = paperTheme.accentColor;
    ctx.font = '700 38px "Fredoka", "DM Sans", sans-serif';
    ctx.fillText(letter.title, startX, y);
  }

  // Body message
  y += 68;
  ctx.fillStyle = '#24222D';
  ctx.font = '500 32px "DM Sans", sans-serif';
  for (const line of bodyLines) {
    if (line) {
      ctx.fillText(line, startX, y);
    }
    y += lineHeight;
  }

  // Sign-off
  y += 56;
  ctx.fillStyle = '#544F63';
  ctx.font = '600 40px "Caveat", cursive';
  ctx.fillText(letter.signOff?.trim() || 'With love,', startX, y);

  y += 56;
  ctx.fillStyle = '#24222D';
  ctx.font = '700 48px "Fredoka", "DM Sans", sans-serif';
  ctx.fillText(letter.sender, startX, y);

  // Signature footer
  ctx.textAlign = 'center';
  ctx.fillStyle = '#544F63';
  ctx.font = '500 22px "DM Sans", sans-serif';
  ctx.fillText('Delivered with love. — wishpost.', width / 2, cardMargin + cardHeight - 58);

  // Trigger download
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  const safeName = letter.recipient.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24) || 'friend';
  link.download = `wishpost-for-${safeName}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

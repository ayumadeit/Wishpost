<p align="center">
  <img src="./public/wishpost-logo.svg" alt="wishpost. — Every wish deserves a little envelope." width="560" />
</p>

<p align="center">
  <strong>Letters, delivered differently.</strong><br />
  Write personalised wishes, customise an adorable digital envelope, seal it with wax, and share a single link — no accounts, no database, no backend required.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=24222D" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=24222D" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Zero_Backend-LZ--String-FFE17B?style=flat-square" alt="Zero Backend" />
</p>

---

## ✨ Features

- **Playful landing page** with a custom illustrated envelope mascot, floating stickers, scalloped cream section, and a warm pastel palette.
- **Letter studio (`/create`)** with a live envelope/letter preview, stationery-lined textarea, 1000-character counter, inline validation, and preserved paragraph breaks.
- **Customisable everything**:
  - **4 envelope themes**: *Cloud Cream*, *Berry Pop*, *Sky Dream*, *Lavender Haze*
  - **3 paper styles**: *Classic*, *Vintage*, *Minimal*
  - **3 wax seals**: *Heart*, *Star*, *Flower*
  - **Custom sign-off**: write your own closing (defaults to *"With love,"*)
  - **Optional envelope preview note** for the front of the envelope
- **Zero-backend shareable links (`/#letter=...`)**: JSON serialisation + **LZ-String** compression stored right inside the URL hash with strict `version: 1` schema validation.
- **Interactive 3D recipient experience**: Break the wax seal, watch the top flap unfold in 3D, slide out the letter, and read on warm textured paper with subtle confetti, optional Web Audio sound effects (off by default), PNG image export, and replay.
- **Mobile-friendly & accessible**: Fluid envelopes, responsive layouts, keyboard-friendly controls, and `prefers-reduced-motion` support.
- **Graceful error states** for missing, corrupted, oversized, or unsupported links.

## 🔗 How Link Sharing Works

Wishpost is **100% frontend-only** — the entire letter lives inside its shareable link:

```text
https://<your-domain>/#letter=COMPRESSED_ENCODED_DATA
```

```json
{
  "version": 1,
  "sender": "Ayush",
  "recipient": "Sam",
  "title": "A little note for 2027!",
  "message": "Happy New Year! Wishing you an amazing year ahead.",
  "signOff": "With love,",
  "previewMessage": "You've got a little surprise!",
  "envelope": "lavender",
  "paper": "classic",
  "seal": "heart"
}
```

1. **Encode**: Validates fields, attaches `version: 1`, serialises to JSON, and compresses with `lz-string` (`compressToEncodedURIComponent`).
2. **Share**: Generates `${window.location.origin}/#letter=...` with Clipboard API copy (plus manual fallback) and native `navigator.share()`.
3. **Decode**: On app load, detects `#letter=...` in `window.location.hash`, decompresses and strictly validates schema/version/themes, and renders the recipient's animated envelope directly.

> **Privacy note:** URL compression shrinks link length — it is **not** encryption. Anyone who possesses the link can read its contents.

## 🛠 Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**
- **React Router v6**
- **lz-string**

## 🚀 Local Development

```bash
git clone https://github.com/ayumadeit/Wishpost.git
cd Wishpost
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## 👤 Creator

Built by **Ayush** — [Connect on LinkedIn](https://www.linkedin.com/in/ayush-linked) · [GitHub Repo](https://github.com/ayumadeit/Wishpost)

---

<p align="center">
  <em>Write it. Seal it. Send a little happiness.</em> © 2027 Wishpost.
</p>

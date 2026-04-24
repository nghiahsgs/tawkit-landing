# Research: Next.js 14 App Router — Landing Page SEO, shadcn/ui, Terminal Pattern

Retrieved: 2026-04-23  
Sources: nextjs.org/docs (v16.2.4 latest), ui.shadcn.com, fonts.google.com

---

## 1. Metadata API (App Router)

**`app/layout.tsx`** — root-level, sets title template + defaults:

```tsx
// app/layout.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://taw-kit.com'),
  title: {
    template: '%s | taw-kit',
    default: 'taw-kit — Bộ công cụ Claude Code cho dev Việt',
  },
  description: 'taw-kit giúp bạn deploy nhanh hơn với Claude Code. Dành cho lập trình viên Việt Nam.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    siteName: 'taw-kit',
    locale: 'vi_VN',
    type: 'website',
    url: '/',
    images: [
      {
        url: '/og-image.png', // resolves to https://taw-kit.com/og-image.png
        width: 1200,
        height: 630,
        alt: 'taw-kit — Claude Code toolkit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
}
```

**`app/page.tsx`** — page-level overrides (title only; OG is inherited from layout):

```tsx
// app/page.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Trang chủ', // renders as "Trang chủ | taw-kit"
  alternates: { canonical: '/' },
}
```

**Key rules:**
- `metadataBase` must be set in root layout for relative OG image URLs to work.
- `openGraph` set on layout is **shallow-merged** — child pages that set their own `openGraph` block will wipe the images. Use a shared constant: `export const sharedOG = { images: [{ url: '/og-image.png', width: 1200, height: 630 }] }` and spread it.
- `locale: 'vi_VN'` goes inside `openGraph`, not at the top-level metadata.
- Canonical: use `alternates.canonical`, not a custom meta tag.

---

## 2. sitemap.xml + robots.txt

**`app/sitemap.ts`** (single-page):

```ts
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://taw-kit.com',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
```

**`app/robots.ts`**:

```ts
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://taw-kit.com/sitemap.xml',
  }
}
```

Both are cached by default at build time unless request-time APIs are used.

---

## 3. OG Image Generation

Use the built-in `ImageResponse` from `next/og` (ships with Next.js — no separate `@vercel/og` install needed since Next 13.3).

**`app/opengraph-image.tsx`** with monospace font:

```tsx
import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'taw-kit — Claude Code toolkit'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  // Load local .ttf — must use readFile, not fetch, for local files
  const fontData = await readFile(
    join(process.cwd(), 'assets/fonts/JetBrainsMono-Regular.ttf')
  )

  return new ImageResponse(
    (
      <div
        style={{
          background: '#FAFAF5',        // cream
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          fontFamily: 'JetBrains Mono',
        }}
      >
        <div style={{ color: '#84CC16', fontSize: 24, marginBottom: 16 }}>
          $ taw deploy
        </div>
        <div style={{ color: '#1C1C1C', fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
          taw-kit
        </div>
        <div style={{ color: '#6B7280', fontSize: 28, marginTop: 16 }}>
          Claude Code toolkit cho dev Việt
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'JetBrains Mono', data: fontData, weight: 400 }],
    }
  )
}
```

**Font loading caveats:**
- `readFile` with `process.cwd()` works only in Node.js runtime (default). Edge runtime cannot access the filesystem — use `fetch()` from a CDN URL instead.
- Font file must be a `.ttf` or `.otf` binary (not WOFF/WOFF2 — Satori does not support compressed formats).
- Download JetBrains Mono TTF from Google Fonts and place in `assets/fonts/` at project root.
- `next/font` CSS variables are NOT available inside `ImageResponse` JSX — you must load fonts manually via `readFile`/`fetch`.

---

## 4. shadcn/ui Components — Minimal Install Set

```bash
# Core UI primitives
npx shadcn@latest add button
npx shadcn@latest add card

# FAQ section
npx shadcn@latest add accordion

# Email capture / contact form
npx shadcn@latest add input
npx shadcn@latest add label

# Pricing section (optional badge)
npx shadcn@latest add badge

# Nav / mobile menu (optional)
npx shadcn@latest add sheet
```

**Section mapping:**
| Section | Component(s) |
|---|---|
| Hero | `button` |
| Demo | `card` (code block uses raw `<pre>`) |
| Features | `card` |
| Pricing | `card`, `badge`, `button` |
| FAQ | `accordion` |
| Email form | `input`, `label`, `button` |
| Footer | no shadcn needed |

**Do NOT install:** `dialog`, `dropdown-menu`, `navigation-menu`, `tooltip` unless your design explicitly needs them. Each adds ~3-8 KB.

---

## 5. Terminal / Command Showcase Pattern

**Recommendation: Option (b) — Static code block with traffic-light header + CSS animation on mount.**

Rationale: Framer-motion adds ~30 KB to the client bundle. A static block with a CSS `@keyframes` typewriter on a single `<span>` is zero-dependency, works in Server Components, and avoids hydration mismatch.

```tsx
// components/TerminalShowcase.tsx  — Server Component, no 'use client'
export function TerminalShowcase() {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 font-mono text-sm overflow-hidden">
      {/* Traffic-light header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800">
        <span className="h-3 w-3 rounded-full bg-red-500" />
        <span className="h-3 w-3 rounded-full bg-yellow-500" />
        <span className="h-3 w-3 rounded-full bg-green-500" />
        <span className="ml-3 text-zinc-500 text-xs">taw-kit — bash</span>
      </div>

      {/* Command lines — static, no JS */}
      <div className="p-6 space-y-2 text-zinc-300">
        <div><span className="text-lime-400">$</span> npx taw-kit init</div>
        <div className="text-zinc-500 pl-4">✓ Initialized taw-kit in 0.3s</div>
        <div><span className="text-lime-400">$</span> taw deploy --prod</div>
        <div className="text-zinc-500 pl-4">✓ Deployed to taw-kit.com in 12s</div>
        <div className="flex items-center gap-2">
          <span className="text-lime-400">$</span>
          {/* Blinking cursor — pure CSS, no hydration risk */}
          <span className="inline-block w-2 h-4 bg-lime-400 animate-pulse" />
        </div>
      </div>
    </div>
  )
}
```

Add to `tailwind.config.ts` (already included via Tailwind's `animate-pulse`). No extra deps.

If animated typewriter is required: use `'use client'` + `useEffect` with `useState`, initialize state from `''` (not from the final string) to avoid SSR mismatch. Never derive the initial state server-side.

---

## 6. Fonts via `next/font` + Tailwind

**`app/layout.tsx`:**

```tsx
import { Fraunces, Geist, JetBrains_Mono } from 'next/font/google'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  // Fraunces is a variable font — no weight needed
})

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${fraunces.variable} ${geist.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
```

**`tailwind.config.ts`** (Tailwind v3):

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    },
  },
}
export default config
```

For **Tailwind v4** (`global.css`):

```css
@theme inline {
  --font-display: var(--font-display);
  --font-body: var(--font-body);
  --font-mono: var(--font-mono);
}
```

Usage: `className="font-display"`, `className="font-mono"`, `className="font-body"`.

**Note:** Multi-word Google Font names use underscores: `JetBrains_Mono`, `Fraunces` (single word, no underscore needed). Geist is Vercel's font, available directly in `next/font/google`.

---

## 7. Performance Checklist

- Use `next/image` with `width`/`height` for all images; add `priority` prop only to the Hero image (LCP candidate).
- `next/font` injects `<link rel="preload">` automatically — no manual preload tags needed.
- `framer-motion` ships ~30 KB gzip. If used only for typewriter: wrap in `'use client'` + `dynamic(() => import(...), { ssr: false })` so it doesn't block SSR.
- Terminal typewriter state must initialize to `''` on both server and client — never to a non-empty string. Read from `useEffect` only.
- shadcn/ui Accordion and Sheet include Radix primitives; they are already client components. Do not wrap them in an extra `'use client'` boundary.
- All shadcn components are tree-shaken — install only what you use.
- `lang="vi"` on `<html>` is required for correct screen-reader locale (also signals vi_VN to Google alongside OG locale).
- OG image at 1200×630 px. Keep under 8 MB for Facebook/LinkedIn; under 5 MB for Twitter.
- `display: 'swap'` on all fonts prevents invisible text during font load.

---

## Sources

- Metadata API: https://nextjs.org/docs/app/api-reference/functions/generate-metadata (retrieved 2026-04-23)
- sitemap.ts: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap (retrieved 2026-04-23)
- robots.ts: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots (retrieved 2026-04-23)
- opengraph-image: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image (retrieved 2026-04-23)
- next/font API: https://nextjs.org/docs/app/api-reference/components/font (retrieved 2026-04-23)
- Font optimization guide: https://nextjs.org/docs/app/getting-started/fonts (retrieved 2026-04-23)
- shadcn/ui accordion: https://ui.shadcn.com/docs/components/accordion (retrieved 2026-04-23)
- Fraunces: https://fonts.google.com/specimen/Fraunces
- JetBrains Mono: https://fonts.google.com/specimen/JetBrains+Mono

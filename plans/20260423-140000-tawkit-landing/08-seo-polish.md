# Phase 08 — SEO + Open Graph + polish

**Effort:** 0.5h
**Depends on:** 02–07

## Objective

Meta tags đầy đủ, Open Graph image sinh build-time, sitemap.xml, robots.txt, favicons, JSON-LD SoftwareApplication, Lighthouse ≥ 90, deploy Vercel.

## Acceptance criteria

- [ ] `app/layout.tsx` export `metadata` với title/description/openGraph/twitter/robots
- [ ] `app/opengraph-image.tsx` generate 1200x630 PNG ở build time (dùng `next/og` ImageResponse, render hero headline với Fraunces + lime accent)
- [ ] `app/sitemap.ts` xuất `/` (URL duy nhất) với lastModified + priority 1.0
- [ ] `app/robots.ts` allow tất cả, reference sitemap
- [ ] `app/icon.tsx` sinh favicon dynamic (chữ "t" Fraunces trên nền paper)
- [ ] JSON-LD `SoftwareApplication` inject `<Script type="application/ld+json">` trong layout
- [ ] Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO 100, Best Practices ≥ 95
- [ ] Test OG qua Twitter Card Validator + Facebook Debugger
- [ ] Deploy Vercel thành công, URL `tawkit-landing.vercel.app` live

## Files to create

```
app/opengraph-image.tsx
app/twitter-image.tsx           # same component re-export (1200x600)
app/icon.tsx
app/sitemap.ts
app/robots.ts
components/json-ld.tsx
```

## Files to modify

```
app/layout.tsx                  # metadata export + <JsonLd/>
lib/copy/vi.ts                  # meta đầy đủ
.env.example                    # NEXT_PUBLIC_SITE_URL
```

## VN copy snippet (đã khởi tạo phase 01, chốt đủ ở đây)

```ts
copy.meta = {
  title: "taw-kit — Gõ một câu, ra nguyên sản phẩm",
  title_template: "%s · taw-kit",
  description:
    "Bộ kit Claude Code: ~50 skill, 6 agent, 4 hook. Chỉ 1 lệnh /taw, bạn nói tiếng Việt — nó plan, code, test, deploy luôn. 20 phút là có sản phẩm chạy.",
  keywords: ["claude code", "taw-kit", "no-code", "vietnam", "ai coding agent", "next.js", "supabase"],
  og_alt: "taw-kit — Gõ một câu, ra nguyên sản phẩm",
  author: "theagents.work",
  locale: "vi_VN",
};
```

## OG image design (phase implementation)

- Canvas 1200x630, bg `--paper` `#F4F1EA`
- Grid lines mờ (giả replicate GridBackdrop) ở opacity 0.05
- H1 "Gõ một câu,\nra nguyên sản phẩm." Fraunces 900, 128px, ink, line-height 0.92, align-left, margin 64px
- Mark lime stroke dưới chữ "một câu" (gradient brush như hero)
- Footer OG: mono 24px "taw-kit · v0.1.0 · theagents.work" ink-soft
- Top-right corner: red BETA badge 32px mono tracked

## JSON-LD

```ts
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "taw-kit",
  "applicationCategory": "DeveloperApplication",
  "operatingSystem": "macOS, Linux, Windows (WSL2)",
  "offers": { "@type": "Offer", "url": "https://www.theagents.work/" },
  "description": copy.meta.description,
  "inLanguage": "vi-VN"
}
```

## Polish checklist

- [ ] Verify font subset latin-ext render đủ mọi dấu VN ("ợ", "ưỡ", "ặ") không hiện chữ khác
- [ ] Lazy-load ticker component qua `dynamic(() => import(...), { ssr: false })` để tránh hydration mismatch với marquee timing
- [ ] Check `prefers-reduced-motion`: ticker paused, typing-cursor static, hero stagger → instant
- [ ] Add `content-visibility: auto` cho 3 section xa dưới fold để giảm initial render
- [ ] Vercel env: set `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL`
- [ ] Run `npm run build` local trước khi push — phải pass
- [ ] Push → Vercel auto-deploy → smoke test form submit

## Todo

- [ ] Metadata export đầy đủ
- [ ] OG image route
- [ ] Twitter image route
- [ ] Dynamic icon
- [ ] sitemap + robots
- [ ] JSON-LD component
- [ ] Reduced motion final pass
- [ ] Content-visibility hint
- [ ] Lighthouse chạy local, fix findings
- [ ] Deploy Vercel, smoke test
- [ ] Submit validator (Twitter, FB)

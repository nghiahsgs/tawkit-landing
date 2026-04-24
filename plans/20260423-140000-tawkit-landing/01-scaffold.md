# Phase 01 — Scaffold + design tokens

**Effort:** 0.5h
**Depends on:** —
**Parallel-safe after:** this phase unblocks 02–07

## Objective

Khởi tạo Next.js 14 App Router + Tailwind + shadcn/ui. Cài 3 font gia đình (Fraunces, Geist, JetBrains Mono). Chuyển `.taw/design.json` thành CSS variables. Dựng `<GridBackdrop/>` baseline ruler cho toàn trang.

## Acceptance criteria

- [ ] `npm run dev` chạy, trang trắng có grid lines paper `#F4F1EA` + ink `#111111`
- [ ] Ba font load qua `next/font` (no FOUT, subset latin + latin-ext cho dấu tiếng Việt)
- [ ] CSS vars từ design.json có thể dùng như `var(--accent-lime)`, `text-ink`, `bg-paper` trong Tailwind
- [ ] `shadcn/ui` init xong, cài sẵn `button`, `input`, `label`
- [ ] `lib/copy/vi.ts` tạo, export `copy` object (rỗng hoặc chỉ có hero skeleton)

## Files to create

```
package.json
next.config.mjs
tsconfig.json
tailwind.config.ts          # extend với tokens từ design.json
postcss.config.mjs
app/layout.tsx              # <html lang="vi"> + font.variable + <GridBackdrop/>
app/page.tsx                # <main> placeholder <Hero/> etc.
app/globals.css             # @layer base { :root { --paper: ... } }
components/grid-backdrop.tsx
components/ui/button.tsx    # shadcn
components/ui/input.tsx
components/ui/label.tsx
lib/cn.ts                   # clsx + tailwind-merge
lib/copy/vi.ts
.env.example                # NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, NEXT_PUBLIC_SITE_URL
.gitignore
README.md                   # 1-paragraph: cd, npm i, cp .env, npm run dev
```

## Implementation steps

1. `npx create-next-app@14 . --ts --tailwind --app --no-src-dir --import-alias "@/*"`
2. `npx shadcn@latest init` — chọn style "new-york", base color "stone" (không dùng default)
3. `npx shadcn@latest add button input label`
4. `next/font`: Fraunces (display), Geist (sans), JetBrains_Mono (mono) — weights theo design.json; expose as CSS vars `--font-display`, `--font-sans`, `--font-mono`
5. Paste tokens từ `.taw/design.json` vào `app/globals.css` dưới `@layer base :root`
6. Extend Tailwind `theme.colors` với paper, ink, accent-lime, flag-red, etc.
7. `components/grid-backdrop.tsx`: fixed pos, full-viewport, 12-col grid lines bằng `linear-gradient` rất mờ (`rgba(17,17,17,0.04)`) + 1 baseline ruler horizontal mỗi 24px
8. `lib/copy/vi.ts`: export object skeleton `copy.hero.h1`, `copy.nav.*` — đầy đủ hơn ở các phase sau

## VN copy snippet (bước skeleton)

```ts
// lib/copy/vi.ts
export const copy = {
  meta: {
    title: "taw-kit — Gõ một câu, ra nguyên sản phẩm",
    description:
      "Bộ kit Claude Code: ~50 skill, 6 agent, 4 hook. Chỉ 1 lệnh /taw, bạn nói tiếng Việt — nó plan, code, test, deploy luôn.",
  },
  nav: {
    brand: "taw-kit",
    links: [
      { label: "Cách nó chạy", href: "#demo" },
      { label: "Bên trong", href: "#features" },
      { label: "Giá", href: "#pricing" },
      { label: "Hay hỏi", href: "#faq" },
    ],
    cta: "Mua ngay",
  },
};
```

## Todo

- [ ] create-next-app
- [ ] shadcn init + 3 components
- [ ] `next/font` 3 families wired, verify subset latin-ext renders "ươ" "ạ" sắc nét
- [ ] Tokens vào globals.css + tailwind.config.ts
- [ ] GridBackdrop component, verified visible ở `npm run dev`
- [ ] Skeleton copy file
- [ ] `npm run build` xanh

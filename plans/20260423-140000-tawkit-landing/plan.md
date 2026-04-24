---
target: web
category: landing-page
project: tawkit-landing
stack: Next.js 14 (App Router) + Tailwind + shadcn/ui + Supabase (leads table, no auth)
deploy: Vercel
language: vi-VN (Southern, dev-aware)
aesthetic: Terminal-Dieter (see .taw/design.json)
cta_target: https://www.theagents.work/
phases: 8
critical_path_hours: 4.5
---

# Plan — tawkit-landing

Landing page bán taw-kit. Nói đúng sản phẩm: ~50 skills, 6 agents, 4 hooks, 5 presets, 1 lệnh `/taw`, stack adaptation, 3 đích deploy. Không bốc phét "starter kit generic".

## Phase table

| #  | Phase                   | File                              | Effort | Depends on |
|----|-------------------------|-----------------------------------|--------|------------|
| 01 | Scaffold + design tokens| `01-scaffold.md`                  | 0.5h   | —          |
| 02 | Hero + nav + ticker     | `02-hero-nav.md`                  | 0.75h  | 01         |
| 03 | Demo `/taw` section     | `03-demo-section.md`              | 0.5h   | 01         |
| 04 | Features (editorial list)| `04-features.md`                 | 0.75h  | 01         |
| 05 | Pricing (single card)   | `05-pricing.md`                   | 0.4h   | 01         |
| 06 | FAQ + Footer            | `06-faq-footer.md`                | 0.5h   | 01         |
| 07 | Email form → Supabase   | `07-email-form-supabase.md`       | 0.6h   | 01         |
| 08 | SEO + OG + polish       | `08-seo-polish.md`                | 0.5h   | 02–07      |

Critical path: 01 → 02 → 08. Phases 03–07 parallel-safe after 01.

## Architecture (top-down)

```
app/
  layout.tsx            # fonts (Fraunces, Geist, JetBrains Mono) + <GridBackdrop/>
  page.tsx              # Hero, Ticker, Demo, Features, Pricing, FAQ, LeadForm, Footer
  api/leads/route.ts    # POST -> supabase.from('leads').insert
  sitemap.ts            # /, /tawkit-landing-static
  robots.ts
  opengraph-image.tsx   # 1200x630 generated
components/
  section-number.tsx    # "01." mono gutter anchor
  ticker.tsx            # diagonal marquee of real /taw commands
  terminal-block.tsx    # ink-bg code block with $ prompt + line numbers
  feature-row.tsx       # editorial numbered feature (hanging indent)
  faq-item.tsx          # details/summary with lime underline hover
  lead-form.tsx         # react-hook-form + zod, posts to /api/leads
lib/
  supabase/server.ts    # createServerClient (service role for insert, RLS on)
  supabase/client.ts    # anon, if needed
  copy/vi.ts            # all VN strings, single source of truth
styles/
  globals.css           # tokens from .taw/design.json as CSS vars + @font-face imports
supabase/
  migrations/0001_leads.sql  # table + RLS policy (insert-only public, select denied)
```

## Data model

```sql
create table leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  name text,
  created_at timestamptz not null default now()
);
alter table leads enable row level security;
create policy "public insert" on leads for insert to anon with check (true);
-- no select policy -> no one reads via anon key
```

## Key copy anchors (VN, Southern)

- **Hero H1:** `Gõ một câu, ra nguyên sản phẩm.`
- **Hero sub:** `taw-kit là bộ skill cho Claude Code — ~50 skill, 6 agent, 4 hook. Chỉ 1 lệnh /taw, bạn nói tiếng Việt, nó tự làm: plan → code → test → deploy.`
- **CTA chính:** `Mua ngay — 20 phút là có bản chạy` → https://www.theagents.work/
- **CTA phụ:** `Xem /taw làm gì bên dưới` → anchor `#demo`
- **Demo eyebrow:** `01. CÁCH NÓ CHẠY`
- **Features eyebrow:** `02. BẠN NHẬN ĐƯỢC GÌ`
- **Pricing eyebrow:** `03. GIÁ`
- **FAQ eyebrow:** `04. HAY HỎI`
- **Email form eyebrow:** `05. ĐỂ LẠI EMAIL — NHẬN UPDATE SỚM`

Chi tiết copy theo từng phase file. Không viết copy chung chung — mọi con số (~50, 6, 4, 5, 3) đều bám README thật.

## Assumptions (flag to user if wrong)

1. Chưa có project Supabase → phase 07 sẽ hướng dẫn tạo mới (miễn phí tier) và ghi URL + anon key vào `.env.local`.
2. Deploy Vercel qua Git push → giả định user đã kết nối GitHub với Vercel (phase 08 note).
3. Domain dùng subdomain Vercel mặc định (`tawkit-landing.vercel.app`) — custom domain không trong scope.
4. OG image generated ở build time (`opengraph-image.tsx`), không cần asset thủ công.

## Done criteria (toàn plan)

- [ ] `npm run build` xanh sau mỗi phase
- [ ] Lighthouse Performance ≥ 90 trên bản deploy
- [ ] Form submit → row xuất hiện trong Supabase `leads`
- [ ] Mua ngay click → redirect ra theagents.work
- [ ] `robots.txt` + `sitemap.xml` truy cập được
- [ ] OG preview render đúng trên Twitter/Facebook debugger

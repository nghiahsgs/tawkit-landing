# Phase 04 — Features (editorial numbered list)

**Effort:** 0.75h
**Depends on:** 01

## Objective

Section "02. BẠN NHẬN ĐƯỢC GÌ" — thay vì grid 3-cột icon-card generic, dùng editorial numbered list 01–08 với hanging mono number ở gutter, tiêu đề Fraunces, mô tả Geist, metadata (filename/skill-name) ở col cuối bằng mono muted.

## Acceptance criteria

- [ ] 8 feature rows, mỗi row grid 12-col: `[num 1] [title 4] [desc 5] [meta 2]`
- [ ] Số `01–08` mono 48px ink, căn baseline với tiêu đề
- [ ] Tiêu đề Fraunces 600, 28px
- [ ] Mô tả Geist 400, 17px, muted `#2A2A2A`, max 2 dòng
- [ ] Metadata mono 12px muted, ví dụ `~/.claude/skills/frontend-design/`
- [ ] Mỗi row có rule-line 1px ink-soft top; hover: rule-line dày lên 2px lime, title underline-swipe
- [ ] Di chuyển cursor qua row 01 hiển thị thêm chi tiết inline (không modal, không accordion)

## Files to create

```
components/feature-row.tsx
components/section-features.tsx
```

## Files to modify

```
app/page.tsx
lib/copy/vi.ts
```

## VN copy snippet (8 items, bám sát README)

```ts
copy.features = {
  number: "02.",
  eyebrow: "BẠN NHẬN ĐƯỢC GÌ",
  h2: "Không phải starter kit. Là bộ não cho Claude Code.",
  rows: [
    {
      n: "01",
      title: "~50 skill, 6 agent, 4 hook",
      desc: "Cài vào ~/.claude/ trong 30 giây. Skill là kiến thức chuyên biệt (Next App Router, Supabase RLS, Stripe checkout…). Agent là workflow. Hook tự chạy khi bạn chat.",
      meta: "~/.claude/skills/",
    },
    {
      n: "02",
      title: "1 lệnh duy nhất: /taw",
      desc: "Router 2 tầng. Tạo mới, thêm, sửa, deploy, test, nâng cấp, dọn code, rollback, refactor, audit bảo mật — đều qua /taw. Bạn không cần nhớ 10 lệnh.",
      meta: "BUILD · FIX · SHIP · MAINTAIN",
    },
    {
      n: "03",
      title: "Stack adaptation",
      desc: "Mặc định Next.js + Supabase + Polar cho project mới. Project cũ đang dùng Stripe/Drizzle/Clerk — /taw detect và respect, không ghi đè ngu.",
      meta: "detect-first · non-destructive",
    },
    {
      n: "04",
      title: "Design có gu (anti AI-slop)",
      desc: "Skill frontend-design của Anthropic bundle sẵn — giao diện bạn ra không bị tím-xanh-glassmorphism như mọi template AI khác.",
      meta: "Apache 2.0 · bundled",
    },
    {
      n: "05",
      title: "5 preset sẵn",
      desc: "landing page · shop online · CRM · blog · dashboard. Gõ tawkit new shop-online là có bộ khung, rồi /taw tiếp.",
      meta: "tawkit new <preset>",
    },
    {
      n: "06",
      title: "3 đích deploy",
      desc: "Vercel (mặc định, free tier), Docker image (đóng gói giao khách), hoặc VPS qua SSH (systemd + nginx). Đổi target sau vẫn được.",
      meta: "/taw deploy --target=",
    },
    {
      n: "07",
      title: "Dev workflow skills",
      desc: "/taw status (dashboard 1 màn), /taw test, /taw upgrade, /taw clean (knip), /taw perf (bundle + lighthouse), /taw rollback, commit-message-smart, pr-description, debug-flight-recorder.",
      meta: "12 skill dev daily",
    },
    {
      n: "08",
      title: "License thương mại",
      desc: "Clone, làm và bán bao nhiêu sản phẩm cũng được. Sản phẩm bạn ra là của bạn 100%, không cần trích dẫn taw-kit.",
      meta: "source-available · commercial OK",
    },
  ],
};
```

## Implementation notes

- Rule line top ở `::before` với `background: var(--rule)`. Hover chuyển `background: var(--accent-lime); height: 2px`.
- Không dùng icon. Identity đến từ numbering + typography contrast (mono num vs serif title vs sans desc vs mono meta — bốn giọng trên 1 dòng).
- Mobile: `[num inline] \n [title] \n [desc] \n [meta]` stack, rule line giữ.

## Todo

- [ ] FeatureRow component
- [ ] SectionFeatures với 8 rows
- [ ] Copy đúng README (không sáng tác tính năng mới)
- [ ] Hover state rule line + title underline
- [ ] Responsive stack
- [ ] Build xanh

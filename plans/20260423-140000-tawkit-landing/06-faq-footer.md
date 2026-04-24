# Phase 06 — FAQ + Footer

**Effort:** 0.5h
**Depends on:** 01

## Objective

Section "04. HAY HỎI" dùng `<details>/<summary>` thuần (không accordion JS), hover lime underline. Footer là một block 12-col mono grid với brand, links, timestamps, fake commit hash, và cursor blinking ở dòng cuối.

## Acceptance criteria

- [ ] FAQ: 8 câu hỏi, mỗi câu `<details>` với summary mono 17px, hover underline lime swipe-in
- [ ] Click summary mở câu trả lời Geist 16px, padding-top 12px, max-w 70ch
- [ ] Không dùng `<Accordion/>` shadcn — dùng native `<details>` cho anti-AI-slop + zero JS
- [ ] Footer bg ink `#111111`, text paper, mono 13px
- [ ] Footer layout: col 1–4 brand block, col 5–8 links, col 9–12 build-meta (timestamp + fake commit hash)
- [ ] Cuối footer: `$ echo "built with /taw"` + blinking lime caret

## Files to create

```
components/faq-item.tsx
components/section-faq.tsx
components/site-footer.tsx
```

## Files to modify

```
app/page.tsx
lib/copy/vi.ts
```

## VN copy snippet

```ts
copy.faq = {
  number: "04.",
  eyebrow: "HAY HỎI",
  h2: "Câu bạn sắp hỏi.",
  items: [
    {
      q: "Tôi không biết code, xài được không?",
      a: "Được. Bạn gõ tiếng Việt bình thường trong Claude Code. /taw sẽ hỏi lại 3–5 câu cho rõ, làm plan 5 ý, đợi bạn duyệt rồi mới chạy. Chỉ cần gói Claude Pro/Max.",
    },
    {
      q: "taw-kit có phải starter kit Next.js?",
      a: "Không. Starter kit là code. taw-kit là bộ skill cho Claude Code — nó dạy Claude cách tạo starter kit phù hợp với bạn, dựa trên stack bạn đang có hoặc preset bạn chọn.",
    },
    {
      q: "Project cũ của tôi đang dùng Stripe/Drizzle — có phá không?",
      a: "Không. Stack adaptation tự detect những gì bạn đang có và respect. /taw add tính năng mới sẽ dùng đúng stack cũ, không cài đè.",
    },
    {
      q: "Deploy được ở đâu?",
      a: "Vercel (mặc định, free tier), Docker image (đóng gói giao khách), hoặc VPS qua SSH với systemd + nginx. Đổi target sau cũng được.",
    },
    {
      q: "Windows có chạy không?",
      a: "Chạy qua WSL2. Có hướng dẫn riêng ở docs/install-windows.md trong repo.",
    },
    {
      q: "API key Anthropic dùng được không?",
      a: "Hiện chỉ hỗ trợ gói Claude Pro/Max qua `claude login`. Bản thân taw-kit không gọi API — nó là file markdown + shell script, phần AI do Claude Code đảm nhiệm.",
    },
    {
      q: "Sản phẩm tôi làm ra có phải ghi credit taw-kit không?",
      a: "Không. License thương mại — sản phẩm bạn làm là của bạn 100%. Được bán, được ship cho khách.",
    },
    {
      q: "Update thế nào?",
      a: "tawkit update — lệnh này pull bản mới từ GitHub, cài lại, in changelog. Free trong public beta.",
    },
  ],
};

copy.footer = {
  brand: "taw-kit",
  tag: "Bộ não cho Claude Code.",
  nav_title: "ĐIỀU HƯỚNG",
  nav: [
    { label: "theagents.work", href: "https://www.theagents.work/" },
    { label: "GitHub", href: "https://github.com/nghiahsgs/taw-kit" },
    { label: "Docs", href: "https://github.com/nghiahsgs/taw-kit#readme" },
    { label: "License", href: "https://github.com/nghiahsgs/taw-kit/blob/main/LICENSE" },
  ],
  meta_title: "BUILD META",
  meta: [
    "version: 0.1.0",
    "commit: a1f4c92",             // render fake-but-stable at build time
    "built: <ISO timestamp from build>",
    "deploy: vercel/edge",
  ],
  signature: `$ echo "built with /taw"`,
};
```

## Implementation notes

- `<details>` default mở/đóng với CSS `summary::marker { display:none }` + custom chevron mono `+`/`−`.
- Footer commit hash + build timestamp sinh ở build time qua `process.env.VERCEL_GIT_COMMIT_SHA?.slice(0,7) ?? "a1f4c92"` và `new Date().toISOString()`.
- Blinking caret cuối dòng signature: `<span className="caret" />` với `@keyframes blink { 50% { opacity: 0 } }` lime.

## Todo

- [ ] FaqItem native details
- [ ] SectionFaq với 8 items
- [ ] SiteFooter 12-col mono grid
- [ ] Fake commit hash + ISO timestamp wire qua env
- [ ] Blink caret
- [ ] Mobile: footer stack theo hàng dọc
- [ ] Build xanh

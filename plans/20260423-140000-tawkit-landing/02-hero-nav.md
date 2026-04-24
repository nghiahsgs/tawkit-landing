# Phase 02 — Hero + nav + diagonal ticker

**Effort:** 0.75h
**Depends on:** 01

## Objective

Dựng phần đầu trang: thanh nav mảnh, hero editorial với headline serif khổng lồ + sub mono+sans trộn, 2 CTA, rồi dải diagonal ticker `-3deg` chạy các lệnh `/taw` thật.

## Acceptance criteria

- [ ] Nav fixed top, paper bg, rule line `1px` đáy, brand bằng mono, links bằng sans, CTA bằng mono + lime outline
- [ ] Hero H1 `clamp(64px, 9vw, 144px)`, Fraunces 900, leading-[0.9], tracking-tight, ink color
- [ ] Từ khoá "một câu" highlight bằng swatch lime `#C6F24E` (dạng marker stroke, không full background cell)
- [ ] Sub hiển thị số `~50`, `6`, `4` bằng mono weight 700, ink; phần còn lại Geist 500 muted
- [ ] CTA primary: lime fill, ink text, mono, 14px tracked +80, hover ink fill + lime text (instant, không fade)
- [ ] CTA secondary: text-only với underline-swipe-in lime khi hover
- [ ] Ticker diagonal `-3deg`, chạy `animation: marquee 40s linear infinite`, prefers-reduced-motion → paused
- [ ] Ticker content là lệnh `/taw` THẬT lấy từ README (không placeholder)

## Files to create

```
components/nav-bar.tsx
components/hero.tsx
components/ticker.tsx
components/cta-primary.tsx
components/cta-ghost.tsx
```

## Files to modify

```
app/page.tsx                # wire <NavBar/>, <Hero/>, <Ticker/>
lib/copy/vi.ts              # add copy.hero, copy.ticker
app/globals.css             # @keyframes marquee; cursor-blink
```

## VN copy snippet

```ts
copy.hero = {
  eyebrow: "v0.1.0 · public beta",
  h1_before: "Gõ",
  h1_mark: "một câu",
  h1_after: ", ra nguyên sản phẩm.",
  sub:
    "taw-kit là bộ skill cho Claude Code — {n1} skill, {n2} agent, {n3} hook. " +
    "Chỉ 1 lệnh /taw, bạn nói tiếng Việt, nó tự plan → code → test → deploy.",
  sub_nums: { n1: "~50", n2: "6", n3: "4" },
  cta_primary: "Mua ngay → 20 phút là có bản chạy",
  cta_primary_href: "https://www.theagents.work/",
  cta_ghost: "Xem /taw làm gì ↓",
  cta_ghost_href: "#demo",
};

copy.ticker = [
  "/taw làm cho tôi một shop cà phê",
  "/taw thêm trang liên hệ",
  "/taw lỗi rồi, fix giùm",
  "/taw deploy lên vercel",
  "/taw test cái login",
  "/taw nâng cấp next lên 15",
  "/taw dọn code dùm",
  "/taw chậm quá, check perf",
  "/taw lùi lại bản hôm qua",
  "/taw kiểm tra bảo mật",
];
```

Ticker separator: lime bullet `•` giữa mỗi lệnh, mono 18px.

## Implementation notes

- Hero layout: 12-col grid. Eyebrow chiếm col 1–3 (mono, tracked +160, uppercase). H1 chiếm col 1–11. Sub chiếm col 1–7. CTA pair chiếm col 1–6 dưới sub. Col 9–12 để trống (generous whitespace) hoặc vẽ section number "00." mờ 240px Fraunces behind decorative.
- Mark highlight: dùng `<mark>` với `background: linear-gradient(transparent 62%, var(--accent-lime) 62% 92%, transparent 92%)` — giả brush stroke dưới chữ, không phủ full.
- Ticker: 2 bản sao nội dung để marquee loop seamless; transform rotate -3deg trên parent, width 110vw, overflow hidden body container.
- Cursor blink sau H1 dot? Có — mono `|` lime, `animation: blink 1s steps(1) infinite`.

## Todo

- [ ] NavBar: brand mono, 4 links, CTA Mua ngay → theagents.work
- [ ] Hero component với grid 12-col
- [ ] Mark highlight stroke đúng brush-effect (không full rect)
- [ ] CTA primary + ghost với hover micro-interactions
- [ ] Ticker component, marquee keyframe, 10 lệnh thật
- [ ] `prefers-reduced-motion` respected
- [ ] Build xanh, visual QA trên 1440px + 375px

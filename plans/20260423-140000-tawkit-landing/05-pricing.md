# Phase 05 — Pricing (single card, editorial)

**Effort:** 0.4h
**Depends on:** 01

## Objective

Section "03. GIÁ" — một card duy nhất (không phải 3-tier pricing ngu ngốc). Layout editorial: bên trái là giá + CTA, bên phải là checklist 6 gạch đầu dòng bạn-nhận-được. CTA primary redirect theagents.work.

## Acceptance criteria

- [ ] Card không có radius, border 2px ink, bg paper-deep `#EBE6D9`, padding 48px
- [ ] Bên trái (col 1–5): label "GIÁ" mono eyebrow, price Fraunces 900 144px, note mono small dưới giá, CTA primary lime
- [ ] Bên phải (col 7–12): tiêu đề "Đã gồm" mono, 6 checkmark lime `✓` mono với text Geist
- [ ] Dòng cuối card: badge red `BETA · v0.1.0` mono uppercase, tracked +200
- [ ] CTA click → `https://www.theagents.work/` (new tab? không — cùng tab, vì ý đồ convert)

## Files to create

```
components/pricing-card.tsx
components/section-pricing.tsx
```

## Files to modify

```
app/page.tsx
lib/copy/vi.ts
```

## VN copy snippet

```ts
copy.pricing = {
  number: "03.",
  eyebrow: "GIÁ",
  h2: "Một lần. Xài đời.",
  label_price: "TRỌN BỘ",
  price_display: "—",                       // theagents.work sẽ hiện giá thật; landing không chốt số
  price_note: "Xem giá & mua tại theagents.work",
  cta: "Mua ngay →",
  cta_href: "https://www.theagents.work/",
  included_title: "Đã gồm",
  included: [
    "Toàn bộ ~50 skill + 6 agent + 4 hook",
    "CLI tawkit: install, update, doctor, uninstall",
    "5 preset sẵn (landing, shop, CRM, blog, dashboard)",
    "3 target deploy (Vercel, Docker, VPS)",
    "License thương mại — bán sản phẩm bao nhiêu cũng được",
    "Update miễn phí trong giai đoạn public beta",
  ],
  badge: "BETA · v0.1.0",
  guarantee:
    "Không hợp dùng trong 7 ngày? Email là hoàn tiền. Không bắt trả lời vì sao.",
};
```

## Implementation notes

- Price hiển thị em-dash (`—`) vì README/theagents.work là source of truth về giá; landing chỉ dẫn user qua. An toàn về pháp lý + linh hoạt khi giá đổi.
- Nếu sau này user muốn show giá thực → biến số `price_display` thành prop từ env hoặc CMS.
- Guarantee dòng mono 13px muted dưới CTA, giọng thẳng thắn Nam Bộ.
- Badge BETA: `background: var(--flag-red); color: var(--paper); padding: 2px 10px; font-size: 11px; letter-spacing: 0.2em;`

## Todo

- [ ] PricingCard component với 2-col split
- [ ] CTA wire link theagents.work
- [ ] Badge BETA render đúng màu red
- [ ] Checkmark lime mono render đúng baseline
- [ ] Mobile stack: price-block trên, included list dưới
- [ ] Build xanh

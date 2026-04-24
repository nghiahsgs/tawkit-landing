# Phase 03 — Demo `/taw` section

**Effort:** 0.5h
**Depends on:** 01

## Objective

Section "01. CÁCH NÓ CHẠY" — tái hiện flow `/taw` bằng một terminal block ink-bg cream-fg, với `$` prompt lime, line numbers mono, và 5 bước comment hoá dòng (→ hỏi lại → plan → code → deploy → URL).

## Acceptance criteria

- [ ] Section number `01.` sticky ở gutter trái khi scroll qua
- [ ] H2 Fraunces 700, ink, `clamp(40px, 5vw, 72px)` — "Một lệnh. Năm bước. Hai mươi phút."
- [ ] Terminal block: bg `--code-bg` (#0E0E0E), padding 32px, radius 0 (vuông sắc, brutalist), line numbers mono muted ở cột trái
- [ ] Prompt `$` render lime `--accent-lime`, lệnh user cream, comment `→ ...` muted cream `#7A7A7A`
- [ ] Caret blink ở cuối dòng cuối
- [ ] Không dùng fake syntax highlight — plain text mono là đủ; identity đến từ màu prompt + comment

## Files to create

```
components/section-number.tsx    # reusable sticky gutter "01."
components/terminal-block.tsx    # props: lines: Array<{type: 'cmd'|'out', text: string}>
components/section-demo.tsx
```

## Files to modify

```
app/page.tsx                     # mount <SectionDemo/>
lib/copy/vi.ts                   # add copy.demo
```

## VN copy snippet

```ts
copy.demo = {
  number: "01.",
  eyebrow: "CÁCH NÓ CHẠY",
  h2: "Một lệnh. Năm bước. Hai mươi phút.",
  sub:
    "Bạn gõ tiếng Việt bình thường. /taw tự hiểu bạn muốn tạo mới, thêm, sửa, deploy " +
    "hay nâng cấp — rồi chạy đúng nhánh.",
  terminal: [
    { type: "cmd", text: "/taw làm cho tôi một shop mỹ phẩm online" },
    { type: "out", text: "→ hỏi lại cho rõ (3–5 câu)" },
    { type: "out", text: "→ lập kế hoạch 5 ý, bạn duyệt" },
    { type: "out", text: "→ code + test + review bảo mật" },
    { type: "out", text: "→ deploy lên Vercel / Docker / VPS" },
    { type: "out", text: "→ trả về URL đã chạy ✓" },
  ],
  footnote:
    "Stack adapt: project có sẵn Stripe/Drizzle/Clerk — /taw respect, không ghi đè.",
};
```

## Implementation notes

- `section-number.tsx`: absolutely positioned in left gutter (`col-span-1`), `position: sticky; top: 96px`, mono 14px muted. Same component dùng lại cho phase 04–07.
- Terminal block: dùng `<pre><code>` (không Prism, không Shiki — đơn giản). Line numbers đếm từ 01.
- Footnote ở dưới terminal, mono 13px muted, ký hiệu `// ` trước câu.

## Todo

- [ ] SectionNumber component với sticky
- [ ] TerminalBlock component, props-driven
- [ ] SectionDemo mount, grid 12-col, terminal chiếm col 2–11
- [ ] Copy dịch đúng y README
- [ ] Mobile: terminal co về col 1–12, number về inline above eyebrow
- [ ] Build xanh

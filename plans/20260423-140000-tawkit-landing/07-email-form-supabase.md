# Phase 07 — Email form → Supabase `leads`

**Effort:** 0.6h
**Depends on:** 01

## Objective

Section "05. ĐỂ LẠI EMAIL" — form email + tên, submit qua POST `/api/leads` → insert Supabase `leads` với RLS bật (anon chỉ được insert, không được select). Dùng react-hook-form + zod.

## Acceptance criteria

- [ ] Migration SQL tại `supabase/migrations/0001_leads.sql` tạo table + RLS policy insert-only
- [ ] API route `/api/leads` POST validate zod, insert bằng `createServerClient` (service role key KHÔNG expose client-side)
- [ ] Client component `<LeadForm/>`: input email (required) + input tên (optional), submit button lime
- [ ] Validation error render inline mono flag-red
- [ ] Success state: form disappear → ink panel hiện `"✓ Cảm ơn! Bọn tôi sẽ gửi mail cho bạn khi có bản mới."` + button "Gửi thêm email khác" (reset form)
- [ ] Rate-limit nhẹ: chặn submit khi email trùng trong 1 phút qua check `created_at` tại API route (simple, không Redis)
- [ ] Không log email ra console server, không gửi về GA

## Files to create

```
supabase/migrations/0001_leads.sql
app/api/leads/route.ts
lib/supabase/server.ts             # createServerClient dùng SERVICE_ROLE
lib/validators/lead.ts             # zod schema
components/lead-form.tsx
components/section-lead.tsx
```

## Files to modify

```
app/page.tsx
lib/copy/vi.ts
.env.example                       # add SUPABASE_SERVICE_ROLE_KEY
```

## SQL

```sql
-- supabase/migrations/0001_leads.sql
create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  name text,
  created_at timestamptz not null default now()
);

create index if not exists leads_email_idx on public.leads (email);
create index if not exists leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;

-- anon can ONLY insert, never read
drop policy if exists "public insert" on public.leads;
create policy "public insert"
  on public.leads for insert to anon
  with check (char_length(email) between 5 and 254);

-- no select policy -> anon reads return empty by default
```

## Zod schema

```ts
// lib/validators/lead.ts
import { z } from "zod";
export const LeadSchema = z.object({
  email: z.string().email("Email chưa đúng format"),
  name: z.string().max(80).optional().nullable(),
});
export type LeadInput = z.infer<typeof LeadSchema>;
```

## API route pseudo

```ts
// app/api/leads/route.ts
export async function POST(req: Request) {
  const body = await req.json();
  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: "invalid" }, { status: 400 });

  const supabase = createServerClient();   // uses SERVICE_ROLE_KEY
  // dedupe within 1 min
  const { data: recent } = await supabase
    .from("leads")
    .select("id")
    .eq("email", parsed.data.email)
    .gte("created_at", new Date(Date.now() - 60_000).toISOString())
    .maybeSingle();
  if (recent) return Response.json({ ok: true, dedup: true });

  const { error } = await supabase.from("leads").insert(parsed.data);
  if (error) return Response.json({ error: "db" }, { status: 500 });
  return Response.json({ ok: true });
}
```

## VN copy snippet

```ts
copy.lead = {
  number: "05.",
  eyebrow: "ĐỂ LẠI EMAIL",
  h2: "Để lại email — có bản mới gửi trước.",
  sub:
    "Không spam. Chỉ mail khi ra version mới, preset mới, hoặc fix hot. Rất lười gửi mail, bạn yên tâm.",
  fields: {
    email: { label: "Email", placeholder: "ban@email.com" },
    name: { label: "Tên (không bắt buộc)", placeholder: "Ví dụ: Nam" },
  },
  submit: "Gửi →",
  submit_loading: "Đang gửi...",
  success_title: "✓ Cảm ơn!",
  success_body: "Bọn tôi sẽ gửi mail cho bạn khi có bản mới.",
  success_reset: "Gửi thêm email khác",
  errors: {
    invalid: "Email chưa đúng format.",
    dup: "Email này vừa gửi xong, đợi chút.",
    server: "Hic, lỗi server. Thử lại giùm.",
  },
};
```

## Implementation notes

- Form styling: input radius 0, border 2px ink, bg paper, focus → border lime 2px (no shadow glow). Label mono 12px tracked.
- Submit button: lime fill, ink text, mono uppercase tracked +80, padding 14px 24px, hover → ink fill + lime text (instant).
- Phải `dynamic = "force-dynamic"` trong route.ts để không ISR lỡ.

## Todo

- [ ] SQL migration
- [ ] Supabase server client (service role)
- [ ] Zod schema
- [ ] API route POST + dedupe
- [ ] LeadForm react-hook-form
- [ ] SectionLead wrapper
- [ ] Test submit → row xuất hiện trong dashboard
- [ ] Test invalid email → inline error
- [ ] Test dup trong 60s → ok:true dedup:true
- [ ] Build xanh

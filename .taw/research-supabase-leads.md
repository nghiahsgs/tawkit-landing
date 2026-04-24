# Research: Supabase lead-capture form — Next.js 14 App Router

_Retrieved: 2026-04-23_

---

## 1. Table + RLS policy

Email is stored with duplicates allowed at the DB level — deduplication happens in the route handler (1-minute window). This avoids a hard UNIQUE constraint crashing on race conditions and lets marketing keep re-submission data if desired.

```sql
-- supabase/migrations/0001_leads.sql
create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id          uuid        primary key default gen_random_uuid(),
  email       text        not null,
  name        text,
  created_at  timestamptz not null default now()
);

create index if not exists leads_email_idx      on public.leads (email);
create index if not exists leads_created_at_idx on public.leads (created_at desc);

alter table public.leads enable row level security;

-- anon: INSERT only, bounded email length, no select policy → reads return empty
drop policy if exists "public insert" on public.leads;
create policy "public insert"
  on public.leads for insert to anon
  with check (char_length(email) between 5 and 254);
```

Key facts:
- No `SELECT` policy for anon → anon API reads silently return 0 rows (Supabase default with RLS enabled).
- INSERT policy works independently of SELECT policy for this operation.
- `with check` constraint enforces minimal email length server-side.
- No `UNIQUE` on email; duplicates within 1 minute are caught in the route handler.

---

## 2. Client vs server pattern

**Decision: Route handler (`app/api/leads/route.ts`) using `service_role` key.**

The phase file (07) already specifies this. Rationale:

- **Security**: `service_role` key must never reach the browser. Route handler keeps it server-only. A Server Action with `"use server"` also runs server-side but the phase file calls for a route handler — either works, but route handler is more explicit/testable.
- **Dedup logic**: The route handler queries `leads` for recent records from the same email, which requires SELECT access. Using `service_role` bypasses RLS for this internal check — anon key with RLS can't SELECT at all.
- **Server Action trade-offs**:
  - Pro: less boilerplate, native `useActionState` for pending/error states, progressive enhancement.
  - Con: harder to rate-limit/deduplicate without leaking service_role into the action file accidentally; less explicit HTTP semantics.
- **Route handler trade-offs**:
  - Pro: clear separation, easy to call from `fetch()` in RHF's `onSubmit`, explicit 400/500 responses.
  - Con: manual `fetch` call in component, no native progressive enhancement.

---

## 3. Env vars

```bash
# .env.local (never commit)
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...          # safe to expose — RLS restricts it
SUPABASE_SERVICE_ROLE_KEY=eyJ...              # server-only, never NEXT_PUBLIC_

# .env.example (commit this)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

- `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY`: safe in browser bundle. Anon key is restricted by RLS — anon can only INSERT into `leads`, nothing else.
- `SUPABASE_SERVICE_ROLE_KEY`: server-only. Used in `lib/supabase/server.ts` inside the route handler. Bypasses RLS so the dedup SELECT query works. **Never prefix with `NEXT_PUBLIC_`.**

```ts
// lib/supabase/server.ts
import { createClient } from "@supabase/supabase-js";

export function createServerClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}
```

---

## 4. Zod validation + honeypot

```ts
// lib/validators/lead.ts
import { z } from "zod";

export const LeadSchema = z.object({
  email: z.string().email("Email chưa đúng format"),
  name:  z.string().max(80).optional().nullable(),
  // honeypot: must be absent or empty string — bots fill it
  website: z.literal("").optional(),
});

export type LeadInput = z.infer<typeof LeadSchema>;
```

Honeypot convention:
- Field named `website` (or `company`, `phone2`) hidden via CSS (`display:none` or `visibility:hidden`, NOT `type="hidden"` — some bots skip hidden inputs).
- If `website` is non-empty, return `{ ok: true }` silently (don't reveal to bot that submission failed).

---

## 5. Failure UX — surfacing errors without leaking Supabase messages

Three patterns:

1. **Map DB errors to opaque codes in the route handler.** Never forward `error.message` from Supabase. Return `{ error: "db" }` and map to a Vietnamese string in the client (`"Hic, lỗi server. Thử lại giùm."`).
2. **Inline field errors via RHF `formState.errors`.** Zod validation errors (`invalid_type`, `too_small`) are mapped to field-level messages in Vietnamese defined in the schema — they never touch Supabase at all.
3. **Toast or `aria-live` region for network/server errors.** Non-field errors (status 500, network timeout) go to a top-level `aria-live="polite"` paragraph below the form — keeps the error visible to screen readers without a modal.

---

## 6. Code snippets

### Route handler — `app/api/leads/route.ts`

```ts
import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { LeadSchema } from "@/lib/validators/lead";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot check
  if (parsed.data.website) {
    return NextResponse.json({ ok: true }); // silent drop
  }

  const supabase = createServerClient();

  // Dedup: block same email within 60 seconds
  const { data: recent } = await supabase
    .from("leads")
    .select("id")
    .eq("email", parsed.data.email)
    .gte("created_at", new Date(Date.now() - 60_000).toISOString())
    .maybeSingle();

  if (recent) {
    return NextResponse.json({ ok: true, dedup: true });
  }

  const { error } = await supabase
    .from("leads")
    .insert({ email: parsed.data.email, name: parsed.data.name ?? null });

  if (error) {
    return NextResponse.json({ error: "db" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
```

### Form component — `components/lead-form.tsx`

```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { LeadSchema, type LeadInput } from "@/lib/validators/lead";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<LeadInput>({
    resolver: zodResolver(LeadSchema),
    defaultValues: { email: "", name: "", website: "" },
  });

  async function onSubmit(data: LeadInput) {
    setServerError(null);
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      setServerError(
        res.status === 400
          ? "Email chưa đúng format."
          : "Hic, lỗi server. Thử lại giùm."
      );
      return;
    }
    if (json.dedup) {
      setServerError("Email này vừa gửi xong, đợi chút.");
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div>
        <p>✓ Cảm ơn! Bọn tôi sẽ gửi mail cho bạn khi có bản mới.</p>
        <button onClick={() => { setSubmitted(false); form.reset(); }}>
          Gửi thêm email khác
        </button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        {/* Honeypot — hidden from humans */}
        <input
          type="text"
          {...form.register("website")}
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="ban@email.com" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tên (không bắt buộc)</FormLabel>
              <FormControl>
                <Input placeholder="Ví dụ: Nam" {...field} value={field.value ?? ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {serverError && (
          <p aria-live="polite" role="alert" className="text-destructive text-sm">
            {serverError}
          </p>
        )}

        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Đang gửi..." : "Gửi →"}
        </Button>
      </form>
    </Form>
  );
}
```

---

## Refs

- Supabase RLS INSERT policy syntax: https://supabase.com/docs/guides/database/postgres/row-level-security (retrieved 2026-04-23)
- Supabase upsert / ignoreDuplicates: https://supabase.com/docs/reference/javascript/upsert (retrieved 2026-04-23)
- Next.js Server Actions + forms: https://nextjs.org/docs/app/guides/forms (retrieved 2026-04-23)
- Zod schema primitives: https://zod.dev/?id=primitives (retrieved 2026-04-23)
- shadcn/ui Form component: https://ui.shadcn.com/docs/components/form (retrieved 2026-04-23)

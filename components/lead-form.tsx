"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { LeadSchema, type LeadInput } from "@/lib/validators/lead";
import { copy } from "@/lib/copy/vi";

const c = copy.lead;

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<LeadInput>({
    resolver: zodResolver(LeadSchema),
    defaultValues: { email: "", name: "", website: "" },
  });

  async function onSubmit(data: LeadInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (res.status === 503) {
          setServerError("Dịch vụ tạm thời không khả dụng. Thử lại sau.");
          return;
        }
        setServerError(
          res.status === 400 ? c.errors.invalid : c.errors.server
        );
        return;
      }

      if (json.dedup) {
        setServerError(c.errors.dup);
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError(c.errors.server);
    }
  }

  if (submitted) {
    return (
      <div
        className="p-8 flex flex-col gap-4"
        style={{
          backgroundColor: "var(--ink)",
          color: "var(--code-fg)",
        }}
      >
        <p
          className="font-display font-bold text-2xl"
          style={{ color: "var(--accent-lime)" }}
        >
          {c.success_title}
        </p>
        <p className="font-sans" style={{ fontSize: "16px", lineHeight: 1.6 }}>
          {c.success_body}
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setServerError(null);
            form.reset();
          }}
          className="font-mono text-sm mt-2 w-fit"
          style={{
            color: "var(--code-comment)",
            textDecoration: "underline",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          {c.success_reset}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      {/* Honeypot — hidden from humans */}
      <input
        type="text"
        {...form.register("website")}
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      {/* Email field */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="email"
          className="font-mono text-xs uppercase"
          style={{ letterSpacing: "0.16em", color: "var(--ink)" }}
        >
          {c.fields.email.label}
        </label>
        <input
          id="email"
          type="email"
          placeholder={c.fields.email.placeholder}
          {...form.register("email")}
          className="w-full px-4 py-3 font-mono text-sm"
          style={{
            backgroundColor: "var(--paper)",
            color: "var(--ink)",
            border: "2px solid var(--ink)",
            borderRadius: 0,
            outline: "none",
            transition: "none",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "var(--accent-lime)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "var(--ink)";
          }}
        />
        {form.formState.errors.email && (
          <p
            className="font-mono text-xs"
            style={{ color: "var(--flag-red)" }}
            role="alert"
          >
            {form.formState.errors.email.message}
          </p>
        )}
      </div>

      {/* Name field */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="name"
          className="font-mono text-xs uppercase"
          style={{ letterSpacing: "0.16em", color: "var(--ink)" }}
        >
          {c.fields.name.label}
        </label>
        <input
          id="name"
          type="text"
          placeholder={c.fields.name.placeholder}
          {...form.register("name")}
          className="w-full px-4 py-3 font-mono text-sm"
          style={{
            backgroundColor: "var(--paper)",
            color: "var(--ink)",
            border: "2px solid var(--ink)",
            borderRadius: 0,
            outline: "none",
            transition: "none",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "var(--accent-lime)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "var(--ink)";
          }}
        />
      </div>

      {/* Server error */}
      {serverError && (
        <p
          className="font-mono text-xs"
          style={{ color: "var(--flag-red)" }}
          aria-live="polite"
          role="alert"
        >
          {serverError}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={form.formState.isSubmitting}
        className="font-mono text-sm font-bold uppercase px-8 py-4 w-fit"
        style={{
          letterSpacing: "0.1em",
          backgroundColor: form.formState.isSubmitting ? "var(--muted)" : "var(--accent-lime)",
          color: "var(--accent-lime-ink)",
          border: "2px solid var(--accent-lime-ink)",
          borderRadius: 0,
          cursor: form.formState.isSubmitting ? "not-allowed" : "pointer",
          transition: "none",
        }}
      >
        {form.formState.isSubmitting ? c.submit_loading : c.submit}
      </button>
    </form>
  );
}

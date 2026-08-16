"use client";

import { useActionState } from "react";
import { inquire, type InquireState } from "./actions";

const initialState: InquireState = { status: "idle" };

const inputClass =
  "w-full rounded-sm border border-navy/20 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-terracotta focus:outline-none";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm font-semibold text-terracotta">
      {message}
    </p>
  );
}

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(inquire, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-sm border border-terracotta/40 bg-white p-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-terracotta">
          Message sent
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-ink">Thank you.</h2>
        <p className="mt-4 max-w-md leading-relaxed text-stone">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore.
        </p>
      </div>
    );
  }

  const err = (field: string) => state.fieldErrors?.[field];

  return (
    <form action={formAction} noValidate className="space-y-6">
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy">
            Name
          </label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required placeholder="Your name"
            aria-invalid={!!err("name")} aria-describedby={err("name") ? "cf-name-error" : undefined}
            className={inputClass} />
          <FieldError id="cf-name-error" message={err("name")} />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy">
            Email
          </label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com"
            aria-invalid={!!err("email")} aria-describedby={err("email") ? "cf-email-error" : undefined}
            className={inputClass} />
          <FieldError id="cf-email-error" message={err("email")} />
        </div>
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy">
          Message
        </label>
        <textarea id="cf-message" name="message" rows={5} required maxLength={2000} placeholder="How can we help?"
          aria-invalid={!!err("message")} aria-describedby={err("message") ? "cf-message-error" : undefined}
          className={inputClass} />
        <FieldError id="cf-message-error" message={err("message")} />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-sm bg-terracotta px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-terracotta-light disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

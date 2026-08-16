"use client";

import { useActionState } from "react";
import { requestAdmission, type ApplyState } from "./actions";

const initialState: ApplyState = { status: "idle" };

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

export default function ApplyForm() {
  const [state, formAction, pending] = useActionState(requestAdmission, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-sm border border-terracotta/40 bg-white p-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-terracotta">
          Inquiry received
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
          Thank you — we&apos;ll be in touch soon.
        </h2>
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
          <label htmlFor="af-parent" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy">
            Parent / Guardian
          </label>
          <input id="af-parent" name="parentName" type="text" autoComplete="name" required placeholder="Your name"
            aria-invalid={!!err("parentName")} aria-describedby={err("parentName") ? "af-parent-error" : undefined}
            className={inputClass} />
          <FieldError id="af-parent-error" message={err("parentName")} />
        </div>
        <div>
          <label htmlFor="af-email" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy">
            Email
          </label>
          <input id="af-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com"
            aria-invalid={!!err("email")} aria-describedby={err("email") ? "af-email-error" : undefined}
            className={inputClass} />
          <FieldError id="af-email-error" message={err("email")} />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="af-student" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy">
            Student&apos;s name
          </label>
          <input id="af-student" name="studentName" type="text" autoComplete="off" required placeholder="Student name"
            aria-invalid={!!err("studentName")} aria-describedby={err("studentName") ? "af-student-error" : undefined}
            className={inputClass} />
          <FieldError id="af-student-error" message={err("studentName")} />
        </div>
        <div>
          <label htmlFor="af-division" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy">
            Applying to
          </label>
          <select id="af-division" name="division" defaultValue="" required
            aria-invalid={!!err("division")} aria-describedby={err("division") ? "af-division-error" : undefined}
            className={inputClass}>
            <option value="" disabled>
              Choose a division
            </option>
            <option value="Lower School">Lower School (K–5)</option>
            <option value="Middle School">Middle School (6–8)</option>
            <option value="Upper School">Upper School (9–12)</option>
          </select>
          <FieldError id="af-division-error" message={err("division")} />
        </div>
      </div>
      <div>
        <label htmlFor="af-message" className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-navy">
          Questions <span className="font-normal normal-case text-stone">(optional)</span>
        </label>
        <textarea id="af-message" name="message" rows={4} maxLength={500} placeholder="Anything we should know?"
          aria-invalid={!!err("message")} aria-describedby={err("message") ? "af-message-error" : undefined}
          className={inputClass} />
        <FieldError id="af-message-error" message={err("message")} />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-sm bg-terracotta px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-terracotta-light disabled:opacity-60"
      >
        {pending ? "Submitting…" : "Request Information"}
      </button>
      {state.status === "error" && state.message && !Object.keys(state.fieldErrors ?? {}).length ? (
        <p role="alert" className="text-sm font-semibold text-terracotta">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}

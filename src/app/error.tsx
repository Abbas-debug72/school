"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[80svh] items-center bg-navy-deep text-white">
      <div className="mx-auto max-w-2xl px-6 py-24 text-center lg:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-terracotta-light">
          Something went wrong
        </p>
        <h1 className="mt-6 font-display text-4xl font-semibold leading-tight md:text-5xl">
          Let&apos;s try that lesson again.
        </h1>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-white/70">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-10 rounded-sm bg-terracotta px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-terracotta-light"
        >
          Try Again
        </button>
      </div>
    </section>
  );
}

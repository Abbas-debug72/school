import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import ApplyForm from "./apply-form";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Lorem ipsum dolor sit amet — the admissions process at Hawthorne Academy.",
  alternates: { canonical: "/admissions" },
};

const steps = [
  ["Inquire", "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor."],
  ["Visit Campus", "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi."],
  ["Apply", "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore."],
  ["Decision", "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia."],
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Begin the journey"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-3 lg:px-10">
          <div className="space-y-8">
            <div className="border-t-4 border-terracotta pt-6">
              <h2 className="font-display text-2xl font-semibold text-ink">How to apply</h2>
              <ol className="mt-6 space-y-6">
                {steps.map(([title, text], i) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy font-display text-lg font-semibold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-ink">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-stone">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border-t-4 border-terracotta pt-6">
              <h2 className="font-display text-2xl font-semibold text-ink">Tuition & aid</h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim
                ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                Questions? Call{" "}
                <a href={SITE.phoneHref} className="font-semibold text-terracotta underline-offset-4 hover:underline">
                  {SITE.phone}
                </a>{" "}
                or email{" "}
                <a href={SITE.emailHref} className="font-semibold text-terracotta underline-offset-4 hover:underline">
                  {SITE.email}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-sm border border-navy/10 bg-cream p-6 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-ink">Request information</h2>
              <p className="mt-2 text-sm text-stone">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
              </p>
              <div className="mt-8">
                <ApplyForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

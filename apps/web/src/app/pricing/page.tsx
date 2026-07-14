import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Pricing — DartRelay",
  description: "DartRelay preview access and future plan direction.",
};

const plans = [
  {
    name: "Preview",
    price: "$0",
    note: "Current repository stage",
    available: true,
    features: ["Local Flutter package", "Next.js web console", "Health monitoring route"],
  },
  {
    name: "Team",
    price: "To be announced",
    note: "After delivery APIs are defined",
    available: false,
    features: ["Shared projects", "Staged rollouts", "Release history"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "Planned",
    available: false,
    features: ["Organization controls", "Audit capabilities", "Deployment support"],
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#07110f] text-[#f4f7f3]">
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-16 lg:px-8 lg:pt-24">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-emerald-300">
            Pricing
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
            Start in preview.
            <span className="block text-emerald-200">Pay when the product is ready.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Billing is not implemented. Paid plan prices and limits will be published
            only after the patch delivery API is defined and testable.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex min-h-[28rem] flex-col rounded-3xl border p-7 ${
                plan.available
                  ? "border-emerald-300/35 bg-emerald-300/[0.07]"
                  : "border-white/10 bg-white/[0.025]"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-medium">{plan.name}</h2>
                <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-zinc-500">
                  {plan.available ? "Available" : "Planned"}
                </span>
              </div>
              <p className="mt-8 text-3xl font-semibold tracking-tight text-white">
                {plan.price}
              </p>
              <p className="mt-2 text-sm text-zinc-500">{plan.note}</p>
              <ul className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm text-zinc-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="text-emerald-300" aria-hidden="true">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <span
                className={`mt-auto rounded-xl px-4 py-3 text-center text-sm font-medium ${
                  plan.available
                    ? "bg-emerald-300 text-emerald-950"
                    : "border border-white/10 text-zinc-500"
                }`}
              >
                {plan.available ? "No billing required" : "Not yet available"}
              </span>
            </article>
          ))}
        </div>
      </section>

      <div className="border-t border-white/10">
        <SiteFooter />
      </div>
    </main>
  );
}

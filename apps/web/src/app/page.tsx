import { RelayStatus } from "@/components/relay-status";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import styles from "./page.module.scss";

const features = [
  {
    label: "01",
    title: "Signed by default",
    description:
      "Every release is designed around verifiable artifacts and explicit trust boundaries.",
  },
  {
    label: "02",
    title: "Controlled rollout",
    description:
      "Move from internal testing to production without turning releases into guesswork.",
  },
  {
    label: "03",
    title: "Flutter focused",
    description:
      "A small client surface keeps integration predictable across your Flutter apps.",
  },
];

export default function Home() {
  return (
    <main className={`${styles.shell} min-h-screen bg-[#07110f] text-[#f4f7f3]`}>
      <div className={styles.grid} aria-hidden="true" />

      <SiteHeader />

      <section
        id="top"
        className="relative z-10 mx-auto grid max-w-6xl gap-16 px-6 pb-24 pt-20 lg:grid-cols-[1.18fr_0.82fr] lg:items-end lg:px-8 lg:pb-32 lg:pt-28"
      >
        <div>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.28em] text-emerald-300">
            Flutter delivery infrastructure
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-7xl lg:text-[5.6rem]">
            Ship Dart safely.
            <span className="mt-2 block text-emerald-200">Keep Flutter moving.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
            DartRelay is the release layer for teams that need fast delivery without
            giving up verification, rollout control, or visibility.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#architecture"
              className="rounded-full bg-emerald-300 px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-200"
            >
              Explore the foundation
            </a>
            <span className="rounded-full border border-white/10 px-5 py-3 font-mono text-sm text-zinc-400">
              v0.0.1 · foundation
            </span>
          </div>
        </div>

        <RelayStatus />
      </section>

      <section
        id="architecture"
        className="relative z-10 border-y border-white/10 bg-black/15"
      >
        <div className="mx-auto grid max-w-6xl divide-y divide-white/10 px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {features.map((feature) => (
            <article key={feature.label} className="py-10 md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="font-mono text-xs text-emerald-300/80">{feature.label}</p>
              <h2 className="mt-5 text-xl font-medium tracking-tight text-white">
                {feature.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

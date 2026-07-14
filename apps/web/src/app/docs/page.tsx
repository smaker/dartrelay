import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Documentation — DartRelay",
  description: "Set up the DartRelay monorepo, web app, and Flutter package.",
};

const sections = [
  {
    id: "workspace",
    title: "Workspace",
    body: "DartRelay keeps the web console and Flutter package in one repository while letting each ecosystem use its native workspace tooling.",
    code: `apps/web                 # Next.js web app
packages/dartrelay       # Flutter package`,
  },
  {
    id: "web",
    title: "Run the web app",
    body: "Install the pnpm workspace once, then start the Next.js development server from the repository root.",
    code: `pnpm install
pnpm dev`,
  },
  {
    id: "flutter",
    title: "Use the Flutter package locally",
    body: "The package is currently a local foundation and is not published to pub.dev. Reference it by path while its public delivery API is being defined.",
    code: `dependencies:
  dartrelay:
    path: ../dartrelay/packages/dartrelay`,
  },
  {
    id: "health",
    title: "Health endpoint",
    body: "The web app exposes a small dynamic endpoint used by the status card through Axios and TanStack Query.",
    code: `GET /api/health

{
  "service": "dartrelay-web",
  "status": "operational"
}`,
  },
];

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-[#07110f] text-[#f4f7f3]">
      <SiteHeader />

      <div className="mx-auto grid max-w-6xl gap-14 px-6 pb-24 pt-16 lg:grid-cols-[15rem_1fr] lg:px-8 lg:pt-24">
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-emerald-300">
            Documentation
          </p>
          <nav className="mt-6 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="whitespace-nowrap rounded-lg px-3 py-2 text-sm text-zinc-500 transition hover:bg-white/5 hover:text-white"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </aside>

        <article className="max-w-3xl">
          <header className="border-b border-white/10 pb-12">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
              Getting started
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
              Build with DartRelay.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
              The repository is ready for web development and local Flutter package
              integration. Patch delivery itself remains intentionally unimplemented.
            </p>
          </header>

          <div className="divide-y divide-white/10">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-8 py-12">
                <h2 className="text-2xl font-medium tracking-tight text-white">
                  {section.title}
                </h2>
                <p className="mt-4 leading-7 text-zinc-400">{section.body}</p>
                <pre className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-black/25 p-5 font-mono text-sm leading-6 text-emerald-100">
                  <code>{section.code}</code>
                </pre>
              </section>
            ))}
          </div>
        </article>
      </div>

      <div className="border-t border-white/10">
        <SiteFooter />
      </div>
    </main>
  );
}

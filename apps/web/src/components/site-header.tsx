import Link from "next/link";

const links = [
  { href: "/docs", label: "Docs" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#status", label: "Status" },
];

export function SiteHeader() {
  return (
    <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-7 lg:px-8">
      <Link href="/" className="flex items-center gap-3" aria-label="DartRelay home">
        <span className="grid size-9 place-items-center rounded-xl border border-emerald-300/25 bg-emerald-300/10 font-mono text-sm font-bold text-emerald-200">
          DR
        </span>
        <span className="hidden text-sm font-semibold tracking-[0.18em] text-white sm:inline">
          DARTRELAY
        </span>
      </Link>
      <div className="flex items-center gap-1 sm:gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white sm:px-4"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

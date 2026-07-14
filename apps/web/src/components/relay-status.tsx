"use client";

import { useQuery } from "@tanstack/react-query";
import styles from "@/app/page.module.scss";
import { getHealth } from "@/lib/api";

export function RelayStatus() {
  const { data, isError, isFetching, refetch } = useQuery({
    queryKey: ["health"],
    queryFn: getHealth,
  });

  const state = isError ? "Unavailable" : data ? "Operational" : "Checking";

  return (
    <aside
      id="status"
      className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/20 backdrop-blur-sm"
      aria-live="polite"
    >
      <div className="flex items-center justify-between gap-6">
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-zinc-500">
            Web service
          </p>
          <p className="mt-2 text-lg font-medium text-white">{state}</p>
        </div>
        <span
          className={`${data && !isError ? styles.statusDot : ""} size-2.5 rounded-full ${
            isError ? "bg-rose-400" : data ? "bg-emerald-300" : "bg-amber-300"
          }`}
          aria-hidden="true"
        />
      </div>

      <dl className="mt-8 space-y-3 border-t border-white/10 pt-5 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-zinc-500">Service</dt>
          <dd className="font-mono text-xs text-zinc-300">{data?.service ?? "dartrelay-web"}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-zinc-500">Last check</dt>
          <dd className="font-mono text-xs text-zinc-300">
            {data ? new Date(data.checkedAt).toLocaleTimeString() : "—"}
          </dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={() => refetch()}
        disabled={isFetching}
        className="mt-6 w-full rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300 transition hover:border-white/20 hover:bg-white/5 hover:text-white disabled:cursor-wait disabled:opacity-60"
      >
        {isFetching ? "Checking…" : "Check again"}
      </button>
    </aside>
  );
}

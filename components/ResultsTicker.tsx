import { Trophy } from "lucide-react";

type Result = { id: string; name: string; result?: string };

/** Broadcast-style strip of recent results that scrolls on its own. */
export default function ResultsTicker({ results, label }: { results: Result[]; label: string }) {
  const items = results.filter((t) => t.result).slice(0, 8);
  if (!items.length) {
    return null;
  }

  const strip = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t.id} className="flex items-center gap-3 whitespace-nowrap px-4 text-xs md:px-6 md:text-sm">
          <Trophy size={14} className="text-yellow-400" aria-hidden="true" />
          <span className="font-semibold text-yellow-400">{t.result}</span>
          <span className="text-slate-300">{t.name}</span>
          <span className="pl-3 text-yellow-400/40" aria-hidden="true">◆</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={label} className="relative flex items-stretch overflow-hidden border-y border-yellow-400/20 bg-[#0b0e17]">
      <p className="relative z-10 flex shrink-0 items-center bg-yellow-400 px-3 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-black md:px-6 md:text-xs md:tracking-[0.25em]">
        {label}
      </p>
      <div className="ticker-mask relative flex min-w-0 flex-1 overflow-hidden">
        {/* Two copies so the loop is seamless at -50%. */}
        <div className="ticker-track flex w-max">
          {strip(false)}
          {strip(true)}
        </div>
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";
import { PRICE, t } from "@/lib/content";

// Цена и формат занятий — сразу под первым экраном
export default function Price() {
  return (
    <section id="price" className="relative border-t border-red-600/30 bg-graphite">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-400">{t.price.label}</p>
            <p className="text-glow mt-1 whitespace-nowrap text-5xl font-black italic text-hyper-bright sm:text-6xl">
              {PRICE}
            </p>
          </div>
          <a
            href="#register"
            className="clip-corner glow-red group inline-flex items-center justify-center gap-2 bg-hyper px-7 py-4 font-bold uppercase tracking-wide text-white transition hover:bg-hyper-bright"
          >
            {t.price.cta}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-px border border-red-600/30 bg-red-600/30 md:grid-cols-4">
          {t.price.facts.map((f) => (
            <div key={f.label} className="bg-graphite px-4 py-4 sm:px-5">
              <dt className="sr-only">{f.label}</dt>
              <dd className="text-lg font-bold text-white sm:text-xl">{f.value}</dd>
              <dd className="mt-1 font-mono text-[10px] uppercase tracking-widest text-neutral-500">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

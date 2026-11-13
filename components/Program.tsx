import { ChevronDown } from "lucide-react";
import { t } from "@/lib/content";
import { PROGRAM } from "@/lib/program";
import SectionHeading from "./SectionHeading";

// 13 занятий компактным списком: темы раскрываются по клику (без JS — нативный <details>)
export default function Program() {
  return (
    <section id="program" className="relative border-t border-red-600/20 py-20 sm:py-24">
      <div className="bg-grid absolute inset-0 -z-10 opacity-50" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading tag={t.program.tag} title={t.program.title} subtitle={t.program.subtitle} />

        <ol className="mt-12 grid items-start gap-3 lg:grid-cols-2">
          {PROGRAM.map((lesson, i) => (
            <li key={lesson.title}>
              <details className="group border border-red-600/30 bg-graphite/90 transition-colors open:border-red-600/70 hover:border-red-600/60">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <span className="w-8 shrink-0 font-mono text-sm font-bold text-hyper-bright">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-semibold leading-snug text-white">{lesson.title}</span>
                  <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-widest text-neutral-600 sm:inline">
                    {lesson.points.length} {t.program.topics}
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-neutral-500 transition-transform group-open:rotate-180 group-open:text-hyper-bright" />
                </summary>
                <ul className="space-y-1.5 border-t border-red-600/20 px-5 py-4 pl-[4.25rem] text-sm leading-relaxed text-neutral-400">
                  {lesson.points.map((p) => (
                    <li key={p} className="relative before:absolute before:-left-4 before:top-[0.6em] before:h-1 before:w-1 before:bg-hyper-bright">
                      {p}
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

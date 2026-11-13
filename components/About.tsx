import { Clock, GraduationCap, MapPin, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import { t } from "@/lib/content";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

const ICONS: LucideIcon[] = [Wrench, GraduationCap, ShieldCheck];

// О сервисном центре HYPER + почему заниматься у нас — одна компактная секция
export default function About() {
  return (
    <section id="about" className="relative border-t border-red-600/20 bg-graphite py-20 sm:py-24">
      <div className="bg-rays absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading tag={t.about.tag} title={t.about.title} />
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">{t.about.text}</p>

          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-500">{t.about.servicesLabel}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {t.about.services.map((s) => (
              <li key={s} className="border border-red-600/30 bg-black/40 px-3 py-1.5 text-sm text-neutral-200">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-2 text-sm text-neutral-400 sm:flex-row sm:gap-6">
            <a href={site.map} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
              <MapPin className="h-4 w-4 text-hyper-bright" /> {t.footer.address}
            </a>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-hyper-bright" /> {t.footer.hours}
            </span>
          </div>
        </div>

        <ul className="grid gap-px border border-red-600/30 bg-red-600/30 lg:mt-10">
          {t.about.items.map((item, i) => {
            const Icon = ICONS[i] ?? Wrench;
            return (
              <li key={item.title} className="flex items-start gap-4 bg-ink/95 p-5 sm:p-6">
                <div className="grid h-11 w-11 shrink-0 place-items-center bg-hyper text-white shadow-[0_0_24px_-6px_rgb(229_9_20/0.8)]">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-bold text-white sm:text-lg">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-400">{item.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

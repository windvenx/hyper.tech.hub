"use client";

import { useEffect, useState } from "react";

// Старт потока: 15 декабря 2026, 10:00 по Бишкеку (UTC+6)
const START = new Date("2026-12-15T10:00:00+06:00").getTime();

const UNITS = [
  { key: "d", label: "дней", ms: 86_400_000 },
  { key: "h", label: "часов", ms: 3_600_000 },
  { key: "m", label: "минут", ms: 60_000 },
  { key: "s", label: "секунд", ms: 1_000 },
] as const;

function split(diff: number) {
  let rest = Math.max(0, diff);
  return UNITS.map((u) => {
    const v = Math.floor(rest / u.ms);
    rest -= v * u.ms;
    return v;
  });
}

export default function Countdown() {
  // null до монтирования — чтобы разметка сервера и браузера совпадала
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const started = now !== null && now >= START;
  const values = now === null ? null : split(START - now);

  return (
    <div className="mt-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-400">
        {started ? "Поток стартовал 15 декабря" : <>Старт <span className="text-hyper-bright">15 декабря</span> · до начала</>}
      </p>
      {!started && (
        <div className="mt-3 flex gap-2" role="timer" aria-live="off">
          {UNITS.map((u, i) => (
            <div key={u.key} className="min-w-[4.25rem] border border-red-600/40 bg-black/50 px-3 py-2 text-center">
              <div className="font-mono text-2xl font-bold tabular-nums text-white sm:text-3xl">
                {values ? String(values[i]).padStart(2, "0") : "--"}
              </div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-neutral-500">{u.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

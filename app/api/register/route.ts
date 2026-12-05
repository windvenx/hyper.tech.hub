import { NextResponse } from "next/server";
import { ABOUT_MAX, normalizePhone, validateRegistration } from "@/lib/validation";

export const runtime = "nodejs";
export const maxDuration = 30;

const LEVEL_LABELS: Record<string, string> = {
  beginner: "С нуля",
  intermediate: "Знает основы",
  advanced: "Есть опыт",
};

type Application = {
  date: string;
  name: string;
  phone: string;
  level: string;
  about: string;
  userAgent: string;
};

export async function POST(req: Request) {
  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  const secret = process.env.GOOGLE_SCRIPT_SECRET;
  const tgToken = process.env.TELEGRAM_BOT_TOKEN;
  const tgChat = process.env.TELEGRAM_CHAT_ID;

  const hasSheet = !!(scriptUrl && secret);
  const hasTelegram = !!(tgToken && tgChat);

  if (!hasSheet && !hasTelegram) {
    console.error("[register] не задан ни Google (GOOGLE_SCRIPT_*), ни Telegram (TELEGRAM_*)");
    return NextResponse.json({ ok: false, error: "server_not_configured" }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Бот заполнил скрытое поле — делаем вид, что всё хорошо, но ничего не сохраняем
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const input = {
    name: String(body.name ?? "").trim().slice(0, 100),
    phone: String(body.phone ?? "").trim().slice(0, 30),
    level: String(body.level ?? ""),
    about: String(body.about ?? "").trim().slice(0, ABOUT_MAX),
  };

  const errors = validateRegistration(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const app: Application = {
    date: new Date().toLocaleString("ru-RU", { timeZone: "Asia/Bishkek" }),
    name: input.name,
    phone: "+" + normalizePhone(input.phone),
    level: LEVEL_LABELS[input.level],
    about: input.about,
    userAgent: req.headers.get("user-agent")?.slice(0, 200) ?? "",
  };

  // Сначала таблица, затем копия в Telegram с пометкой, записалась ли заявка в таблицу
  let sheetOk = false;
  if (hasSheet) {
    try {
      await sendToSheet(scriptUrl!, secret!, app);
      sheetOk = true;
    } catch (err) {
      console.error("[register] sheet", err);
    }
  }

  let telegramOk = false;
  if (hasTelegram) {
    try {
      await sendToTelegram(tgToken!, tgChat!, app, hasSheet ? sheetOk : null);
      telegramOk = true;
    } catch (err) {
      console.error("[register] telegram", err);
    }
  }

  if (sheetOk || telegramOk) {
    return NextResponse.json({ ok: true });
  }

  // Ничего не сохранилось: оставляем заявку хотя бы в логах Vercel
  console.error("[register] LOST APPLICATION", JSON.stringify(app));
  return NextResponse.json({ ok: false, error: "save_failed" }, { status: 502 });
}

async function sendToSheet(url: string, secret: string, app: Application) {
  // Apps Script отвечает редиректом 302 — fetch проходит его автоматически
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, ...app }),
    redirect: "follow",
    cache: "no-store",
    // Без таймаута зависший ответ Google держит кнопку «Отправка…» минутами
    signal: AbortSignal.timeout(15000),
  });

  const text = await res.text();
  let result: { ok?: boolean; error?: string } = {};
  try {
    result = JSON.parse(text);
  } catch {
    // Если пришёл HTML — скорее всего, неверный URL или доступ к веб-приложению не «Все»
    throw new Error(`Unexpected response from Apps Script: ${text.slice(0, 200)}`);
  }

  if (!res.ok || !result.ok) {
    throw new Error(`Apps Script error: ${result.error ?? res.status}`);
  }
}

async function sendToTelegram(token: string, chatId: string, app: Application, sheetOk: boolean | null) {
  const status =
    sheetOk === null ? "" : sheetOk ? "✅ записана в таблицу" : "⚠️ НЕ записана в таблицу — внесите вручную";
  const text = [
    "📝 Новая заявка",
    status,
    "",
    `Имя: ${app.name}`,
    `Телефон: ${app.phone}`,
    `Уровень: ${app.level}`,
    `О себе: ${app.about}`,
    "",
    app.date,
  ]
    .filter((line, i) => !(i === 1 && line === ""))
    .join("\n");

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    throw new Error(`Telegram error ${res.status}: ${(await res.text()).slice(0, 200)}`);
  }
}

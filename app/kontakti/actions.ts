"use server";

// Изпраща запитването от формата на имейла от .env чрез Resend (без база данни).
// Нужни променливи: RESEND_API_KEY, CONTACT_TO_EMAIL. По желание: CONTACT_FROM_EMAIL.
// Без верифициран домейн в Resend подателят е onboarding@resend.dev и писмата
// стигат само до имейла на акаунта в Resend — затова CONTACT_TO_EMAIL е той.

export type Field = "name" | "phone" | "email" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<Field, string>>;
  values?: Partial<Record<Field, string>>;
};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const text = (fd: FormData, key: string, max: number) =>
  String(fd.get(key) ?? "")
    .trim()
    .slice(0, max);

export async function sendContact(_prev: ContactState, fd: FormData): Promise<ContactState> {
  const values = {
    name: text(fd, "name", 80),
    phone: text(fd, "phone", 30),
    email: text(fd, "email", 120),
    message: text(fd, "message", 2000),
  };

  // Защита от ботове: скрито поле и твърде бързо изпращане.
  const startedAt = Number(fd.get("startedAt") ?? 0);
  if (text(fd, "website", 200) || (startedAt && Date.now() - startedAt < 2500)) {
    return { status: "success", message: "Благодаря! Ще се свържа с вас скоро." };
  }

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Моля, напишете името си.";
  if (!values.phone && !values.email) {
    errors.phone = "Оставете телефон или имейл, за да се свържа с вас.";
  }
  if (values.phone && !/^[+\d][\d\s()-]{5,}$/.test(values.phone)) {
    errors.phone = "Телефонът не изглежда правилен.";
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Имейлът не изглежда правилен.";
  }

  if (Object.keys(errors).length) {
    return { status: "error", message: "Моля, проверете отбелязаните полета.", errors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return {
      status: "error",
      message: "Формата временно не работи. Моля, пишете ми във Facebook или Instagram.",
      values,
    };
  }

  const rows: [string, string][] = [
    ["Име", values.name],
    ["Телефон", values.phone || "—"],
    ["Имейл", values.email || "—"],
  ];

  const html = `
  <div style="font-family:Georgia,serif;background:#f8f5f0;padding:32px;color:#1e1c1a">
    <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #e4dbd0;padding:32px">
      <p style="font:600 11px/1 Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#7a6656;margin:0 0 12px">Ново запитване от сайта</p>
      <h1 style="font-weight:400;font-size:28px;margin:0 0 24px">Запитване от ${escapeHtml(values.name)}</h1>
      <table style="width:100%;border-collapse:collapse;font:15px/1.5 Arial,sans-serif">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:10px 0;border-top:1px solid #efe9e1;color:#6e655d;width:140px">${k}</td><td style="padding:10px 0;border-top:1px solid #efe9e1">${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      ${
        values.message
          ? `<p style="font:15px/1.7 Arial,sans-serif;white-space:pre-wrap;margin:24px 0 0;padding-top:20px;border-top:1px solid #efe9e1">${escapeHtml(values.message)}</p>`
          : ""
      }
    </div>
  </div>`;

  const plain = [...rows.map(([k, v]) => `${k}: ${v}`), "", values.message].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `Сайт – Кристиана Топузова <${from}>`,
        to: [to],
        ...(values.email ? { reply_to: values.email } : {}),
        subject: `Запитване от сайта – ${values.name}`,
        html,
        text: plain,
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("Contact form: Resend returned", res.status, await res.text());
      throw new Error("send failed");
    }
  } catch {
    return {
      status: "error",
      message: "Нещо се обърка при изпращането. Моля, опитайте отново или ми пишете във Facebook.",
      values,
    };
  }

  return {
    status: "success",
    message: "Благодаря! Получих запитването ви и ще се свържа с вас скоро.",
  };
}

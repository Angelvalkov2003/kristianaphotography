"use client";

import { useActionState, useState } from "react";
import { sendContact, type ContactState, type Field } from "@/app/kontakti/actions";

const initial: ContactState = { status: "idle", message: "" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const [startedAt] = useState(() => Date.now());

  if (state.status === "success") {
    return (
      <div className="anim-rise rounded-3xl bg-sand px-7 py-14 text-center sm:px-12" role="status">
        <SuccessMark />
        <p className="mt-8 font-serif text-3xl text-ink sm:text-4xl">Благодаря!</p>
        <p className="mx-auto mt-4 max-w-sm text-ink-soft">{state.message}</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.errors ?? {};

  return (
    <form action={action} noValidate className="space-y-7">
      <input type="hidden" name="startedAt" value={startedAt} />
      {/* Поле-капан за ботове */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Уебсайт
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Input name="name" label="Име" autoComplete="name" defaultValue={v.name} error={err.name} required />

      <div className="grid gap-7 sm:grid-cols-2">
        <Input name="phone" label="Телефон" type="tel" autoComplete="tel" inputMode="tel" defaultValue={v.phone} error={err.phone} />
        <Input name="email" label="Имейл" type="email" autoComplete="email" defaultValue={v.email} error={err.email} />
      </div>

      <Input name="message" label="Съобщение" textarea defaultValue={v.message} error={err.message} />

      {state.status === "error" && (
        <p role="alert" className="anim-rise rounded-2xl bg-[#f3e3dd] px-5 py-4 text-sm text-[#7d2f24]">
          {state.message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-6 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="group relative flex h-14 min-w-[13rem] items-center justify-center overflow-hidden rounded-full bg-ink px-8 text-[0.9rem] font-medium text-paper transition-[background-color,transform] duration-500 hover:bg-ink-soft active:scale-[0.98] disabled:cursor-wait"
        >
          <span className={`transition-all duration-500 ${pending ? "-translate-y-8 opacity-0" : ""}`}>
            Изпрати запитване
          </span>
          <span
            aria-hidden={!pending}
            className={`absolute inset-0 flex items-center justify-center gap-1.5 transition-all duration-500 ${
              pending ? "" : "translate-y-8 opacity-0"
            }`}
          >
            <span className="sr-only">Изпращане…</span>
            {[0, 1, 2].map((i) => (
              <span key={i} className="dot-pulse h-1.5 w-1.5 rounded-full bg-paper" style={{ animationDelay: `${i * 160}ms` }} />
            ))}
          </span>
        </button>
        <p className="text-xs leading-relaxed text-muted">Отговарям обикновено до един ден.</p>
      </div>
    </form>
  );
}

type InputProps = {
  name: Field;
  label: string;
  error?: string;
  textarea?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "name">;

function Input({ name, label, error, textarea, className = "", ...rest }: InputProps) {
  const id = `f-${name}`;
  const base =
    "peer block w-full border-0 border-b bg-transparent px-0 pt-6 pb-2.5 text-[1.05rem] text-ink outline-none transition-colors duration-500 placeholder:text-transparent focus:placeholder:text-muted/60 focus:ring-0";
  const line = error ? "border-[#9a3b2e]" : "border-ink/20 focus:border-ink";
  return (
    <div className={`relative ${className}`}>
      {textarea ? (
        <textarea
          id={id}
          name={name}
          rows={4}
          placeholder=" "
          defaultValue={rest.defaultValue as string | undefined}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={`${base} ${line} resize-none`}
        />
      ) : (
        <input
          id={id}
          name={name}
          placeholder=" "
          {...rest}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          className={`${base} ${line}`}
        />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-6 left-0 origin-left text-[1.05rem] text-muted transition-all duration-500 ease-(--ease-soft) peer-focus:top-0 peer-focus:text-[0.8rem] peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[0.8rem]"
      >
        {label}
        {rest.required && <span aria-hidden className="text-taupe-deep"> *</span>}
      </label>
      {/* Линия, която се „изтегля“ при фокус */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-700 ease-(--ease-soft) peer-focus:scale-x-100"
      />
      {error && (
        <p id={`${id}-err`} className="anim-rise mt-2 text-sm text-[#9a3b2e]">
          {error}
        </p>
      )}
    </div>
  );
}

function SuccessMark() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden className="mx-auto text-taupe-deep">
      <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="1" className="draw-line" style={{ ["--len" as string]: 190 }} />
      <path d="M21 33l7 7 15-16" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className="draw-line" style={{ ["--len" as string]: 40, animationDelay: "500ms" }} />
    </svg>
  );
}

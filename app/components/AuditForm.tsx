"use client";

import { type FormEvent } from "react";
import { MdArrowOutward } from "react-icons/md";
import { PAGELENS_URL } from "@/app/lib/site";

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

// URL box for the PageLens audit. A plain GET form, so it works without
// JavaScript: it opens pagelens.lumixus-studio.com/?url=<site> in a new tab.
// The handler only records the event and tidies the address.
const AuditForm = ({
  id = "audit-url",
  buttonLabel = "Audit my site",
  placement = "section",
  variant = "default",
}: {
  id?: string;
  buttonLabel?: string;
  placement?: string;
  variant?: "default" | "hero" | "light";
}) => {
  const hero = variant === "hero";
  const light = variant === "light";
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const input = e.currentTarget.elements.namedItem("url") as HTMLInputElement;
    input.value = input.value.trim();
    (window as GtagWindow).gtag?.("event", "audit_start", { form_name: "pagelens", placement });
  };

  return (
    <form
      action={PAGELENS_URL}
      method="get"
      target="_blank"
      onSubmit={onSubmit}
      className={`flex flex-col sm:flex-row ${
        light ? "gap-2 rounded-[28px] border border-ink/20 bg-white p-1.5 sm:rounded-full" : hero ? "gap-2" : "gap-3 max-w-xl"
      }`}
    >
      <label htmlFor={id} className="sr-only">
        Your website address
      </label>
      <input
        id={id}
        name="url"
        type="text"
        inputMode="url"
        autoComplete="url"
        spellCheck={false}
        required
        placeholder="yourcompany.com"
        className={`min-w-0 flex-1 rounded-full px-6 py-4 focus:outline-none ${
          light
            ? "bg-transparent text-[16px] text-ink placeholder:text-ink/50 focus:ring-2 focus:ring-primary/30"
            : hero
            ? "border border-transparent bg-transparent text-[16px] sm:text-[17px] focus:border-lilac/40"
            : "border border-white/15 bg-white/5 text-[15px] focus:border-primary"
        } ${light ? "" : "text-fog placeholder:text-white/35"}`}
      />
      <button
        type="submit"
        className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold transition-colors ${
          hero || light
            ? "bg-primary text-white shadow-[0_10px_30px_-8px_rgba(54,0,255,0.8)] hover:bg-accent"
            : "bg-fog text-ink hover:bg-white"
        }`}
      >
        {buttonLabel}
        <MdArrowOutward className="text-base transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
    </form>
  );
};

export default AuditForm;

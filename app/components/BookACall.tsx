"use client";
import React, { useEffect, useRef, useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import * as yup from "yup";
import { Controller, useForm, type Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Container from "@/app/components/Elements/Container";
import { SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";
import Select from "@/app/components/Elements/Select";
import { BOOKING_URL } from "@/app/lib/site";
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  type LeadResponse,
} from "@/app/lib/leads";

const schema = yup.object().shape({
  fullName: yup.string().trim().required("Full name is required."),
  email: yup.string().trim().email("Enter a valid email address.").required("Email is required."),
  phoneNumber: yup
    .string()
    .transform((val) => (val === "" ? undefined : val))
    .notRequired()
    .min(7, "Phone number looks too short.")
    .max(20, "Phone number looks too long."),
  business: yup.string().trim().required("Company name is required."),
  website: yup.string().notRequired(),
  service: yup.string().notRequired(),
  budget: yup.string().notRequired(),
  timeline: yup.string().notRequired(),
  message: yup
    .string()
    .trim()
    .min(10, "Tell us a little more about what you need.")
    .required("Tell us a little about what you need."),
});

type FormValues = {
  fullName: string;
  email: string;
  phoneNumber?: string | null;
  business: string;
  website?: string | null;
  service?: string | null;
  budget?: string | null;
  timeline?: string | null;
  message: string;
};
type FieldName = keyof FormValues;

// What happens after someone sends the form, so the next step is never a guess.
const NEXT_STEPS = [
  { n: "01", title: "We read it ourselves", body: "A personal reply within one business day, not an autoresponder." },
  { n: "02", title: "A 30-minute call", body: "How you win clients today, where it's leaking, and whether we're a fit." },
  { n: "03", title: "A plan you can use", body: "The first moves we'd make, with or without us. No pitch deck." },
];

const inputClasses = (hasError: boolean) =>
  `w-full rounded-xl border bg-white px-4 py-3.5 text-[15px] text-ink placeholder:text-ink/45 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 ${
    hasError ? "border-red-500" : "border-ink/20 hover:border-ink/40 focus:border-primary"
  }`;

const labelClasses = "mb-1.5 block text-[13px] font-medium text-ink/80";

// UTM tags and click IDs, so each lead shows which campaign or post sent it.
const readAttribution = () => {
  if (typeof window === "undefined") return { page: "", referrer: "", utm: "" };
  const params = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "li_fat_id"];
  const utm = keys
    .filter((k) => params.get(k))
    .map((k) => `${k}=${params.get(k)}`)
    .join("&");
  return { page: window.location.href, referrer: document.referrer, utm };
};

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

const BookACall = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lead, setLead] = useState<{ name: string; email: string; autoReply: boolean } | null>(null);
  const shownAt = useRef<number>(0);
  const hpRef = useRef<HTMLInputElement>(null);
  const attribution = useRef({ page: "", referrer: "", utm: "" });

  useEffect(() => {
    shownAt.current = Date.now();
    attribution.current = readAttribution();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    control,
    setError,
    formState: { errors },
  } = useForm<FormValues>({ resolver: yupResolver(schema) as unknown as Resolver<FormValues> });


  const onSubmit = async (data: FormValues) => {
    setStatus("sending");
    setSubmitError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          ...attribution.current,
          hp: hpRef.current?.value ?? "",
          elapsedMs: Date.now() - shownAt.current,
        }),
      });
      const body = (await res.json().catch(() => null)) as LeadResponse | null;

      if (!res.ok || !body || !body.ok) {
        if (body && !body.ok && body.fieldErrors) {
          Object.entries(body.fieldErrors).forEach(([name, message]) =>
            setError(name as FieldName, { type: "server", message })
          );
        }
        setSubmitError(
          (body && !body.ok && body.error) ||
            "Your message didn't go through. Please try again, or email lumixusstudio@gmail.com."
        );
        setStatus("idle");
        return;
      }

      // Conversion event for GA4 (mark "generate_lead" as a key event in GA4).
      const w = window as GtagWindow;
      w.gtag?.("event", "generate_lead", {
        form_name: "contact",
        service: data.service || "not specified",
        budget: data.budget || "not specified",
      });

      setLead({ name: data.fullName, email: data.email, autoReply: Boolean(body.autoReply) });
      setStatus("sent");
      reset();
    } catch {
      setSubmitError(
        "We couldn't reach the server. Check your connection and try again, or email lumixusstudio@gmail.com."
      );
      setStatus("idle");
    }
  };

  // Prefill the booking page so the next step takes one click.
  const bookingLink = lead
    ? `${BOOKING_URL}?name=${encodeURIComponent(lead.name)}&email=${encodeURIComponent(lead.email)}`
    : BOOKING_URL;

  const fieldError = (name: FieldName) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-xs text-red-600">
        {errors[name]?.message as string}
      </p>
    ) : null;

  return (
    <section id="contact" className="paper cv-auto relative border-t border-ink/10 bg-fog text-ink py-24 sm:py-32">
      <Container>
        <SectionLabel index="08" label="Contact" caption="We reply within one business day." tone="light" />

        <div className="mt-14 sm:mt-20 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 items-start">
          {/* Left: what to expect, and other ways to reach us */}
          <div>
            <TwoTone
              lead="Tell us what you need."
              turn="We'll show you how to win the clients."
              tone="light"
              size="clamp(34px, 4.2vw, 58px)"
            />
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink/75" data-reveal>
              Ads, a new website, video, a full growth engine or just a second opinion. Tell us about your business
              and where new clients should be coming from.
            </p>

            <ol className="mt-10 border-t border-ink/15" data-reveal>
              {NEXT_STEPS.map((step) => (
                <li key={step.n} className="flex gap-5 border-b border-ink/15 py-5">
                  <span className="font-serif text-[30px] leading-none text-primary">{step.n}</span>
                  <span>
                    <span className="block text-[16px] font-semibold">{step.title}</span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-ink/70">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col gap-3 text-[14px]" data-reveal>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 font-semibold text-ink hover:text-primary transition-colors"
              >
                Rather talk now? Book a 30-minute call <MdArrowOutward aria-hidden="true" />
              </a>
              <a href="mailto:lumixusstudio@gmail.com" className="text-ink/70 hover:text-primary transition-colors">
                Or email lumixusstudio@gmail.com
              </a>
            </div>
          </div>

          {/* Right: the form */}
          <div className="rounded-md border border-ink/15 bg-white p-6 sm:p-10 shadow-[0_30px_80px_-40px_rgba(25,21,51,0.35)]" aria-live="polite">
            {status === "sent" ? (
              <div className="py-4">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="mb-2 text-xl font-semibold text-ink">
                  Thanks{lead ? `, ${lead.name.split(" ")[0]}` : ""}. Your message is in.
                </h3>
                <p className="max-w-md text-[15px] leading-relaxed text-ink/70">
                  {lead?.autoReply
                    ? `We've sent a confirmation to ${lead.email} and will reply personally within one business day.`
                    : "We'll reply personally within one business day."}{" "}
                  Want to skip the back-and-forth? Pick a time for your strategy call now.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={bookingLink}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-secondary"
                  >
                    Book your call now <MdArrowOutward aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      shownAt.current = Date.now();
                    }}
                    className="inline-flex items-center justify-center rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold text-ink/70 transition-colors hover:border-ink/40 hover:text-ink"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-ink/60">Send us a message</p>

                {/* Honeypot: hidden from people, filled by bots */}
                <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="company_fax">Leave this field empty</label>
                  <input id="company_fax" ref={hpRef} type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className={labelClasses}>Full name</label>
                    <input
                      id="c-name"
                      type="text"
                      autoComplete="name"
                      {...register("fullName")}
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? "fullName-error" : undefined}
                      className={inputClasses(!!errors.fullName)}
                    />
                    {fieldError("fullName")}
                  </div>
                  <div>
                    <label htmlFor="c-email" className={labelClasses}>Work email</label>
                    <input
                      id="c-email"
                      type="email"
                      autoComplete="email"
                      {...register("email")}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={inputClasses(!!errors.email)}
                    />
                    {fieldError("email")}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-business" className={labelClasses}>Company name</label>
                    <input
                      id="c-business"
                      type="text"
                      autoComplete="organization"
                      {...register("business")}
                      aria-invalid={!!errors.business}
                      aria-describedby={errors.business ? "business-error" : undefined}
                      className={inputClasses(!!errors.business)}
                    />
                    {fieldError("business")}
                  </div>
                  <div>
                    <label htmlFor="c-phone" className={labelClasses}>
                      Phone or WhatsApp <span className="text-ink/50">(optional)</span>
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      autoComplete="tel"
                      {...register("phoneNumber")}
                      aria-invalid={!!errors.phoneNumber}
                      aria-describedby={errors.phoneNumber ? "phoneNumber-error" : undefined}
                      className={inputClasses(!!errors.phoneNumber)}
                    />
                    {fieldError("phoneNumber")}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-website" className={labelClasses}>
                      Website <span className="text-ink/50">(optional)</span>
                    </label>
                    <input
                      id="c-website"
                      type="text"
                      inputMode="url"
                      autoComplete="url"
                      placeholder="yourcompany.com"
                      {...register("website")}
                      className={inputClasses(false)}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-service" className={labelClasses}>What do you need help with?</label>
                    <Controller
                      name="service"
                      control={control}
                      render={({ field }) => (
                        <Select
                          id="c-service"
                          tone="light"
                          name={field.name}
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          options={SERVICE_OPTIONS}
                          placeholder="Choose one"
                          label="What do you need help with?"
                        />
                      )}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-budget" className={labelClasses}>
                      Approximate budget <span className="text-ink/50">(optional)</span>
                    </label>
                    <Controller
                      name="budget"
                      control={control}
                      render={({ field }) => (
                        <Select
                          id="c-budget"
                          tone="light"
                          name={field.name}
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          options={BUDGET_OPTIONS}
                          placeholder="Choose a range"
                          label="Approximate budget (optional)"
                        />
                      )}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-timeline" className={labelClasses}>
                      When do you want to start? <span className="text-ink/50">(optional)</span>
                    </label>
                    <Controller
                      name="timeline"
                      control={control}
                      render={({ field }) => (
                        <Select
                          id="c-timeline"
                          tone="light"
                          name={field.name}
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          options={TIMELINE_OPTIONS}
                          placeholder="Choose a timeline"
                          label="When do you want to start? (optional)"
                        />
                      )}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-message" className={labelClasses}>How do you win clients today, and where is it getting stuck?</label>
                  <textarea
                    id="c-message"
                    rows={5}
                    {...register("message")}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`${inputClasses(!!errors.message)} resize-none`}
                  />
                  {fieldError("message")}
                </div>

                {submitError && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 text-[15px] font-semibold text-white transition-colors hover:bg-secondary disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                  {status !== "sending" && <MdArrowOutward className="text-lg" aria-hidden="true" />}
                </button>

                <p className="text-center text-xs text-ink/55">
                  We only use your details to reply to this enquiry. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default BookACall;

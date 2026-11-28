"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { MdArrowOutward, MdCheck, MdClose, MdPrint } from "react-icons/md";
import { BOOKING_URL } from "@/app/lib/site";
import {
  CHECKLIST,
  CHECKLIST_TOTAL,
  scoreChecklist,
  type Answer,
  type Answers,
} from "@/app/lib/checklist";
import type { LeadResponse } from "@/app/lib/leads";

const STORAGE_KEY = "lumixus-checklist-v1";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };
const track = (event: string, params: Record<string, unknown>) => (window as GtagWindow).gtag?.("event", event, params);

const readAttribution = () => {
  const params = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "li_fat_id"];
  const utm = keys
    .filter((k) => params.get(k))
    .map((k) => `${k}=${params.get(k)}`)
    .join("&");
  return { page: window.location.href, referrer: document.referrer, utm };
};

const ChoiceButton = ({
  active,
  kind,
  onClick,
  label,
}: {
  active: boolean;
  kind: Answer;
  onClick: () => void;
  label: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    aria-label={label}
    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ring-1 ${
      active
        ? kind === "yes"
          ? "bg-primary text-white ring-primary"
          : "bg-text text-white ring-text"
        : "bg-white text-text/70 ring-border hover:ring-text/30"
    }`}
  >
    {kind === "yes" ? <MdCheck aria-hidden="true" /> : <MdClose aria-hidden="true" />}
    {kind === "yes" ? "Yes" : "Not yet"}
  </button>
);

const Checklist = () => {
  const [answers, setAnswers] = useState<Answers>({});
  const [form, setForm] = useState({ fullName: "", email: "", business: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [sentKind, setSentKind] = useState<string>("");
  const shownAt = useRef(0);
  const hpRef = useRef<HTMLInputElement>(null);
  const completeTracked = useRef(false);
  const resultsRef = useRef<HTMLElement>(null);
  const [resultsInView, setResultsInView] = useState(false);

  // Hide the mobile score bar once the full results panel is on screen.
  useEffect(() => {
    const el = resultsRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setResultsInView(entry.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Restore answers from a previous visit. Storage can be unavailable
  // (private mode, blocked cookies); the checklist works the same without it.
  useEffect(() => {
    shownAt.current = Date.now();
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setAnswers(JSON.parse(saved));
    } catch {
      /* start fresh */
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      /* not saved, still usable */
    }
  }, [answers]);

  const result = useMemo(() => scoreChecklist(answers), [answers]);
  const complete = result.answered === CHECKLIST_TOTAL;

  useEffect(() => {
    if (complete && !completeTracked.current) {
      completeTracked.current = true;
      track("checklist_complete", { score: result.score, band: result.band.title });
    }
  }, [complete, result.score, result.band.title]);

  const setAnswer = (id: string, value: Answer) =>
    setAnswers((prev) => ({ ...prev, [id]: prev[id] === value ? undefined : value }));

  // The two weakest areas, with what to fix in each.
  const focus = result.weakest.slice(0, 2);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.fullName.trim() || !form.business.trim()) {
      setError("Please add your name and company.");
      return;
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    const gaps = focus.flatMap((a) => a.gaps).slice(0, 6);
    const message = [
      `Digital Presence Checklist: ${result.score}/${CHECKLIST_TOTAL} (${result.band.title}), ${result.answered}/${CHECKLIST_TOTAL} answered.`,
      ...result.areas.map((a) => `${a.title}: ${a.score}/${a.max}`),
      gaps.length ? `Gaps to start with:\n- ${gaps.join("\n- ")}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          service: "Digital Presence Checklist",
          message,
          source: "checklist",
          checklist: {
            score: result.score,
            total: CHECKLIST_TOTAL,
            band: result.band.title,
            areas: result.areas.map(({ title, score, max }) => ({ title, score, max })),
            gaps,
          },
          ...readAttribution(),
          hp: hpRef.current?.value ?? "",
          elapsedMs: Date.now() - shownAt.current,
        }),
      });
      const body = (await res.json().catch(() => null)) as LeadResponse | null;
      if (!res.ok || !body || !body.ok) {
        setError(
          (body && !body.ok && body.error) ||
            "That didn't go through. Please try again, or email lumixusstudio@gmail.com."
        );
        setStatus("idle");
        return;
      }
      track("generate_lead", { form_name: "checklist", score: result.score, band: result.band.title });
      setSentKind(body.autoReplyKind ?? "");
      setStatus("sent");
    } catch {
      setError("That didn't go through. Please check your connection and try again.");
      setStatus("idle");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-white px-4 py-3 text-[15px] text-text placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15";

  return (
    <div id="checklist-print" className="grid lg:grid-cols-[minmax(0,1fr)_380px] gap-10 lg:gap-14 items-start">
      {/* ── Questions ──────────────────────────────────────────── */}
      <div className="space-y-12">
        {CHECKLIST.map((area, ai) => {
          const areaScore = result.areas[ai];
          return (
            <section key={area.id} aria-labelledby={`area-${area.id}`} className="break-inside-avoid">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-border">
                <h2 id={`area-${area.id}`} className="scroll-mt-32 font-bold text-text text-[22px] sm:text-[26px] tracking-[-0.03em]">
                  <span className="text-primary tabular-nums mr-3 text-[15px] align-middle">0{ai + 1}</span>
                  {area.title}
                </h2>
                <span className="text-[14px] font-semibold text-muted tabular-nums whitespace-nowrap">
                  {areaScore.score}/{areaScore.max}
                </span>
              </div>
              <p className="mt-3 text-[15px] text-muted leading-relaxed">{area.why}</p>
              <ul className="mt-4 divide-y divide-border">
                {area.items.map((item) => (
                  <li key={item.id} className="py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                    <p className="flex-1 text-[16px] text-text/85 leading-relaxed">{item.text}</p>
                    <div className="flex gap-2 flex-shrink-0 print:hidden" role="group" aria-label={item.text}>
                      <ChoiceButton
                        kind="yes"
                        label="Yes"
                        active={answers[item.id] === "yes"}
                        onClick={() => setAnswer(item.id, "yes")}
                      />
                      <ChoiceButton
                        kind="no"
                        label="Not yet"
                        active={answers[item.id] === "no"}
                        onClick={() => setAnswer(item.id, "no")}
                      />
                    </div>
                    <span className="hidden print:inline text-[13px] font-semibold">
                      {answers[item.id] === "yes" ? "✓ Yes" : answers[item.id] === "no" ? "✗ Not yet" : "– Unanswered"}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        {/* Mobile: the score panel sits below the questions, so keep the score in view while answering. */}
        <div
          className={`lg:hidden fixed bottom-6 left-4 right-20 z-30 transition-all duration-200 print:hidden ${
            resultsInView ? "opacity-0 translate-y-4 pointer-events-none" : "opacity-100"
          }`}
        >
          <a
            href="#checklist-results"
            className="flex items-center justify-between gap-3 rounded-full bg-dark text-white pl-5 pr-2 py-2 shadow-xl shadow-dark/30"
          >
            <span className="text-[14px]">
              <span className="font-bold tabular-nums">
                {result.score}/{CHECKLIST_TOTAL}
              </span>
              <span className="text-white/55"> · {result.answered} answered</span>
            </span>
            <span className="rounded-full bg-primary px-4 py-2 text-[13px] font-semibold">See results</span>
          </a>
        </div>
      </div>

      {/* ── Score panel ────────────────────────────────────────── */}
      <aside ref={resultsRef} id="checklist-results" className="lg:sticky lg:top-28 space-y-5 scroll-mt-28">
        <div className="rounded-[24px] bg-dark text-white p-7 relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-primary/30 blur-3xl pointer-events-none" aria-hidden="true" />
          <p className="relative text-[13px] text-white/55">
            Your score · {result.answered}/{CHECKLIST_TOTAL} answered
          </p>
          <p className="relative mt-2 font-bold tracking-[-0.04em] leading-none" style={{ fontSize: "64px" }}>
            {result.score}
            <span className="text-white/35 text-[28px] tracking-normal">/{CHECKLIST_TOTAL}</span>
          </p>
          <p className="relative mt-4 font-semibold text-[#a7a9ff]" aria-live="polite">
            {result.answered === 0 ? "Answer the questions to see your score" : result.band.title}
          </p>
          {result.answered > 0 && (
            <p className="relative mt-2 text-[14px] text-white/65 leading-relaxed">{result.band.summary}</p>
          )}
          <ul className="relative mt-6 space-y-2.5">
            {result.areas.map((a) => (
              <li key={a.id}>
                <div className="flex justify-between text-[12px] text-white/60">
                  <span>{a.title}</span>
                  <span className="tabular-nums">
                    {a.score}/{a.max}
                  </span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#a7a9ff] transition-[width] duration-300"
                    style={{ width: `${(a.score / a.max) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {focus.length > 0 && focus[0].gaps.length > 0 && (
          <div className="rounded-[24px] ring-1 ring-border bg-white p-6">
            <p className="text-[13px] font-semibold text-primary">Start here</p>
            {focus.map((a) => {
              const area = CHECKLIST.find((c) => c.id === a.id)!;
              return (
                <div key={a.id} className="mt-4">
                  <p className="font-bold text-text text-[16px]">{a.title}</p>
                  <p className="mt-1 text-[13px] text-muted">How we fix it: {area.fix}</p>
                </div>
              );
            })}
          </div>
        )}

        <div className="rounded-[24px] bg-surface p-6 print:hidden">
          {status === "sent" ? (
            <div>
              <p className="font-bold text-text text-[18px]">Thanks, {form.fullName.split(" ")[0]}.</p>
              <p className="mt-2 text-[14px] text-text/75 leading-relaxed">
                {sentKind === "checklist"
                  ? `Your results are on their way to ${form.email}. We'll also look through your answers and reply within one business day with the first fixes we'd make.`
                  : `We've got your results. We'll look through your answers and email you within one business day with the first fixes we'd make.`}
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-secondary transition-colors"
              >
                Book a free pipeline review <MdArrowOutward aria-hidden="true" />
              </a>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <p className="font-bold text-text text-[18px] leading-snug">Want a second opinion on your answers?</p>
              <p className="mt-2 text-[14px] text-muted leading-relaxed">
                Get your results by email, plus a personal reply with the first three fixes we&apos;d make.
              </p>
              <div className="mt-5 space-y-3">
                <label className="block">
                  <span className="sr-only">Your name</span>
                  <input
                    className={inputClass}
                    placeholder="Your name"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                </label>
                <label className="block">
                  <span className="sr-only">Work email</span>
                  <input
                    className={inputClass}
                    type="email"
                    placeholder="Work email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <label className="block">
                  <span className="sr-only">Company</span>
                  <input
                    className={inputClass}
                    placeholder="Company"
                    autoComplete="organization"
                    value={form.business}
                    onChange={(e) => setForm({ ...form, business: e.target.value })}
                  />
                </label>
                <label className="block">
                  <span className="sr-only">Website (optional)</span>
                  <input
                    className={inputClass}
                    placeholder="Website (optional)"
                    autoComplete="url"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </label>
                {/* Honeypot: hidden from people, filled in by bots */}
                <input
                  ref={hpRef}
                  type="text"
                  name="company_url"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
              </div>
              {error && (
                <p className="mt-3 text-[13px] text-red-600" role="alert">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending" || result.answered === 0}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-semibold text-white hover:bg-secondary transition-colors disabled:opacity-50"
              >
                {status === "sending" ? "Sending…" : "Email me my results"}
              </button>
              <p className="mt-3 text-[12px] text-muted leading-relaxed">
                {result.answered === 0
                  ? "Answer at least one question first."
                  : "We only use your details to send your results and reply. No newsletter unless you ask."}
              </p>
            </form>
          )}
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full ring-1 ring-border bg-white px-5 py-3 text-sm font-semibold text-text hover:ring-primary/40 hover:text-primary transition-colors print:hidden"
        >
          <MdPrint aria-hidden="true" /> Print or save as PDF
        </button>
      </aside>
    </div>
  );
};

export default Checklist;

"use client";

import { useEffect } from "react";

// Scroll choreography for any page that renders <ScrollFX />. The markup opts
// in with data attributes, so sections stay plain server components:
//
//   data-reveal              fade and rise in when it enters the viewport
//   data-reveal="lines"      each [data-line] child slides up from its mask
//   data-stagger             its [data-stagger-item] children reveal in turn
//   data-draw                an SVG stroke (pathLength="1") draws with scroll
//   data-parallax="0.12"     drifts against the scroll by that fraction
//   data-count="24"          counts up to the number when it enters
//
// Two engines, chosen per device so the site never feels slow:
// - Capable devices (wider screens, 6+ cores, no Data Saver) get GSAP +
//   ScrollTrigger, loaded after the page is idle as its own chunk: eased
//   reveals plus scroll-scrubbed line drawing and parallax.
// - Phones and low-power devices get the same reveals from CSS transitions
//   and an IntersectionObserver, with no library to download or parse.
//   Measured on a 4x-throttled phone, GSAP's parse and setup alone cost
//   ~500ms of main-thread time, which is why it's kept off these devices.
//
// In both, reveals fire from one IntersectionObserver (no layout reads while
// scrolling), positions are read in one pass before anything is written,
// anything already on screen is left alone, and nothing runs for
// prefers-reduced-motion.

type Kind = "reveal" | "lines" | "stagger" | "count";
type Target = { el: HTMLElement; kind: Kind };

/** Read phase: every target below the fold, plus each group's items. */
const collect = () => {
  const pick = (selector: string, kind: Kind): Target[] =>
    Array.from(document.querySelectorAll<HTMLElement>(selector)).map((el) => ({ el, kind }));
  const candidates = [
    ...pick("[data-reveal]:not([data-reveal='lines'])", "reveal"),
    ...pick("[data-reveal='lines']", "lines"),
    ...pick("[data-stagger]", "stagger"),
    ...pick("[data-count]", "count"),
  ];
  const fold = window.innerHeight * 0.9;
  // Sections with content-visibility: auto skip layout while off screen.
  // Measuring an element inside one would force that layout, so measure the
  // section instead: if it starts below the fold, everything in it is pending.
  const sectionTop = new Map<Element, number>();
  const isPending = (el: HTMLElement) => {
    const section = el.closest(".cv-auto");
    if (section) {
      if (!sectionTop.has(section)) sectionTop.set(section, section.getBoundingClientRect().top);
      if (sectionTop.get(section)! > fold) return true;
    }
    return el.getBoundingClientRect().top > fold;
  };
  const pending = candidates.filter(({ el }) => isPending(el));
  const items = new Map<HTMLElement, HTMLElement[]>();
  for (const { el, kind } of pending) {
    if (kind === "stagger") items.set(el, Array.from(el.querySelectorAll<HTMLElement>("[data-stagger-item]")));
  }
  return { pending, items };
};

/** Plays each target once as it enters the viewport. Returns a stop function. */
const observeOnce = (targets: Target[], play: (t: Target) => void) => {
  const byEl = new Map(targets.map((t) => [t.el, t]));
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !byEl.has(entry.target as HTMLElement)) continue;
        io.unobserve(entry.target);
        play(byEl.get(entry.target as HTMLElement)!);
        byEl.delete(entry.target as HTMLElement);
      }
    },
    { rootMargin: "0px 0px -12% 0px" }
  );
  // Elements inside a content-visibility section that is skipped when they're
  // observed never get intersection updates in Chromium. So watch the section
  // itself (that always works), and only start watching its elements once it
  // reaches the viewport, by which point it's rendered.
  const bySection = new Map<Element, HTMLElement[]>();
  for (const { el } of targets) {
    const section = el.closest(".cv-auto");
    if (!section) io.observe(el);
    else bySection.set(section, [...(bySection.get(section) ?? []), el]);
  }
  const sectionIo = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      sectionIo.unobserve(entry.target);
      const els = bySection.get(entry.target) ?? [];
      requestAnimationFrame(() => els.forEach((el) => io.observe(el)));
    }
  });
  bySection.forEach((_, section) => sectionIo.observe(section));

  return () => {
    io.disconnect();
    sectionIo.disconnect();
  };
};

const countUp = (el: HTMLElement, duration = 1600) => {
  const target = parseFloat(el.dataset.count || "0");
  const t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / duration);
    el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

/** CSS engine: toggles data-fx between "pending" and "in" (see globals.css). */
const startLite = () => {
  const { pending, items } = collect();
  for (const { el, kind } of pending) {
    if (kind === "stagger")
      items.get(el)!.forEach((item, i) => {
        item.dataset.fx = "pending";
        item.style.transitionDelay = `${i * 90}ms`;
      });
    else if (kind === "count") el.textContent = "0";
    else el.dataset.fx = kind === "lines" ? "pending-lines" : "pending";
  }
  return observeOnce(pending, ({ el, kind }) => {
    if (kind === "stagger") items.get(el)!.forEach((item) => (item.dataset.fx = "in"));
    else if (kind === "count") countUp(el);
    else el.dataset.fx = "in";
  });
};

/** GSAP engine for capable devices. */
const startGsap = async (isCancelled: () => boolean) => {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  if (isCancelled()) return undefined;
  gsap.registerPlugin(ScrollTrigger);
  const ease = "power3.out";

  const { pending, items } = collect();
  // Write phase: hide what will reveal later.
  for (const { el, kind } of pending) {
    if (kind === "reveal") gsap.set(el, { autoAlpha: 0, y: 28 });
    else if (kind === "lines") gsap.set(el.querySelectorAll("[data-line]"), { yPercent: 105 });
    else if (kind === "stagger") gsap.set(items.get(el)!, { autoAlpha: 0, y: 36 });
    else if (kind === "count") el.textContent = "0";
  }

  const stopReveals = observeOnce(pending, ({ el, kind }) => {
    if (kind === "reveal") gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.9, ease });
    else if (kind === "lines")
      gsap.to(el.querySelectorAll("[data-line]"), { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.09 });
    else if (kind === "stagger") gsap.to(items.get(el)!, { autoAlpha: 1, y: 0, duration: 0.9, ease, stagger: 0.1 });
    else if (kind === "count") countUp(el);
  });

  // Scroll-linked effects: the only ScrollTriggers.
  const ctx = gsap.context(() => {
    gsap.utils.toArray<SVGGeometryElement>("[data-draw]").forEach((path) => {
      gsap.fromTo(
        path,
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: path.closest("section") ?? path, start: "top 75%", end: "center 45%", scrub: 0.6 },
        }
      );
    });
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const amount = parseFloat(el.dataset.parallax || "0.1");
      gsap.fromTo(
        el,
        { yPercent: -amount * 50 },
        {
          yPercent: amount * 50,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    });
  });

  // Fonts, images and sections rendering for the first time (content-visibility)
  // shift section heights, so re-measure, at most once per frame.
  let queued = 0;
  const refresh = () => {
    if (!queued) queued = requestAnimationFrame(() => ((queued = 0), ScrollTrigger.refresh()));
  };
  window.addEventListener("load", refresh);
  // Only a section's first render changes the page; later toggles don't.
  // The event doesn't bubble, so listen in the capture phase.
  const rendered = new WeakSet<EventTarget>();
  const onVisibility = (e: Event) => {
    if ((e as Event & { skipped?: boolean }).skipped || !e.target || rendered.has(e.target)) return;
    rendered.add(e.target);
    refresh();
  };
  document.addEventListener("contentvisibilityautostatechange", onVisibility, true);
  return () => {
    cancelAnimationFrame(queued);
    window.removeEventListener("load", refresh);
    document.removeEventListener("contentvisibilityautostatechange", onVisibility, true);
    stopReveals();
    ctx.revert();
  };
};

const prefersFull = () => {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if ((nav.hardwareConcurrency ?? 4) < 6) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  return window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
};

const ScrollFX = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const start = async () => {
      if (cancelled) return;
      cleanup = prefersFull() ? await startGsap(() => cancelled) : startLite();
    };

    // Safari has no requestIdleCallback; a short timeout does the same job.
    const hasIdle = "requestIdleCallback" in window;
    const handle = hasIdle
      ? window.requestIdleCallback(() => void start(), { timeout: 1500 })
      : window.setTimeout(() => void start(), 300);

    return () => {
      cancelled = true;
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      cleanup?.();
    };
  }, []);

  return null;
};

export default ScrollFX;

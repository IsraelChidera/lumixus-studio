"use client";

import { useEffect, useRef } from "react";

// Plays a Lottie animation from /public (any LottieFiles .json export works).
// Nothing is downloaded until the element is about to scroll into view: then
// the SVG-only "light" build of lottie-web and the JSON load together. With
// reduced motion it shows the final frame instead of animating.
const Lottie = ({
  src,
  loop = false,
  className = "",
  label,
}: {
  src: string;
  loop?: boolean;
  className?: string;
  /** Accessible description; omit for purely decorative animations */
  label?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let anim: { destroy: () => void } | undefined;
    let cancelled = false;

    const load = async () => {
      const [{ default: lottie }, data] = await Promise.all([
        import("lottie-web/build/player/lottie_light"),
        fetch(src).then((r) => r.json()),
      ]);
      if (cancelled) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const a = lottie.loadAnimation({
        container: el,
        renderer: "svg",
        loop: still ? false : loop,
        autoplay: !still,
        animationData: data,
        rendererSettings: { preserveAspectRatio: "xMidYMid meet", progressiveLoad: true },
      });
      if (still) a.addEventListener("DOMLoaded", () => a.goToAndStop(a.totalFrames - 1, true));
      anim = a;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          void load();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      anim?.destroy();
    };
  }, [src, loop]);

  return (
    <div
      ref={ref}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
};

export default Lottie;

"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import { BOOKING_URL } from "@/app/lib/site";

// The Cal.com embed is heavy and sits at the very bottom of every page, so it
// only loads when the visitor scrolls near it. Until then (or if it never
// loads) a plain link to the booking page does the same job.
const Cal = dynamic(() => import("@calcom/embed-react").then((m) => m.default), { ssr: false });

const CalEmbed = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          setShow(true);
        }
      },
      { rootMargin: "600px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!show) return;
    (async () => {
      const { getCalApi } = await import("@calcom/embed-react");
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", {
        theme: "dark",
        cssVarsPerTheme: {
          light: { "cal-brand": "#3600ff" },
          dark: { "cal-brand": "#5b5fff" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, [show]);

  return (
    <div ref={ref} className="relative rounded-[24px] bg-ink-2 ring-1 ring-white/10 overflow-hidden min-h-[420px]">
      {show ? (
        <Cal
          namespace="30min"
          calLink="lumixus-studio/30min"
          style={{ width: "100%", height: "100%", overflow: "scroll" }}
          config={{ layout: "month_view", theme: "dark" }}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <a
            href={BOOKING_URL}
            className="inline-flex items-center gap-2 rounded-full bg-fog px-6 py-3.5 text-sm font-semibold text-ink hover:bg-white transition-colors"
          >
            Open the booking calendar <MdArrowOutward aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
};

export default CalEmbed;

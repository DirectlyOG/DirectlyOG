import { useEffect, useState } from "react";

/** Little spider icon (body + 8 legs) */
export function SpiderIcon({ className = "" }: { className?: string }) {
  const legs = [
    "M44 44 Q26 22 8 28",
    "M43 49 Q20 42 3 54",
    "M43 55 Q22 66 6 84",
    "M46 60 Q32 82 24 98",
  ];
  return (
    <svg viewBox="0 0 100 110" className={className} fill="none" aria-hidden>
      <g stroke="#c4b5fd" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {legs.map((d) => (
          <path key={d} d={d} />
        ))}
        <g transform="translate(100 0) scale(-1 1)">
          {legs.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
      <ellipse cx="50" cy="68" rx="15" ry="19" fill="#0a0a18" stroke="#a78bfa" strokeWidth="2.5" />
      <path d="M50 58 L55 68 L50 78 L45 68 Z" fill="#8b5cf6" />
      <circle cx="50" cy="42" r="11" fill="#0a0a18" stroke="#a78bfa" strokeWidth="2.5" />
      <rect x="43" y="38" width="5" height="5" fill="#f0abfc" />
      <rect x="52" y="38" width="5" height="5" fill="#f0abfc" />
    </svg>
  );
}

/** Spider hanging on a thread, swinging */
export function HangingSpider({ className = "", length = 150 }: { className?: string; length?: number }) {
  return (
    <div className={`pointer-events-none origin-top animate-[swing_4.5s_ease-in-out_infinite] ${className}`}>
      <div className="mx-auto w-px bg-gradient-to-b from-white/10 to-white/70" style={{ height: length }} />
      <SpiderIcon className="mx-auto -mt-1 h-14 w-14 drop-shadow-[0_0_10px_rgba(167,139,250,0.8)]" />
    </div>
  );
}

/** Spider that slides down a thread as you scroll the page */
export function ScrollSpider() {
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const len = 70 + p * (typeof window !== "undefined" ? window.innerHeight - 260 : 400);

  return (
    <div className="pointer-events-none fixed right-3 top-0 z-40 hidden w-10 lg:block">
      <div className="mx-auto w-px bg-gradient-to-b from-white/5 to-white/60" style={{ height: len, transition: "height .15s linear" }} />
      <SpiderIcon className="mx-auto -mt-1 h-10 w-10 drop-shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
    </div>
  );
}

/** Spider crawling left → right on a line */
export function CrawlingSpider({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute left-0 ${className}`} style={{ animation: "crawl 18s linear infinite" }}>
      <SpiderIcon className="h-7 w-7 rotate-90 drop-shadow-[0_0_6px_rgba(167,139,250,0.9)]" />
    </div>
  );
}

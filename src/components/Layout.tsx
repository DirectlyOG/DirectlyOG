import { useState, type ReactNode } from "react";
import { CHANNEL_URL, images } from "../data";
import { WebCorner } from "./Web";
import { ScrollSpider } from "./Spider";

export type Page = "home" | "work" | "socials";

const links: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "socials", label: "Socials" },
];

export function Logo() {
  return (
    <span className="flex items-center gap-2 font-pixel text-lg tracking-tight">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-gradient-to-br from-royal via-night-2 to-flower ring-2 ring-flower shadow-[0_0_18px_rgba(139,92,246,0.55)]">
        <img src={images.logo} alt="DirectlyOG logo" className="h-full w-full object-cover" style={{ imageRendering: "pixelated" }} />
      </span>
      <span>
        Directly<span className="text-violet">OG</span>
      </span>
    </span>
  );
}

export default function Layout({
  page,
  go,
  children,
}: {
  page: Page;
  go: (p: Page) => void;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-sky relative min-h-screen">
      <div className="stars pointer-events-none fixed inset-0" />
      {/* cobwebs in every corner */}
      <WebCorner className="pointer-events-none fixed left-0 top-0 z-0 h-56 w-56 text-white/25 md:h-80 md:w-80" />
      <WebCorner className="pointer-events-none fixed right-0 top-0 z-0 h-56 w-56 -scale-x-100 text-white/25 md:h-80 md:w-80" />
      <WebCorner className="pointer-events-none fixed bottom-0 left-0 z-0 h-40 w-40 -scale-y-100 text-white/20 md:h-64 md:w-64" />
      <WebCorner className="pointer-events-none fixed bottom-0 right-0 z-0 h-40 w-40 scale-[-1] text-white/20 md:h-64 md:w-64" />
      <ScrollSpider />

      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 bg-night/70 px-4 py-3 backdrop-blur-xl md:px-6">
          <button onClick={() => go("home")} aria-label="Home">
            <Logo />
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  page === l.id ? "bg-flower text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-gradient-to-r from-flower to-royal px-5 py-2 text-sm font-semibold text-white transition hover:scale-105 sm:block"
            >
              Subscribe
            </a>
            <button
              className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 md:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              <span className="text-xl leading-none">{open ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {open && (
          <div className="mx-4 mt-2 rounded-2xl border border-white/10 bg-night/95 p-3 backdrop-blur-xl md:hidden">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => {
                  go(l.id);
                  setOpen(false);
                }}
                className={`block w-full rounded-xl px-4 py-3 text-left font-medium ${
                  page === l.id ? "bg-flower text-white" : "text-white/80"
                }`}
              >
                {l.label}
              </button>
            ))}
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 block rounded-xl bg-gradient-to-r from-flower to-royal px-4 py-3 text-center font-semibold"
            >
              Subscribe on YouTube
            </a>
          </div>
        )}
      </header>

      <main className="relative z-10">{children}</main>

      <footer className="relative z-10 border-t border-white/10 bg-night/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
          <Logo />
          <p className="text-sm text-white/50">© {new Date().getFullYear()} DirectlyOG. Sit back, watch, enjoy.</p>
          <a href={CHANNEL_URL} target="_blank" rel="noreferrer" className="text-sm text-violet hover:underline">
            youtube.com/@DirectlyOG ↗
          </a>
        </div>
      </footer>
    </div>
  );
}

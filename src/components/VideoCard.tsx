import { CHANNEL_URL } from "../data";
import { WebCorner } from "./Web";

export default function VideoCard({ index, label = "Video Pending" }: { index: number; label?: string }) {
  return (
    <a
      href={CHANNEL_URL}
      target="_blank"
      rel="noreferrer"
      className="group glass block overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-violet/60"
    >
      <div className="shimmer relative aspect-video overflow-hidden">
        <WebCorner className="absolute left-0 top-0 h-24 w-24 text-white/0 transition duration-500 group-hover:text-white/60" />
        <WebCorner className="absolute bottom-0 right-0 h-24 w-24 scale-[-1] text-white/0 transition duration-500 group-hover:text-white/60" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="animate-pulse-glow grid h-14 w-14 place-items-center rounded-full bg-black/60 ring-2 ring-violet transition group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        <span className="absolute left-3 top-3 rounded-sm bg-black/80 px-2 py-1 font-pixel text-[10px] uppercase tracking-wider text-pixel">
          Pending
        </span>
        <span className="absolute bottom-3 right-3 font-pixel text-xs text-white/30">
          #{String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="space-y-2 p-4">
        <p className="font-semibold text-white/90">{label}</p>
        <div className="h-2 w-3/4 rounded bg-white/10" />
        <p className="text-xs text-white/50">DirectlyOG · Coming soon</p>
      </div>
    </a>
  );
}

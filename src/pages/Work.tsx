import Reveal from "../components/Reveal";
import VideoCard from "../components/VideoCard";
import { CHANNEL_URL, images } from "../data";
import { HangingSpider } from "../components/Spider";

export default function Work() {
  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-28 pt-36">
      <HangingSpider className="absolute right-[12%] top-0 hidden md:block" length={140} />
      <Reveal>
        <p className="font-pixel text-xs uppercase tracking-widest text-violet">Work</p>
        <h1 className="mt-3 text-5xl font-bold md:text-6xl">The work.</h1>
        <p className="mt-4 max-w-xl text-lg text-white/70">
          Paid collaborations and brand partnerships by DirectlyOG. The channel is just getting started, so everything
          below is marked pending until it goes live.
        </p>
      </Reveal>

      <div className="mt-14 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Videos</h2>
        <a href={CHANNEL_URL} target="_blank" rel="noreferrer" className="text-sm text-violet hover:underline">
          Open channel ↗
        </a>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Reveal key={i} delay={(i % 3) * 80}>
            <VideoCard index={i} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-24">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-violet/30 bg-white/5 p-6 md:grid-cols-[1fr_1.2fr] md:p-10">
          <img src={images.point} alt="DirectlyOG" className="pixel-border aspect-square w-full rounded-lg object-cover" />
          <div>
            <p className="font-pixel text-xs uppercase tracking-widest text-pixel">Collaborations</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Brand partnerships</h2>
            <p className="mt-4 text-white/70">
              Paid collaborations and brand deals will be listed here. Want to be the first? Reach out on the Socials
              page.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="shimmer grid h-20 place-items-center rounded-xl border border-dashed border-white/20 font-pixel text-[10px] uppercase tracking-wider text-white/40"
                >
                  Pending
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

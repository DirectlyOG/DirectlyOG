import Reveal from "../components/Reveal";
import { CHANNEL_HANDLE, CHANNEL_URL, images, socials } from "../data";
import { HangingSpider } from "../components/Spider";

export default function Socials() {
  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-28 pt-36">
      <HangingSpider className="absolute left-[55%] top-0 hidden md:block" length={130} />
      <div className="grid items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <p className="font-pixel text-xs uppercase tracking-widest text-violet">Socials</p>
          <h1 className="mt-3 text-5xl font-bold md:text-6xl">Find me everywhere.</h1>
          <p className="mt-4 max-w-xl text-lg text-white/70">
            Connect with DirectlyOG across YouTube, Instagram, Discord, Twitch, and Twitter.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <img src={images.wave} alt="DirectlyOG" className="pixel-border aspect-square w-full max-w-sm rounded-lg object-cover md:ml-auto" />
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <div className="glass rounded-3xl p-8 md:p-10">
          <p className="font-pixel text-xs uppercase tracking-widest text-pixel">Business enquiry</p>
          <p className="mt-3 text-2xl font-semibold md:text-3xl">Email — pending</p>
          <p className="mt-2 text-white/60">Business contact will be added here soon. For now, reach out via YouTube.</p>
        </div>
      </Reveal>

      <div className="mt-14">
        <h2 className="mb-4 font-pixel text-xs uppercase tracking-widest text-violet">Platforms</h2>
        <div className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10">
          {socials.map((s, i) => {
            const inner = (
              <>
                <span className="font-pixel text-sm text-white/40">{s.n}</span>
                <span className="flex-1 text-xl font-semibold md:text-3xl">{s.name}</span>
                <span className={`hidden text-sm sm:block ${s.live ? "text-violet" : "text-white/40"}`}>{s.handle}</span>
                <span className={`text-xl ${s.live ? "text-white" : "text-white/20"}`}>{s.live ? "↗" : "⏳"}</span>
              </>
            );
            const cls = "flex items-center gap-5 px-6 py-6 md:px-8 md:py-7 transition";
            return (
              <Reveal key={s.name} delay={i * 60}>
                {s.live ? (
                  <a href={s.href} target="_blank" rel="noreferrer" className={`${cls} bg-white/[0.03] hover:bg-flower/30`}>
                    {inner}
                  </a>
                ) : (
                  <div className={`${cls} cursor-not-allowed`}>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>

      <Reveal className="mt-14">
        <h2 className="mb-4 font-pixel text-xs uppercase tracking-widest text-violet">Channels</h2>
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noreferrer"
          className="glass flex items-center justify-between rounded-2xl p-6 transition hover:border-violet"
        >
          <div>
            <p className="text-xl font-semibold">DirectlyOG</p>
            <p className="text-sm text-white/60">Main channel · {CHANNEL_HANDLE}</p>
          </div>
          <span className="text-2xl">↗</span>
        </a>
      </Reveal>
    </div>
  );
}

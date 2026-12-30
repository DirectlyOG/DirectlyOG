import Reveal from "../components/Reveal";
import VideoCard from "../components/VideoCard";
import type { Page } from "../components/Layout";
import { CHANNEL_URL, images, socials } from "../data";
import { CrawlingSpider, HangingSpider } from "../components/Spider";

const particles = [
  { l: "8%", t: "20%", d: "0s" },
  { l: "88%", t: "14%", d: "1.2s" },
  { l: "75%", t: "70%", d: "2.1s" },
  { l: "4%", t: "62%", d: "0.6s" },
  { l: "50%", t: "6%", d: "1.8s" },
  { l: "92%", t: "44%", d: "2.7s" },
];

function Stat({ label }: { label: string }) {
  return (
    <div className="flex shrink-0 items-center gap-6 px-8">
      <span className="font-pixel text-4xl text-white md:text-6xl">
        <span className="text-violet">?</span>
        <span className="text-white/30">?</span>
        <span className="text-pixel">?</span>
      </span>
      <span className="text-sm uppercase tracking-[0.25em] text-white/60">
        {label}
        <br />
        <span className="text-xs text-violet">Coming soon</span>
      </span>
      <span className="ml-6 text-2xl text-flower">◆</span>
    </div>
  );
}

export default function Home({ go }: { go: (p: Page) => void }) {
  return (
    <>
      {/* HERO */}
      <section className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 pb-16 pt-32 md:grid-cols-2">
        <HangingSpider className="absolute left-[46%] top-0 z-20 hidden md:block" length={170} />
        <HangingSpider className="absolute right-6 top-0 z-20 scale-75 md:hidden" length={120} />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet/40 bg-white/5 px-4 py-1.5 font-pixel text-[11px] uppercase tracking-widest text-violet">
            <span className="h-2 w-2 animate-pulse rounded-full bg-pixel" /> Official Channel
          </span>
          <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            Welcome to
            <br />
            my{" "}
            <span className="bg-gradient-to-r from-violet via-pixel to-wood bg-clip-text text-transparent">world.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/70">
            Content creator, entertainer, and storyteller. Sit back, watch, enjoy — I'm <b className="text-white">DirectlyOG</b>.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => go("work")}
              className="rounded-full bg-gradient-to-r from-flower to-royal px-7 py-3.5 font-semibold text-white shadow-lg shadow-flower/30 transition hover:scale-105"
            >
              See the work
            </button>
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              Watch on YouTube ↗
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div className="absolute -inset-6 rounded-[2rem] bg-flower/30 blur-3xl" />
          {particles.map((p, i) => (
            <span
              key={i}
              className="absolute z-20 h-2.5 w-2.5 bg-pixel"
              style={{ left: p.l, top: p.t, animation: `drift 4s ${p.d} infinite ease-out` }}
            />
          ))}
          <div className="animate-float relative">
            <img
              src={images.hero}
              alt="DirectlyOG Minecraft character in a black suit and sunglasses"
              className="pixel-border relative aspect-square w-full rounded-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="font-pixel text-xs uppercase tracking-widest text-violet">Work</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-bold md:text-5xl">Collaborations that already shipped.</h2>
            <p className="max-w-sm text-white/60">
              Full catalog lives on Work. Videos are pending — hit subscribe so you don't miss the first upload.
            </p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Reveal key={i} delay={i * 80}>
              <VideoCard index={i} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <button onClick={() => go("work")} className="rounded-full border border-violet/50 px-6 py-3 text-violet transition hover:bg-violet hover:text-night">
            View all work →
          </button>
        </Reveal>
      </section>

      {/* STATS BAND */}
      <section className="relative overflow-hidden border-y border-white/10 bg-black/40 py-10">
        <CrawlingSpider className="top-[-14px]" />
        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max">
            {[0, 1].map((k) => (
              <div key={k} className="flex">
                <Stat label="Subscribers" />
                <Stat label="Total views" />
                <Stat label="Videos" />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-white/50">
          Counted here, then you keep scrolling. Numbers land once the first videos go live.
        </p>
      </section>

      {/* STORYTELLING */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-28 md:grid-cols-2">
        <Reveal>
          <img
            src={images.wave}
            alt="DirectlyOG waving hello"
            className="pixel-border aspect-square w-full rounded-lg object-cover"
          />
        </Reveal>
        <Reveal delay={120}>
          <p className="font-pixel text-xs uppercase tracking-widest text-violet">Storytelling</p>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">Hey, I'm DirectlyOG.</h2>
          <p className="mt-5 text-lg text-white/70">
            I tell stories for a living, and this is the place that holds them together: who I am, what already shipped,
            and how to reach me.
          </p>
          <p className="mt-4 text-white/70">
            This is the official home. The work, the numbers, and the places to find me all live here, under the same
            name you already know from the channel.
          </p>
          <p className="mt-4 text-white/70">
            If you came to meet the person behind DirectlyOG, you are in the right room. Stay as long as you want. The rest of the house is one scroll away.
          </p>
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="glass mt-6 inline-flex items-center gap-3 rounded-xl px-5 py-3 font-semibold transition hover:border-violet"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> @DirectlyOG
          </a>
        </Reveal>
      </section>

      {/* COMMUNITY */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <Reveal className="md:order-2">
          <img
            src={images.thumbs}
            alt="DirectlyOG thumbs up"
            className="pixel-border aspect-square w-full rounded-lg object-cover"
          />
        </Reveal>
        <Reveal delay={120} className="md:order-1">
          <p className="font-pixel text-xs uppercase tracking-widest text-violet">Community</p>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">Built with you.</h2>
          <p className="mt-5 text-lg text-white/70">
            What started as a passion project turned into a community I never expected. I did not sit down one day and
            decide to build a room this size. People showed up, kept showing up, and the comments turned into a place I
            still read.
          </p>
          <p className="mt-4 text-white/70">
            Every subscriber, every view, every comment, it all means the world to me. They are not the reason I keep
            going. You are. I still make the work like it is for one person in the chat, because that is how this
            started, and that is how it stays honest.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {["Every subscriber", "Every view", "Every comment"].map((t) => (
              <li key={t} className="glass rounded-xl px-4 py-4 text-center font-medium">
                <span className="mb-1 block text-pixel">◆</span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* TOGETHER */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-28 md:grid-cols-2">
        <Reveal>
          <img
            src={images.mic}
            alt="DirectlyOG with a microphone"
            className="pixel-border aspect-square w-full rounded-lg object-cover"
          />
        </Reveal>
        <Reveal delay={120}>
          <p className="font-pixel text-xs uppercase tracking-widest text-violet">Together</p>
          <h2 className="mt-3 text-4xl font-bold md:text-5xl">Let's go on this journey.</h2>
          <p className="mt-5 text-lg text-white/70">
            I create because I love it. Simple as that. Some days that looks like a long video. Some days it is a short
            that has to land in seconds. Either way, I am here because I want to be.
          </p>
          <p className="mt-4 text-white/70">
            Pull up a chair, hit subscribe, and let's go on this journey together. If you want the live rooms and the
            everyday posts, find me on socials.
          </p>
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-block rounded-full bg-gradient-to-r from-flower to-royal px-7 py-3.5 font-semibold transition hover:scale-105"
          >
            Subscribe ↗
          </a>
        </Reveal>
      </section>

      {/* FIND ME */}
      <section className="mx-auto max-w-6xl px-6 pb-28 pt-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-violet/30 bg-gradient-to-br from-royal/40 via-night-2 to-flower/30 p-8 md:p-14">
            <img
              src={images.point}
              alt="DirectlyOG pointing at you"
              className="absolute -right-10 -top-6 hidden h-[130%] w-auto rotate-3 rounded-lg object-cover opacity-90 [mask-image:linear-gradient(to_left,black_45%,transparent)] md:block"
            />
            <div className="relative max-w-xl">
              <p className="font-pixel text-xs uppercase tracking-widest text-pixel">Find me here</p>
              <h2 className="mt-3 text-4xl font-bold md:text-5xl">Say hi, anywhere.</h2>
              <p className="mt-4 text-white/70">
                Work and open roles stay on their own pages. This one is just me, talking to you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {socials.map((s) =>
                  s.live ? (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-night transition hover:scale-105"
                    >
                      {s.name} ↗
                    </a>
                  ) : (
                    <span
                      key={s.name}
                      className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/50"
                    >
                      {s.name} · soon
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

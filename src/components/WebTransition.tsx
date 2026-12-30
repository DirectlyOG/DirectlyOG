import { FullWeb } from "./Web";
import { SpiderIcon } from "./Spider";

/** Full-screen web-slinging transition: spider drops, web spins out, page swaps under the cover. */
export default function WebTransition({ label }: { label: string }) {
  return (
    <div className="fixed inset-0 z-[100] cursor-wait">
      <div className="wt-wipe absolute inset-0 bg-[radial-gradient(circle_at_center,#2a1a7a_0%,#0b1050_45%,#050725_100%)]" />
      <div className="wt-webwrap absolute inset-0">
        <FullWeb className="h-full w-full" />
      </div>
      <div className="wt-spider absolute left-1/2 top-1/2 -translate-x-1/2">
        <div
          className="absolute bottom-[90%] left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent to-white"
          style={{ height: "100vh" }}
        />
        <SpiderIcon className="h-28 w-28 drop-shadow-[0_0_18px_rgba(167,139,250,1)]" />
      </div>
      <div className="wt-label absolute inset-x-0 top-[calc(50%+90px)] text-center font-pixel text-2xl uppercase tracking-[0.4em] text-white md:text-4xl">
        {label}
      </div>
    </div>
  );
}

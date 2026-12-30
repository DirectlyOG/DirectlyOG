import { useCallback, useEffect, useRef, useState } from "react";
import Layout, { type Page } from "./components/Layout";
import WebTransition from "./components/WebTransition";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Socials from "./pages/Socials";

const valid: Page[] = ["home", "work", "socials"];
const labels: Record<Page, string> = { home: "Home", work: "Work", socials: "Socials" };

function fromHash(): Page {
  const h = window.location.hash.replace("#/", "").replace("#", "") as Page;
  return valid.includes(h) ? h : "home";
}

export default function App() {
  const [page, setPage] = useState<Page>(fromHash);
  const [fx, setFx] = useState<{ label: string; key: number } | null>(null);
  const busy = useRef(false);
  const current = useRef(page);
  current.current = page;

  useEffect(() => {
    const onHash = () => {
      setPage(fromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback((p: Page) => {
    if (busy.current) return;
    if (p === current.current) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    busy.current = true;
    setFx({ label: labels[p], key: Date.now() });
    // swap the page while the web fully covers the screen
    window.setTimeout(() => {
      window.location.hash = p === "home" ? "#/" : `#/${p}`;
    }, 650);
    window.setTimeout(() => {
      setFx(null);
      busy.current = false;
    }, 1550);
  }, []);

  return (
    <>
      <Layout page={page} go={go}>
        {page === "home" && <Home go={go} />}
        {page === "work" && <Work />}
        {page === "socials" && <Socials />}
      </Layout>
      {fx && <WebTransition key={fx.key} label={fx.label} />}
    </>
  );
}

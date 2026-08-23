"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { site } from "@/content/site";

const MIN_VISIBLE_MS = 1400;
const EXIT_MS = 320;

type Phase = "cover" | "exit" | "done";

const emptySubscribe = () => () => undefined;

function readBootDone() {
  return window.__hudBootDone === true;
}

/**
 * Stesso velo di prima della rimozione (onde, scansione, «Avvio sistema»).
 * Il markup è di React: niente remove() sul DOM, e un flag su `window`
 * impedisce di rianimarlo se Strict Mode o un remount riattaccano il componente.
 */
export function HudBootOverlay() {
  const alreadyDone = useSyncExternalStore(emptySubscribe, readBootDone, () => false);
  const [phase, setPhase] = useState<Phase>("cover");
  const current = alreadyDone ? "done" : phase;

  useEffect(() => {
    const root = document.documentElement;

    if (alreadyDone) {
      root.classList.remove("is-booting", "is-boot-ready", "hud-boot--exit");
      return;
    }

    root.classList.add("is-booting");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started =
      typeof window.__hudBootStarted === "number" ? window.__hudBootStarted : performance.now();

    let cancelled = false;
    let exitTimer = 0;
    let revealTimer = 0;

    const revealBehind = () => {
      if (cancelled) return;
      root.classList.add("is-boot-ready");
    };

    const dismiss = () => {
      if (cancelled) return;
      window.__hudBootDone = true;
      root.classList.remove("is-booting", "is-boot-ready", "hud-boot--exit");
      setPhase("done");
    };

    const exit = () => {
      if (cancelled) return;
      if (reduced) {
        dismiss();
        return;
      }
      root.classList.add("hud-boot--exit");
      setPhase("exit");
      exitTimer = window.setTimeout(dismiss, EXIT_MS);
    };

    const finish = async () => {
      const elapsed = performance.now() - started;
      const wait = reduced ? 0 : MIN_VISIBLE_MS - elapsed;
      if (wait > 0) await new Promise((resolve) => window.setTimeout(resolve, wait));
      if (cancelled) return;
      exit();
    };

    if (reduced) {
      revealBehind();
    } else if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", revealBehind, { once: true });
    } else {
      revealTimer = window.setTimeout(revealBehind, 120);
    }

    if (document.readyState === "complete") {
      exitTimer = window.setTimeout(() => void finish(), 0);
    } else {
      window.addEventListener("load", () => void finish(), { once: true });
    }

    return () => {
      cancelled = true;
      window.clearTimeout(exitTimer);
      window.clearTimeout(revealTimer);
    };
  }, [alreadyDone]);

  if (current === "done") return null;

  return (
    <div
      id="hud-boot"
      className={current === "exit" ? "hud-boot hud-boot--exit" : "hud-boot"}
      role="status"
      aria-live="polite"
      aria-busy={current === "cover"}
      aria-label="Caricamento interfaccia di sistema"
    >
      <div className="hud-boot__field" aria-hidden="true">
        <span className="hud-boot__ring" />
        <span className="hud-boot__ring hud-boot__ring--delayed" />
        <span className="hud-boot__scan" />
      </div>
      <div className="hud-boot__caption">
        <p className="hud-boot__kicker">Avvio sistema</p>
        <p className="hud-boot__title">{site.name}</p>
      </div>
    </div>
  );
}

declare global {
  interface Window {
    __hudBootStarted?: number;
    __hudBootDone?: boolean;
  }
}

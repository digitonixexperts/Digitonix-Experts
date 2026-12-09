"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function SitePreloader() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [fastTransition, setFastTransition] = useState(false);

  useEffect(() => {
    let revealTimer: ReturnType<typeof setTimeout> | undefined;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;

    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      setVisible(true);
      setFastTransition(true);
      setLeaving(false);
      revealTimer = setTimeout(() => setLeaving(true), 110);
      removeTimer = setTimeout(() => {
        setVisible(false);
        window.dispatchEvent(new Event("dx:preloader-exit"));
      }, 410);
    } else {
      let finished = false;
      const finishInitialLoad = () => {
        if (finished) return;
        finished = true;
        revealTimer = setTimeout(() => setLeaving(true), 850);
        removeTimer = setTimeout(() => {
          setVisible(false);
          window.dispatchEvent(new Event("dx:preloader-exit"));
        }, 1530);
      };

      if (document.readyState === "complete") {
        revealTimer = setTimeout(finishInitialLoad, 180);
      } else {
        window.addEventListener("load", finishInitialLoad, { once: true });
      }
      const safetyTimer = setTimeout(finishInitialLoad, 6500);

      return () => {
        window.removeEventListener("load", finishInitialLoad);
        clearTimeout(safetyTimer);
        if (revealTimer) clearTimeout(revealTimer);
        if (removeTimer) clearTimeout(removeTimer);
      };
    }

    return () => {
      if (revealTimer) clearTimeout(revealTimer);
      if (removeTimer) clearTimeout(removeTimer);
    };
  }, [pathname]);

  useEffect(() => {
    const handleInternalNavigation = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

      const destination = new URL(link.href, window.location.href);
      if (
        destination.origin !== window.location.origin ||
        destination.pathname === window.location.pathname
      ) return;

      setVisible(true);
      setFastTransition(true);
      setLeaving(false);
    };

    document.addEventListener("click", handleInternalNavigation, true);
    return () => document.removeEventListener("click", handleInternalNavigation, true);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`dx-preloader${fastTransition ? " dx-preloader-fast" : ""}${leaving ? " dx-preloader-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Digitonix Experts"
    >
      <div className="dx-preloader-orbit" aria-hidden="true">
        <span className="dx-preloader-orbit-glow" />
        <img
          className="dx-preloader-logo"
          src="/dx-mark.svg"
          alt=""
          width="192"
          height="130"
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </div>
  );
}

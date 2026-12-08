"use client";

import { useEffect, useState } from "react";

export default function SitePreloader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      setLeaving(true);
      fadeTimer = setTimeout(() => setVisible(false), 720);
    };

    if (document.readyState === "complete") {
      fadeTimer = setTimeout(finish, 180);
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    // Safety net: never keep the overlay on screen if a resource stalls.
    removeTimer = setTimeout(finish, 6500);

    return () => {
      window.removeEventListener("load", finish);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (removeTimer) clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={leaving ? "dx-preloader dx-preloader-leaving" : "dx-preloader"}
      role="status"
      aria-live="polite"
      aria-label="Loading Digitonix Experts"
    >
      <div className="dx-preloader-glow" aria-hidden="true" />
      <div className="dx-preloader-content">
        <img
          className="dx-preloader-logo"
          src="/digitonix-logo.svg"
          alt="Digitonix Experts"
          width="285"
          height="72"
          fetchPriority="high"
          decoding="async"
        />
        <span className="dx-preloader-track" aria-hidden="true">
          <span />
        </span>
      </div>
    </div>
  );
}

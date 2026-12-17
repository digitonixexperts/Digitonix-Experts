"use client";

import { useEffect } from "react";

export default function MagneticGlowCursor() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const root = document.documentElement;
    const dot = document.querySelector<HTMLElement>(".dx-cursor-dot");
    const ring = document.querySelector<HTMLElement>(".dx-cursor-ring");
    if (!dot || !ring) return;

    let x = window.innerWidth / 2, y = window.innerHeight / 2;
    let ringX = x, ringY = y, targetX = x, targetY = y;
    let frame = 0, activeMagnet: HTMLElement | null = null, hovered = "", visible = false;

    const setHover = (next: string) => {
      if (hovered === next) return;
      hovered = next;
      ring.dataset.mode = next;
    };
    const onMove = (event: PointerEvent) => {
      targetX = event.clientX; targetY = event.clientY;
      if (!visible) { visible = true; root.classList.add("dx-cursor-active"); }
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        "a, button, [role='button'], .service-card, .portfolio-card, .portfolio-item, .portfolio-image, .project-card, .pf-work-card, .pf-art, .pf-marketing-preview, [data-cursor='view']"
      ) ?? null;
      const isView = !!target?.matches(".portfolio-card, .portfolio-item, .portfolio-image, .project-card, .pf-work-card, .pf-art, .pf-marketing-preview, [data-cursor='view']");
      const isMagnetic = !!target?.matches("a, button, [role='button'], .service-card, .portfolio-card, .portfolio-item, .project-card, .pf-work-card");
      setHover(isView ? "view" : target ? (target.matches("a, nav a") ? "link" : "interactive") : "");
      if (activeMagnet !== target) {
        if (activeMagnet) {
          activeMagnet.style.removeProperty("--dx-magnet-x");
          activeMagnet.style.removeProperty("--dx-magnet-y");
          activeMagnet.classList.remove("dx-magnetic-active");
        }
        activeMagnet = isMagnetic ? target : null;
      }
      if (activeMagnet) {
        const rect = activeMagnet.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const strength = activeMagnet.matches(".service-card, .portfolio-card, .portfolio-item, .project-card, .pf-work-card") ? 0.045 : 0.075;
        activeMagnet.style.setProperty("--dx-magnet-x", `${Math.max(-5, Math.min(5, dx * strength))}px`);
        activeMagnet.style.setProperty("--dx-magnet-y", `${Math.max(-5, Math.min(5, dy * strength))}px`);
        activeMagnet.classList.add("dx-magnetic-active");
      }
    };
    const onLeave = () => {
      visible = false; root.classList.remove("dx-cursor-active"); setHover("");
      if (activeMagnet) {
        activeMagnet.style.removeProperty("--dx-magnet-x");
        activeMagnet.style.removeProperty("--dx-magnet-y");
        activeMagnet.classList.remove("dx-magnetic-active"); activeMagnet = null;
      }
    };
    const onDown = () => ring.classList.add("dx-cursor-press");
    const onUp = () => ring.classList.remove("dx-cursor-press");
    const animate = () => {
      x += (targetX - x) * 0.42; y += (targetY - y) * 0.42;
      ringX += (targetX - ringX) * 0.17; ringY += (targetY - ringY) * 0.17;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(animate);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      root.classList.remove("dx-cursor-active");
      if (activeMagnet) {
        activeMagnet.style.removeProperty("--dx-magnet-x");
        activeMagnet.style.removeProperty("--dx-magnet-y");
        activeMagnet.classList.remove("dx-magnetic-active");
      }
    };
  }, []);
  return <div className="dx-custom-cursor" aria-hidden="true"><span className="dx-cursor-ring"><span className="dx-cursor-view">VIEW</span></span><span className="dx-cursor-dot" /></div>;
}

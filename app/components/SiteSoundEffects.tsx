"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type AudioContextWindow = Window & { webkitAudioContext?: typeof AudioContext };

export default function SiteSoundEffects() {
  const contextRef = useRef<AudioContext | null>(null);
  const unlockedRef = useRef(false);
  const loadedRef = useRef(false);
  const introPlayedRef = useRef(false);
  const lastPathRef = useRef("");
  const [enabled, setEnabled] = useState(true);

  const getContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!contextRef.current) {
      const AudioContextClass = window.AudioContext || (window as AudioContextWindow).webkitAudioContext;
      if (AudioContextClass) contextRef.current = new AudioContextClass();
    }
    return contextRef.current;
  }, []);

  const tone = useCallback((frequency: number, start: number, duration: number, volume: number, type: OscillatorType = "sine") => {
    const context = getContext();
    if (!context || !enabled) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  }, [enabled, getContext]);

  const playIntro = useCallback(() => {
    if (!enabled || !unlockedRef.current || !loadedRef.current || introPlayedRef.current) return;
    const context = getContext();
    if (!context) return;
    if (context.state === "suspended") void context.resume();
    const now = context.currentTime + 0.035;
    tone(392, now, 0.22, 0.045);
    tone(523.25, now + 0.12, 0.24, 0.04);
    tone(659.25, now + 0.25, 0.34, 0.035);
    introPlayedRef.current = true;
  }, [enabled, getContext, tone]);

  useEffect(() => {
    const onLoad = () => {
      loadedRef.current = true;
      playIntro();
    };
    if (document.readyState === "complete") loadedRef.current = true;
    else window.addEventListener("load", onLoad, { once: true });

    const unlock = () => {
      const context = getContext();
      if (!context) return;
      unlockedRef.current = true;
      if (context.state === "suspended") void context.resume();
      playIntro();
    };
    window.addEventListener("pointerdown", unlock, { once: true, passive: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [getContext, playIntro]);

  useEffect(() => {
    const onNavigation = (event: MouseEvent) => {
      if (!enabled || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
      const context = getContext();
      if (!context || !unlockedRef.current) return;
      if (context.state === "suspended") void context.resume();
      const now = context.currentTime + 0.015;
      tone(587.33, now, 0.095, 0.035, "triangle");
      tone(783.99, now + 0.055, 0.12, 0.028, "sine");
    };
    document.addEventListener("click", onNavigation, true);
    return () => document.removeEventListener("click", onNavigation, true);
  }, [enabled, getContext, tone]);

  useEffect(() => {
    if (enabled) playIntro();
  }, [enabled, playIntro]);

  return (
    <button
      type="button"
      onClick={() => setEnabled((value) => !value)}
      aria-label={enabled ? "Turn sound effects off" : "Turn sound effects on"}
      title={enabled ? "Sound effects on" : "Sound effects off"}
      style={{
        position: "fixed", right: 18, bottom: 18, zIndex: 1200,
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "10px 13px", borderRadius: 999,
        border: "1px solid rgba(92,166,255,.34)",
        background: "rgba(7,29,73,.88)", color: "#fff",
        boxShadow: "0 8px 28px rgba(0,0,0,.2), 0 0 18px rgba(8,102,198,.18)",
        backdropFilter: "blur(12px)", fontSize: 12, fontWeight: 600,
        letterSpacing: ".02em", cursor: "pointer"
      }}
    >
      <span aria-hidden="true" style={{ color: "#70b7ff", fontSize: 15 }}>{enabled ? "♫" : "♪̸"}</span>
      Sound {enabled ? "On" : "Off"}
    </button>
  );
}

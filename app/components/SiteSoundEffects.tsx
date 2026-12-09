"use client";

import { useCallback, useEffect, useRef } from "react";

type AudioContextWindow = Window & { webkitAudioContext?: typeof AudioContext };

export default function SiteSoundEffects() {
  const contextRef = useRef<AudioContext | null>(null);
  const unlockedRef = useRef(false);
  const introPlayedRef = useRef(false);
  const preloaderExitedRef = useRef(false);

  const getContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!contextRef.current) {
      const AudioContextClass = window.AudioContext || (window as AudioContextWindow).webkitAudioContext;
      if (AudioContextClass) contextRef.current = new AudioContextClass();
    }
    return contextRef.current;
  }, []);

  const playSwell = useCallback((duration: number, volume: number, startDelay = 0) => {
    const context = getContext();
    if (!context || context.state !== "running") return;

    const start = context.currentTime + startDelay;
    const end = start + duration;

    // Soft airy filtered-noise sweep, like a gentle digital wind shimmer.
    const length = Math.ceil(context.sampleRate * duration);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * 0.65;

    const noise = context.createBufferSource();
    noise.buffer = buffer;
    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(0.7, start);
    filter.frequency.setValueAtTime(420, start);
    filter.frequency.exponentialRampToValueAtTime(1850, start + duration * 0.58);
    filter.frequency.exponentialRampToValueAtTime(620, end);

    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + duration * 0.28);
    gain.gain.setValueAtTime(volume * 0.72, start + duration * 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);
    noise.start(start);
    noise.stop(end + 0.02);

    // A very quiet rising glassy tone gives the sound a polished tech feel.
    const osc = context.createOscillator();
    const oscGain = context.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, start);
    osc.frequency.exponentialRampToValueAtTime(1180, start + duration * 0.7);
    osc.frequency.exponentialRampToValueAtTime(760, end);
    oscGain.gain.setValueAtTime(0.0001, start);
    oscGain.gain.exponentialRampToValueAtTime(volume * 0.22, start + duration * 0.32);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, end);
    osc.connect(oscGain);
    oscGain.connect(context.destination);
    osc.start(start);
    osc.stop(end + 0.02);
  }, [getContext]);

  const playIntro = useCallback(() => {
    if (!unlockedRef.current || !preloaderExitedRef.current || introPlayedRef.current) return;
    const context = getContext();
    if (!context || context.state !== "running") return;
    playSwell(1.0, 0.055, 0.08);
    introPlayedRef.current = true;
  }, [getContext, playSwell]);

  useEffect(() => {
    let disposed = false;

    const tryAutoplay = async () => {
      const context = getContext();
      if (!context) return;
      try {
        await context.resume();
        if (disposed) return;
        if (context.state === "running") {
          unlockedRef.current = true;
          playIntro();
        }
      } catch {
        // Browsers may block audible autoplay until the visitor interacts.
      }
    };

    const unlock = async () => {
      const context = getContext();
      if (!context) return;
      try {
        await context.resume();
        if (disposed) return;
        unlockedRef.current = context.state === "running";
        playIntro();
      } catch {
        // Keep the experience silent if the browser denies audio.
      }
    };

    const markPreloaderExit = () => {
      if (preloaderExitedRef.current) return;
      preloaderExitedRef.current = true;
      playIntro();
    };

    // Observe the existing preloader without changing its component or timing.
    const preloaderObserver = new MutationObserver(() => {
      if (!document.querySelector(".dx-preloader")) markPreloaderExit();
    });
    preloaderObserver.observe(document.body, { childList: true, subtree: true });
    if (!document.querySelector(".dx-preloader")) markPreloaderExit();
    if (document.readyState === "complete") void tryAutoplay();
    else window.addEventListener("load", tryAutoplay, { once: true });

    window.addEventListener("pointerdown", unlock, { once: true, passive: true });
    window.addEventListener("keydown", unlock, { once: true });

    return () => {
      disposed = true;
      preloaderObserver.disconnect();
      window.removeEventListener("load", tryAutoplay);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [getContext, playIntro]);

  useEffect(() => {
    const onNavigation = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;

      const context = getContext();
      if (!context || context.state !== "running" || !unlockedRef.current) return;
      playSwell(0.5, 0.038);
    };

    document.addEventListener("click", onNavigation, true);
    return () => document.removeEventListener("click", onNavigation, true);
  }, [getContext, playSwell]);

  return null;
}

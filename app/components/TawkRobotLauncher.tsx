"use client";

import { useCallback } from "react";

declare global {
  interface Window {
    Tawk_API?: { toggle?: () => void };
  }
}

export default function TawkRobotLauncher() {
  const openChat = useCallback(() => {
    window.Tawk_API?.toggle?.();
  }, []);

  return (
    <>
      <button className="dx-chat-launcher" type="button" onClick={openChat} aria-label="Open live chat with Digitonix Experts">
        <span className="dx-chat-welcome-label">WE ARE HERE</span>
        <span className="dx-chat-launcher-icon" aria-hidden="true">
          <svg className="dx-robot-mark" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="dxBotArmor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff"/><stop offset=".42" stopColor="#b9e9ff"/><stop offset="1" stopColor="#3189dc"/></linearGradient>
              <linearGradient id="dxBotGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#173d69"/><stop offset="1" stopColor="#06152b"/></linearGradient>
              <linearGradient id="dxBotGlow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9effff"/><stop offset="1" stopColor="#12a4ff"/></linearGradient>
              <linearGradient id="dxBotBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8f8ff"/><stop offset="1" stopColor="#438bd0"/></linearGradient>
              <filter id="dxBotShine"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <ellipse cx="50" cy="93" rx="27" ry="4.5" fill="#001d43" opacity=".35"/>
            <g className="dx-robot-antenna"><path d="M50 18V9" stroke="#d9f8ff" strokeWidth="4" strokeLinecap="round"/><circle cx="50" cy="7" r="6" fill="url(#dxBotGlow)" stroke="#fff" strokeWidth="2"/><circle cx="48" cy="5" r="1.8" fill="#fff"/></g>
            <path d="M19 43L9 38Q4 37 5 44L8 60Q10 67 18 62L23 57M81 43L91 38Q96 37 95 44L92 60Q90 67 82 62L77 57" fill="url(#dxBotArmor)" stroke="#d8f5ff" strokeWidth="2"/>
            <path d="M26 70Q18 75 20 87Q21 92 28 91L39 87H61L72 91Q79 92 80 87Q82 75 74 70" fill="url(#dxBotBody)" stroke="#e8f9ff" strokeWidth="2"/>
            <rect x="38" y="73" width="24" height="15" rx="7" fill="#0b4c88" stroke="#bceeff" strokeWidth="2"/><circle cx="50" cy="80.5" r="4" fill="url(#dxBotGlow)"/>
            <rect x="15" y="20" width="70" height="56" rx="22" fill="url(#dxBotArmor)" stroke="#f5fdff" strokeWidth="2.5"/>
            <path d="M22 36Q25 24 39 23H63Q77 24 80 36" fill="none" stroke="#fff" strokeWidth="3" opacity=".7"/>
            <rect x="22" y="29" width="56" height="39" rx="15" fill="url(#dxBotGlass)" stroke="#6fcaff" strokeWidth="1.8"/>
            <path d="M29 35Q50 27 71 35" stroke="#fff" strokeWidth="1.4" opacity=".2" fill="none"/>
            <g className="dx-robot-eyes" filter="url(#dxBotShine)"><ellipse cx="39" cy="47" rx="5.2" ry="7" fill="url(#dxBotGlow)"/><ellipse cx="61" cy="47" rx="5.2" ry="7" fill="url(#dxBotGlow)"/><circle cx="37.5" cy="44.5" r="1.7" fill="#fff"/><circle cx="59.5" cy="44.5" r="1.7" fill="#fff"/></g>
            <path d="M42 57Q50 64 58 57" stroke="#75eaff" strokeWidth="2.8" strokeLinecap="round" fill="none"/>
            <path d="M12 47H18M82 47H88" stroke="#70e4ff" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="28" cy="61" r="2" fill="#50d9ff"/><circle cx="72" cy="61" r="2" fill="#50d9ff"/>
          </svg>
        </span>
      </button>
      <style jsx>{`
        .dx-chat-launcher{position:fixed;right:24px;bottom:24px;z-index:9999;display:flex;align-items:center;gap:10px;padding:0;border:0;background:transparent;cursor:pointer;filter:drop-shadow(0 12px 24px rgba(3,35,83,.28))}
        .dx-chat-launcher-icon{width:78px;height:78px;display:grid;place-items:center;border:2px solid rgba(255,255,255,.94);border-radius:50%;background:radial-gradient(circle at 35% 25%,#1c9cf3,#0874d5 58%,#063d85);box-shadow:0 12px 32px rgba(3,81,158,.38),inset 0 1px 0 rgba(255,255,255,.4);animation:dxRobotFloat 3.2s ease-in-out infinite}
        .dx-robot-mark{display:block;width:65px;height:65px;overflow:visible;filter:drop-shadow(0 3px 5px rgba(0,24,62,.28));animation:dxRobotTilt 4.6s ease-in-out infinite}
        .dx-robot-eyes{transform-box:fill-box;transform-origin:center;animation:dxRobotBlink 4.2s infinite}
        .dx-chat-welcome-label{padding:10px 14px;border:1px solid #a9d9ff;border-radius:999px;background:#fff;color:#071d49;font:800 10px/1 Arial,sans-serif;letter-spacing:1px;box-shadow:0 5px 18px rgba(4,27,58,.15);white-space:nowrap}
        @keyframes dxRobotFloat{0%,100%{transform:translateY(1px)}50%{transform:translateY(-4px)}}
        @keyframes dxRobotTilt{0%,100%{rotate:0deg}25%{rotate:-5deg}60%{rotate:4deg}}
        @keyframes dxRobotBlink{0%,43%,47%,100%{transform:scaleY(1)}45%{transform:scaleY(.08)}}
        @media(max-width:600px){.dx-chat-launcher{right:12px;bottom:14px;gap:7px}.dx-chat-launcher-icon{width:68px;height:68px}.dx-robot-mark{width:57px;height:57px}.dx-chat-welcome-label{font-size:9px;padding:9px 11px}}
        @media(prefers-reduced-motion:reduce){.dx-chat-launcher-icon,.dx-robot-mark,.dx-robot-eyes{animation:none}}
      `}</style>
    </>
  );
}

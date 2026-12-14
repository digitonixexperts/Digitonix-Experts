"use client";

import { useCallback } from "react";

declare global {
  interface Window {
    Tawk_API?: {
      toggle?: () => void;
      hideWidget?: () => void;
    };
  }
}

export default function TawkRobotLauncher() {
  const openChat = useCallback(() => {
    window.Tawk_API?.toggle?.();
  }, []);

  return (
    <>
      <button className="dx-tawk-launcher" type="button" onClick={openChat} aria-label="Open live chat with Digitonix Experts">
        <span className="dx-tawk-bubble">WE ARE HERE</span>
        <span className="dx-tawk-orb" aria-hidden="true">
          <svg viewBox="0 0 180 180" role="img">
            <defs>
              <linearGradient id="dxRobotShell" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset=".58" stopColor="#eaf4ff" />
                <stop offset="1" stopColor="#9bbfe5" />
              </linearGradient>
              <linearGradient id="dxRobotBlue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#59c5ff" />
                <stop offset=".55" stopColor="#0879dc" />
                <stop offset="1" stopColor="#073a83" />
              </linearGradient>
              <linearGradient id="dxRobotFace" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#071a38" />
                <stop offset="1" stopColor="#020817" />
              </linearGradient>
              <filter id="dxRobotGlow"><feGaussianBlur stdDeviation="2.2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <circle cx="90" cy="92" r="83" fill="#071d49" stroke="#fff" strokeWidth="5"/>
            <circle cx="90" cy="92" r="78" fill="none" stroke="#168cf0" strokeWidth="2"/>
            <path d="M48 120 Q90 104 132 120 L140 165 L40 165Z" fill="url(#dxRobotShell)" stroke="#78aee2" strokeWidth="2"/>
            <path d="M63 127 Q90 139 117 127" fill="none" stroke="#8aaed1" strokeWidth="3"/>
            <rect x="30" y="48" width="120" height="84" rx="29" fill="url(#dxRobotShell)" stroke="#9fc4eb" strokeWidth="2"/>
            <rect x="39" y="57" width="102" height="67" rx="23" fill="url(#dxRobotFace)" stroke="#168cf0" strokeWidth="2.5"/>
            <rect x="22" y="70" width="17" height="42" rx="8" fill="url(#dxRobotBlue)" stroke="#b8e6ff" strokeWidth="2"/>
            <rect x="141" y="70" width="17" height="42" rx="8" fill="url(#dxRobotBlue)" stroke="#b8e6ff" strokeWidth="2"/>
            <g className="dx-robot-eyes" fill="none" stroke="#29baff" strokeWidth="5" strokeLinecap="round" filter="url(#dxRobotGlow)">
              <path d="M62 86 Q70 75 78 86"/>
              <path d="M102 86 Q110 75 118 86"/>
            </g>
            <path d="M73 103 Q90 119 107 103" fill="none" stroke="#29baff" strokeWidth="4" strokeLinecap="round" filter="url(#dxRobotGlow)"/>
            <path d="M111 51 L126 34" stroke="#b8dcff" strokeWidth="4" strokeLinecap="round"/>
            <circle cx="129" cy="30" r="7" fill="url(#dxRobotBlue)" stroke="#b8e6ff" strokeWidth="2"/>
            <g className="dx-robot-wave" transform="translate(12 45)">
              <path d="M18 77 Q10 58 14 39 L17 19 Q19 12 25 15 Q29 17 27 24 L25 42 L31 13 Q33 6 39 9 Q44 11 41 19 L36 43 L45 17 Q48 10 54 14 Q58 17 54 25 L46 48 L57 34 Q62 29 67 34 Q71 38 66 44 L51 68 Q43 81 28 83Z" fill="url(#dxRobotShell)" stroke="#8db6df" strokeWidth="2"/>
              <path d="M20 55 Q38 62 52 53" fill="none" stroke="#c6ddf4" strokeWidth="2"/>
              <path d="M22 83 L47 86 L52 101 L19 101Z" fill="url(#dxRobotBlue)" stroke="#b9e6ff" strokeWidth="2"/>
            </g>
          </svg>
        </span>
      </button>
      <style jsx>{`
        .dx-tawk-launcher{position:fixed;right:22px;bottom:22px;z-index:9998;display:flex;align-items:center;gap:10px;border:0;background:transparent;padding:0;cursor:pointer;filter:drop-shadow(0 10px 20px rgba(7,29,73,.24))}
        .dx-tawk-orb{display:block;width:88px;height:88px;border-radius:50%;animation:dxRobotFloat 3.2s ease-in-out infinite}
        .dx-tawk-orb svg{display:block;width:100%;height:100%;overflow:visible}
        .dx-tawk-bubble{background:#fff;color:#071d49;border:2px solid #168cf0;border-radius:999px;padding:10px 14px;font:800 10px/1 'DM Sans',sans-serif;letter-spacing:1px;box-shadow:0 4px 15px rgba(7,29,73,.12);white-space:nowrap}
        .dx-robot-wave{transform-box:fill-box;transform-origin:70% 80%;animation:dxRobotWave 1.7s ease-in-out infinite}
        .dx-robot-eyes{transform-box:fill-box;transform-origin:center;animation:dxRobotBlink 4.4s infinite}
        @keyframes dxRobotWave{0%,100%{transform:translate(12px,45px) rotate(0)}20%,48%{transform:translate(12px,45px) rotate(-18deg)}34%{transform:translate(12px,45px) rotate(8deg)}}
        @keyframes dxRobotBlink{0%,43%,47%,100%{transform:scaleY(1)}45%{transform:scaleY(.12)}}
        @keyframes dxRobotFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
        @media(max-width:600px){.dx-tawk-launcher{right:12px;bottom:14px;gap:7px}.dx-tawk-orb{width:76px;height:76px}.dx-tawk-bubble{font-size:9px;padding:9px 11px}}
        @media(prefers-reduced-motion:reduce){.dx-tawk-orb,.dx-robot-wave,.dx-robot-eyes{animation:none}}
      `}</style>
    </>
  );
}

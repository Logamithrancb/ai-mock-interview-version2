"use client";

import * as React from "react";
import Image from "next/image";

interface LogoProps {
  variant?: "full" | "icon";
  size?: "sm" | "md" | "lg";
  className?: string;
  showBetaBadge?: boolean;
}

export function Logo({
  variant = "full",
  size = "md",
  className = "",
  showBetaBadge = false,
}: LogoProps) {
  const dimensions = React.useMemo(() => {
    switch (size) {
      case "sm":
        return variant === "icon" ? { width: 32, height: 32 } : { width: 140, height: 40 };
      case "lg":
        return variant === "icon" ? { width: 56, height: 56 } : { width: 220, height: 64 };
      case "md":
      default:
        return variant === "icon" ? { width: 42, height: 42 } : { width: 175, height: 50 };
    }
  }, [variant, size]);

  if (variant === "icon") {
    return (
      <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
        {/* Mascot Avatar Mark */}
        <Image
          src="/mascot.svg"
          alt="mockyone mascot"
          width={dimensions.width}
          height={dimensions.height}
          priority
          className="object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {/* Full SVG Logo */}
      <svg
        viewBox="0 0 540 160"
        width={dimensions.width}
        height={dimensions.height}
        className="overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="badgeClipLogo">
            <circle cx="80" cy="88" r="56" />
          </clipPath>
          <filter id="softShadowLogo" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#143642" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Mascot Group */}
        <g id="mockyone-mascot-render" filter="url(#softShadowLogo)">
          <circle cx="80" cy="88" r="60" fill="#2A7B88" stroke="#183A44" strokeWidth="4" />
          <circle cx="80" cy="88" r="54" fill="#328A99" stroke="#78CAD7" strokeWidth="3" />

          <path d="M 32 62 A 55 55 0 0 1 65 34" fill="none" stroke="#B6E5ED" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 122 52 A 55 55 0 0 1 132 76" fill="none" stroke="#B6E5ED" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 36 122 A 55 55 0 0 1 26 95" fill="none" stroke="#B6E5ED" strokeWidth="3.5" strokeLinecap="round" />

          <g clipPath="url(#badgeClipLogo)">
            <path d="M 38 148 C 44 126, 62 118, 80 118 C 98 118, 116 126, 122 148 Z" fill="#4DB4C4" stroke="#183A44" strokeWidth="3.5" />
            <path d="M 43 145 C 48 130, 62 122, 74 121" fill="none" stroke="#8CE0EC" strokeWidth="3" strokeLinecap="round" />
            <rect x="69" y="106" width="22" height="22" rx="6" fill="#B8C0C4" stroke="#183A44" strokeWidth="3.5" />
            <rect x="83" y="108" width="6" height="18" rx="2" fill="#8C969B" />
          </g>

          {/* Head Antenna */}
          <g stroke="#183A44" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
            <polygon points="75,32 77,25 69,21 77,15 74,11 79,11 83,16 76,21 84,25 81,32" fill="#C5CDD1" />
            <circle cx="76" cy="9" r="5" fill="#D8E0E4" />
            <circle cx="74.5" cy="7.5" r="1.5" fill="#FFFFFF" stroke="none" />
          </g>

          {/* Ears */}
          <polygon points="44,64 36,66 36,92 44,94" fill="#4DB4C4" stroke="#183A44" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="38" y1="74" x2="43" y2="74" stroke="#A6EAF4" strokeWidth="3" />
          <polygon points="116,64 124,66 124,92 116,94" fill="#3B96A5" stroke="#183A44" strokeWidth="3.5" strokeLinejoin="round" />
          <line x1="117" y1="74" x2="122" y2="74" stroke="#85D7E4" strokeWidth="3" />

          {/* Head Base */}
          <path d="M 44 64 C 44 42, 60 34, 80 34 C 100 34, 116 42, 116 64 L 116 94 C 116 108, 100 116, 80 116 C 60 116, 44 108, 44 94 Z" fill="#4DB4C4" stroke="#183A44" strokeWidth="3.5" />
          <path d="M 96 37 C 108 42, 114 52, 114 66 L 114 94 C 114 104, 104 111, 92 114 L 96 113 C 106 109, 110 100, 110 90 L 110 64 C 110 50, 104 41, 96 37 Z" fill="#3A96A6" />
          <path d="M 49 65 C 49 52, 54 44, 62 40" fill="none" stroke="#96E8F4" strokeWidth="3.5" strokeLinecap="round" />

          {/* Brow */}
          <path d="M 55 42 C 63 36, 71 34, 80 34 C 89 34, 97 36, 105 42 L 101 51 L 80 57 L 59 51 Z" fill="#D5DCE0" stroke="#183A44" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M 60 43 C 68 38, 86 38, 97 43" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />

          {/* Mouth & Chin */}
          <path d="M 44 91 Q 80 101 116 91 L 116 97 Q 80 107 44 97 Z" fill="#183A44" />
          <path d="M 67 101 Q 80 104 93 101 L 91 114 Q 80 116 69 114 Z" fill="#D5DCE0" stroke="#183A44" strokeWidth="3.2" strokeLinejoin="round" />
          <polyline points="44,76 50,76 53,80" fill="none" stroke="#183A44" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="116,88 110,88 107,84" fill="none" stroke="#183A44" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {/* Bright Yellow Robot Eyes */}
          <g>
            <circle cx="64" cy="76" r="13" fill="#FFF200" stroke="#183A44" strokeWidth="3.5" />
            <path d="M 56 71 A 9 9 0 0 1 68 67" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="96" cy="74" r="12" fill="#FFF200" stroke="#183A44" strokeWidth="3.5" />
            <path d="M 89 69 A 8 8 0 0 1 100 66" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Thumbs Up Hand */}
          <g id="thumbs-up-logo" stroke="#183A44" strokeWidth="3.2" strokeLinejoin="round">
            <polygon points="122,95 135,98 130,117 117,114" fill="#D5DCE0" />
            <polyline points="120,104 126,105 125,109 131,110" fill="none" stroke="#183A44" strokeWidth="2" />
            <rect x="109" y="113" width="18" height="8" rx="3" transform="rotate(8 118 117)" fill="#E2E8EC" />
            <rect x="107" y="121" width="19" height="8" rx="3" transform="rotate(8 116 125)" fill="#D5DCE0" />
            <rect x="106" y="129" width="19" height="8" rx="3" transform="rotate(8 115 133)" fill="#C7D0D5" />
            <rect x="106" y="137" width="18" height="8" rx="3" transform="rotate(8 115 141)" fill="#B8C2C8" />
            <polygon points="127,115 137,117 131,148 121,146" fill="#3B96A5" />
          </g>
        </g>

        {/* Text Group (Theme-Adaptive: Crisp white in dark mode, deep teal in light mode) */}
        <g id="mockyone-brand-text" transform="translate(162, 104)">
          <text
            x="0"
            y="0"
            fontFamily="'Inter', 'Segoe UI', 'Poppins', system-ui, -apple-system, sans-serif"
            fontSize="60"
            fontWeight="800"
            letterSpacing="-1.5"
          >
            {/* mocky in high-contrast text adapting to dark/light theme */}
            <tspan className="fill-slate-900 dark:fill-white transition-colors duration-200">
              mocky
            </tspan>
            {/* one in vibrant cyan brand accent */}
            <tspan className="fill-[#0ea5e9] dark:fill-[#38bdf8] transition-colors duration-200">
              one
            </tspan>
          </text>
          {/* Yellow spark above the e */}
          <circle cx="286" cy="-6" r="5.5" fill="#FFF200" stroke="#183A44" strokeWidth="2.5" />
        </g>
      </svg>

      {showBetaBadge && (
        <span className="hidden sm:inline-flex text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 font-semibold tracking-wider">
          v1.0 Beta
        </span>
      )}
    </div>
  );
}

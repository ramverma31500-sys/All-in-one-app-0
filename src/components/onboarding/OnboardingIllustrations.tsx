import React from 'react';

export const PhoneIconsIllustration: React.FC = () => (
  <svg viewBox="0 0 320 260" fill="none" className="w-full max-w-[280px] h-auto mx-auto" aria-hidden="true">
    <ellipse cx="160" cy="236" rx="94" ry="12" className="fill-black/10 dark:fill-white/10" />
    {/* Soft botanical backdrop */}
    <circle cx="160" cy="126" r="100" className="fill-accent-100 dark:fill-accent-900" />
    <circle cx="242" cy="72" r="22" className="fill-accent-400/30" />
    <circle cx="76" cy="176" r="16" className="fill-accent-400/25" />

    {/* Smartphone Body */}
    <rect x="96" y="24" width="128" height="208" rx="28" className="fill-[#111311] dark:fill-[#222721]" />
    <rect x="103" y="31" width="114" height="194" rx="22" className="fill-white dark:fill-[#151815]" />
    {/* Dynamic notch */}
    <rect x="140" y="39" width="40" height="8" rx="4" className="fill-[#111311] dark:fill-[#2C332B]" />

    {/* Featured Lime Banner inside phone */}
    <rect x="115" y="58" width="90" height="44" rx="12" fill="url(#onb1Lime)" />
    <rect x="123" y="68" width="46" height="7" rx="3.5" fill="#111311" fillOpacity="0.85" />
    <rect x="123" y="80" width="32" height="5" rx="2.5" fill="#111311" fillOpacity="0.5" />
    <circle cx="187" cy="80" r="10" fill="#111311" />
    <path d="M184 80L186.5 82.5L191 77.5" stroke="var(--aio-accent-300)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

    {/* 6 App Icon Tiles inside phone */}
    <rect x="115" y="112" width="26" height="26" rx="8" className="fill-[#F1F3EE] dark:fill-[#242923]" />
    <circle cx="128" cy="125" r="6" fill="var(--aio-accent-400)" />

    <rect x="147" y="112" width="26" height="26" rx="8" className="fill-accent-100 dark:fill-[#263814]" />
    <rect x="155" y="120" width="10" height="10" rx="2.5" fill="var(--aio-accent-600)" />

    <rect x="179" y="112" width="26" height="26" rx="8" className="fill-[#F1F3EE] dark:fill-[#242923]" />
    <path d="M192 119V131M187 125H197" stroke="#111311" className="dark:stroke-white" strokeWidth="2.2" strokeLinecap="round" />

    <rect x="115" y="146" width="26" height="26" rx="8" className="fill-[#111311] dark:fill-[#2C332B]" />
    <circle cx="128" cy="159" r="5" fill="var(--aio-accent-300)" />

    <rect x="147" y="146" width="26" height="26" rx="8" className="fill-[#F1F3EE] dark:fill-[#242923]" />
    <path d="M155 162L160 154L165 162H155Z" fill="var(--aio-accent-400)" />

    <rect x="179" y="146" width="26" height="26" rx="8" className="fill-accent-100 dark:fill-[#263814]" />
    <circle cx="192" cy="159" r="5" fill="var(--aio-accent-700)" />

    {/* Bottom pill bar */}
    <rect x="117" y="188" width="86" height="22" rx="11" className="fill-[#F4F5F2] dark:fill-[#1E221D]" />
    <rect x="123" y="192" width="28" height="14" rx="7" fill="var(--aio-accent-400)" />
    <circle cx="163" cy="199" r="3.5" className="fill-[#9BA399]" />
    <circle cx="179" cy="199" r="3.5" className="fill-[#9BA399]" />
    <circle cx="193" cy="199" r="3.5" className="fill-[#9BA399]" />

    {/* Floating satellite app cards */}
    <rect x="44" y="88" width="42" height="42" rx="14" className="fill-white dark:fill-[#1E221D]" filter="url(#shadow1)" />
    <path d="M62 115V103L71 101V112" stroke="var(--aio-accent-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="59.5" cy="115.5" r="2.8" fill="var(--aio-accent-400)" />
    <circle cx="68.5" cy="112.5" r="2.8" fill="var(--aio-accent-400)" />

    <rect x="234" y="128" width="42" height="42" rx="14" className="fill-white dark:fill-[#1E221D]" filter="url(#shadow1)" />
    <rect x="246" y="140" width="18" height="4" rx="2" fill="var(--aio-accent-400)" />
    <rect x="246" y="148" width="13" height="3.5" rx="1.75" className="fill-[#111311]/40 dark:fill-white/40" />
    <rect x="246" y="155" width="15" height="3.5" rx="1.75" className="fill-[#111311]/25 dark:fill-white/25" />

    <defs>
      <linearGradient id="onb1Lime" x1="115" y1="58" x2="205" y2="102" gradientUnits="userSpaceOnUse">
        <stop stopColor="var(--aio-accent-200)" />
        <stop offset="1" stopColor="var(--aio-accent-500)" />
      </linearGradient>
      <filter id="shadow1" x="36" y="84" width="250" height="100" filterUnits="userSpaceOnUse">
        <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.08" />
      </filter>
    </defs>
  </svg>
);

export const MusicNotesIllustration: React.FC = () => (
  <svg viewBox="0 0 320 260" fill="none" className="w-full max-w-[280px] h-auto mx-auto" aria-hidden="true">
    <circle cx="160" cy="128" r="98" className="fill-accent-100 dark:fill-accent-900" />
    {/* Back Note Card */}
    <rect x="134" y="38" width="132" height="162" rx="22" transform="rotate(6 134 38)" className="fill-white dark:fill-[#1B201A]" stroke="var(--aio-accent-400)" strokeWidth="2" />
    <rect x="152" y="64" width="54" height="8" rx="4" transform="rotate(6 152 64)" fill="var(--aio-accent-400)" />
    <rect x="150" y="84" width="88" height="6" rx="3" transform="rotate(6 150 84)" className="fill-[#111311]/20 dark:fill-white/20" />
    <rect x="148" y="98" width="76" height="6" rx="3" transform="rotate(6 148 98)" className="fill-[#111311]/15 dark:fill-white/15" />
    <rect x="146" y="112" width="84" height="6" rx="3" transform="rotate(6 146 112)" className="fill-[#111311]/15 dark:fill-white/15" />
    <rect x="144" y="126" width="60" height="6" rx="3" transform="rotate(6 144 126)" className="fill-[#111311]/15 dark:fill-white/15" />
    <circle cx="232" cy="166" r="14" className="fill-accent-100 dark:fill-[#263814]" />
    <path d="M227 166L230.5 169.5L237.5 162.5" stroke="var(--aio-accent-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

    {/* Front Music Card */}
    <rect x="52" y="66" width="144" height="166" rx="24" className="fill-[#111311] dark:fill-[#151815]" stroke="var(--aio-accent-300)" strokeOpacity="0.35" strokeWidth="1.5" />
    {/* Vinyl / Album Artwork */}
    <circle cx="124" cy="124" r="38" fill="url(#albumGrad)" />
    <circle cx="124" cy="124" r="14" fill="#111311" />
    <circle cx="124" cy="124" r="5" fill="var(--aio-accent-300)" />
    {/* Track lines & progress */}
    <rect x="74" y="176" width="70" height="7" rx="3.5" fill="#FFFFFF" />
    <rect x="74" y="188" width="44" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.45" />
    <rect x="74" y="204" width="100" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.2" />
    <rect x="74" y="204" width="64" height="5" rx="2.5" fill="var(--aio-accent-300)" />
    {/* Play Button */}
    <circle cx="164" cy="183" r="13" fill="var(--aio-accent-300)" />
    <path d="M161 178L169 183L161 188V178Z" fill="#111311" />

    <defs>
      <linearGradient id="albumGrad" x1="86" y1="86" x2="162" y2="162" gradientUnits="userSpaceOnUse">
        <stop stopColor="var(--aio-accent-200)" />
        <stop offset="1" stopColor="var(--aio-accent-700)" />
      </linearGradient>
    </defs>
  </svg>
);

export const DashboardUtilitiesIllustration: React.FC = () => (
  <svg viewBox="0 0 320 260" fill="none" className="w-full max-w-[280px] h-auto mx-auto" aria-hidden="true">
    <circle cx="160" cy="128" r="98" className="fill-accent-100 dark:fill-accent-900" />
    {/* Main Dashboard Card */}
    <rect x="64" y="40" width="192" height="176" rx="26" className="fill-white dark:fill-[#151815]" stroke="#111311" strokeOpacity="0.06" strokeWidth="1.5" />
    {/* Top Clock Banner */}
    <rect x="80" y="56" width="160" height="54" rx="16" className="fill-[#111311] dark:fill-[#222721]" />
    <text x="96" y="88" fill="var(--aio-accent-300)" fontSize="22" fontWeight="700" fontFamily="monospace">09:41</text>
    <text x="166" y="88" fill="#FFFFFF" fillOpacity="0.65" fontSize="11" fontWeight="600" fontFamily="sans-serif">AM · FRI</text>
    <circle cx="222" cy="83" r="10" fill="var(--aio-accent-300)" fillOpacity="0.2" />
    <circle cx="222" cy="83" r="4" fill="var(--aio-accent-300)" />

    {/* Feature Grid inside dashboard */}
    {/* Flashlight tile */}
    <rect x="80" y="122" width="74" height="76" rx="16" className="fill-[#F4F5F2] dark:fill-[#1E221D]" />
    <circle cx="102" cy="144" r="12" fill="var(--aio-accent-400)" />
    <path d="M102 138V143M98 148H106" stroke="#111311" strokeWidth="2" strokeLinecap="round" />
    <rect x="90" y="166" width="44" height="6" rx="3" className="fill-[#111311]/75 dark:fill-white/80" />
    <rect x="90" y="177" width="30" height="4" rx="2" className="fill-[#111311]/30 dark:fill-white/30" />

    {/* States / Compass tile */}
    <rect x="166" y="122" width="74" height="76" rx="16" className="fill-accent-100 dark:fill-[#243414]" />
    <circle cx="188" cy="144" r="12" fill="#111311" />
    <path d="M188 138L192 146L188 144L184 146L188 138Z" fill="var(--aio-accent-300)" />
    <rect x="176" y="166" width="44" height="6" rx="3" className="fill-[#111311]/80 dark:fill-white/85" />
    <rect x="176" y="177" width="34" height="4" rx="2" className="fill-accent-700/60 dark:fill-accent-300/60" />
  </svg>
);

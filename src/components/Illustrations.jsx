import React from 'react';
import { Wrench, Lightbulb, Boxes } from 'lucide-react';

export function HeroIllustration() {
  return (
    <div className="relative mx-auto mt-10 w-full max-w-[720px] select-none">
      {/* Main SVG Scene matching reference */}
      <svg
        viewBox="0 0 720 400"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Students planning placement preparation on a dashboard board"
      >
        {/* Lime Green Semi-Circle Backdrop */}
        <path
          d="M 55 365 C 55 155, 665 155, 665 365 Z"
          fill="#C7EC73"
        />
        {/* Decorative Purple Circles & Rings */}
        <circle cx="135" cy="215" r="24" fill="#7C2AE8" />
        <circle cx="170" cy="300" r="32" fill="none" stroke="#7C2AE8" strokeWidth="3.5" />
        <circle cx="578" cy="182" r="30" fill="#7C2AE8" />
        <circle cx="566" cy="122" r="7" fill="#9D5CFF" />
        <circle cx="520" cy="340" r="14" fill="none" stroke="#7C2AE8" strokeWidth="2.5" opacity="0.55" />

        {/* Subtle Gears */}
        <g transform="translate(175, 118)" opacity="0.22">
          <circle cx="0" cy="0" r="18" fill="none" stroke="#64748B" strokeWidth="5" strokeDasharray="7 5" />
          <circle cx="0" cy="0" r="6" fill="#64748B" />
        </g>
        <g transform="translate(215, 95)" opacity="0.18">
          <circle cx="0" cy="0" r="12" fill="none" stroke="#64748B" strokeWidth="4" strokeDasharray="5 4" />
        </g>

        {/* Wall Clock */}
        <g transform="translate(520, 74)">
          <circle cx="0" cy="0" r="20" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2.5" />
          <line x1="0" y1="0" x2="0" y2="-11" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="0" y1="0" x2="8" y2="5" stroke="#7C2AE8" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="0" cy="0" r="2" fill="#1E293B" />
        </g>

        {/* Presentation Board */}
        <g transform="translate(230, 48)">
          {/* Board Frame */}
          <rect x="0" y="0" width="248" height="175" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          <rect x="-8" y="-8" width="264" height="14" rx="4" fill="#CBD5E1" />
          {/* Board Stand Legs */}
          <line x1="40" y1="175" x2="25" y2="270" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
          <line x1="208" y1="175" x2="223" y2="270" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />

          {/* Bar Chart inside Board */}
          <rect x="20" y="20" width="120" height="72" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <rect x="34" y="60" width="14" height="22" rx="2" fill="#C4A5F7" />
          <rect x="54" y="45" width="14" height="37" rx="2" fill="#7C2AE8" />
          <rect x="74" y="52" width="14" height="30" rx="2" fill="#A78BFA" />
          <rect x="94" y="34" width="14" height="48" rx="2" fill="#7C2AE8" />
          <rect x="114" y="40" width="14" height="42" rx="2" fill="#C7EC73" />

          {/* Donut Chart inside Board */}
          <g transform="translate(194, 58)">
            <circle cx="0" cy="0" r="28" fill="#F8FAFC" />
            <circle cx="0" cy="0" r="22" fill="none" stroke="#E2E8F0" strokeWidth="10" />
            <circle
              cx="0"
              cy="0"
              r="22"
              fill="none"
              stroke="#7C2AE8"
              strokeWidth="10"
              strokeDasharray="82 140"
              transform="rotate(-90)"
            />
            <circle
              cx="0"
              cy="0"
              r="22"
              fill="none"
              stroke="#C7EC73"
              strokeWidth="10"
              strokeDasharray="36 140"
              strokeDashoffset="-86"
              transform="rotate(-90)"
            />
            <circle cx="0" cy="0" r="10" fill="#FFFFFF" />
          </g>

          {/* Progress Bars inside Board */}
          <rect x="20" y="106" width="110" height="8" rx="4" fill="#7C2AE8" />
          <rect x="20" y="122" width="84" height="8" rx="4" fill="#C4A5F7" />
          <rect x="20" y="138" width="96" height="8" rx="4" fill="#E2E8F0" />
          <rect x="20" y="138" width="60" height="8" rx="4" fill="#7C2AE8" />

          <rect x="152" y="106" width="76" height="46" rx="6" fill="#F3EBFF" />
          <text x="190" y="128" textAnchor="middle" fill="#7C2AE8" fontSize="14" fontWeight="700">
            84%
          </text>
          <text x="190" y="143" textAnchor="middle" fill="#6B7280" fontSize="8" fontWeight="600">
            READY
          </text>
        </g>

        {/* Potted Plant */}
        <g transform="translate(385, 250)">
          <polygon points="10,45 42,45 36,80 16,80" fill="#E2E8F0" />
          <path d="M26 45 C14 25, 4 18, 12 4 C22 14, 24 30, 26 45 Z" fill="#A7F3D0" opacity="0.85" />
          <path d="M26 45 C38 25, 48 16, 42 2 C32 14, 28 30, 26 45 Z" fill="#86EFAC" opacity="0.9" />
          <path d="M26 45 C22 22, 26 8, 28 0 C32 12, 30 28, 26 45 Z" fill="#6EE7B7" opacity="0.8" />
        </g>

        {/* Chair behind Left Student */}
        <rect x="218" y="275" width="54" height="10" rx="5" fill="#E2E8F0" />
        <rect x="224" y="285" width="8" height="75" rx="4" fill="#CBD5E1" />
        <rect x="256" y="285" width="8" height="75" rx="4" fill="#CBD5E1" />

        {/* Left Seated Student */}
        <g transform="translate(195, 165)">
          {/* Legs */}
          <path d="M52 120 L108 134 L125 186 L110 190 L92 146 L44 136 Z" fill="#1F2937" />
          <path d="M44 128 L88 148 L92 192 L78 194 L72 156 L36 142 Z" fill="#111827" />
          {/* Shoes */}
          <ellipse cx="124" cy="192" rx="14" ry="6" fill="#111827" />
          <ellipse cx="90" cy="196" rx="14" ry="6" fill="#111827" />
          {/* Torso (Dark Slate/Charcoal Sweater) */}
          <path d="M34 58 C34 45, 70 44, 74 62 L76 124 L32 124 Z" fill="#374151" />
          {/* Arm pointing */}
          <path d="M62 66 L108 42 L114 52 L72 82 Z" fill="#4B5563" />
          <circle cx="114" cy="45" r="6" fill="#FDBA74" />
          {/* Head & Hair */}
          <circle cx="54" cy="30" r="16" fill="#FDBA74" />
          <path d="M36 28 C34 12, 64 8, 70 24 C62 18, 46 20, 36 28 Z" fill="#1F2937" />
          <circle cx="33" cy="32" r="8" fill="#1F2937" />
          {/* Laptop on Lap */}
          <path d="M68 92 L112 92 L106 118 L62 118 Z" fill="#7C2AE8" />
          <rect x="52" y="116" width="56" height="6" rx="3" fill="#4C1D95" />
        </g>

        {/* Right Standing Student */}
        <g transform="translate(425, 130)">
          {/* Legs */}
          <path d="M36 116 L54 116 L52 222 L34 222 Z" fill="#1F2937" />
          <path d="M56 116 L76 116 L80 222 L62 222 Z" fill="#374151" />
          {/* Shoes */}
          <ellipse cx="40" cy="226" rx="14" ry="6" fill="#111827" />
          <ellipse cx="74" cy="226" rx="14" ry="6" fill="#111827" />
          {/* Torso (Purple Shirt) */}
          <path d="M26 48 C26 36, 82 36, 84 52 L78 122 L32 122 Z" fill="#7C2AE8" />
          {/* Thoughtful Arm */}
          <path d="M28 54 L14 82 L34 62 Z" fill="#6318C9" />
          <circle cx="38" cy="40" r="6" fill="#FDBA74" />
          {/* Head */}
          <circle cx="52" cy="24" r="15" fill="#FDBA74" />
          <path d="M38 18 C40 4, 68 6, 68 22 C60 14, 46 14, 38 18 Z" fill="#111827" />
        </g>

        {/* Ground Line */}
        <line x1="40" y1="365" x2="680" y2="365" stroke="#1E293B" strokeWidth="1.5" opacity="0.2" />
      </svg>

      {/* 3 Floating Pill Callouts matching Image 2 */}
      <div className="hidden sm:flex items-center gap-2.5 bg-white border border-[#7C2AE8]/40 shadow-card-soft rounded-xl px-4 py-2.5 absolute left-2 md:left-6 top-[36%] animate-float-slow">
        <span className="w-7 h-7 rounded-lg bg-[#F3EBFF] text-[#7C2AE8] flex items-center justify-center">
          <Wrench className="w-4 h-4" />
        </span>
        <span className="text-xs md:text-sm font-semibold text-[#111827]">No complicated setup</span>
      </div>

      <div className="hidden sm:flex items-center gap-2.5 bg-white border border-[#7C2AE8]/40 shadow-card-soft rounded-xl px-4 py-2.5 absolute left-8 md:left-16 bottom-2 animate-float-delayed">
        <span className="w-7 h-7 rounded-lg bg-[#F3EBFF] text-[#7C2AE8] flex items-center justify-center">
          <Lightbulb className="w-4 h-4" />
        </span>
        <span className="text-xs md:text-sm font-semibold text-[#111827]">Progress you can understand</span>
      </div>

      <div className="hidden sm:flex items-center gap-2.5 bg-white border border-[#7C2AE8]/40 shadow-card-soft rounded-xl px-4 py-2.5 absolute right-2 md:right-6 bottom-[22%] animate-float-slow">
        <span className="w-7 h-7 rounded-lg bg-[#F3EBFF] text-[#7C2AE8] flex items-center justify-center">
          <Boxes className="w-4 h-4" />
        </span>
        <span className="text-xs md:text-sm font-semibold text-[#111827]">Built for consistency</span>
      </div>
    </div>
  );
}

export function HowItWorksIllustration() {
  return (
    <svg viewBox="0 0 420 380" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Student studying at desk">
      {/* Lavender Organic Blob */}
      <path
        d="M50 185 C30 95, 120 30, 225 48 C345 68, 395 160, 360 250 C325 340, 170 360, 95 315 C45 285, 65 245, 50 185 Z"
        fill="#C4A5F7"
      />
      {/* Window */}
      <rect x="200" y="75" width="90" height="82" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
      <line x1="245" y1="75" x2="245" y2="157" stroke="#CBD5E1" strokeWidth="2" />
      <line x1="200" y1="116" x2="290" y2="116" stroke="#CBD5E1" strokeWidth="2" />
      {/* Clock */}
      <circle cx="332" cy="112" r="20" fill="#FFFFFF" stroke="#C7EC73" strokeWidth="4" />
      <line x1="332" y1="112" x2="332" y2="100" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      <line x1="332" y1="112" x2="340" y2="115" stroke="#7C2AE8" strokeWidth="2" strokeLinecap="round" />

      {/* Desk */}
      <rect x="115" y="218" width="195" height="10" rx="4" fill="#334155" />
      <rect x="130" y="228" width="8" height="85" rx="3" fill="#475569" />
      <rect x="285" y="228" width="8" height="85" rx="3" fill="#475569" />

      {/* Bookshelf / Side Plant */}
      <g transform="translate(65, 250)">
        <polygon points="10,32 36,32 32,62 14,62" fill="#475569" />
        <path d="M23 32 C12 16, 6 10, 14 2 C22 10, 22 22, 23 32 Z" fill="#10B981" />
        <path d="M23 32 C34 16, 40 10, 32 2 C24 10, 24 22, 23 32 Z" fill="#34D399" />
      </g>

      {/* Laptop on Desk */}
      <path d="M210 185 L254 185 L248 218 L204 218 Z" fill="#E2E8F0" />
      <rect x="195" y="214" width="54" height="4" rx="2" fill="#94A3B8" />

      {/* Chair */}
      <rect x="148" y="246" width="44" height="8" rx="4" fill="#1E293B" />
      <rect x="166" y="254" width="8" height="58" fill="#334155" />

      {/* Student in Lime Shirt */}
      <g transform="translate(145, 132)">
        {/* Legs */}
        <path d="M18 76 L58 84 L74 176 L58 178 L42 102 L14 96 Z" fill="#1F2937" />
        {/* Lime Shirt */}
        <path d="M12 34 C12 22, 42 22, 44 36 L44 82 L10 82 Z" fill="#C7EC73" />
        {/* Arm typing */}
        <path d="M36 44 L76 68 L72 78 L30 58 Z" fill="#B5DF59" />
        <circle cx="77" cy="73" r="5" fill="#FDBA74" />
        {/* Head */}
        <circle cx="28" cy="16" r="14" fill="#FDBA74" />
        <path d="M14 14 C16 0, 40 2, 42 14 C34 8, 22 8, 14 14 Z" fill="#1E293B" />
      </g>
      <line x1="55" y1="313" x2="345" y2="313" stroke="#1E293B" strokeWidth="1.5" opacity="0.2" />
    </svg>
  );
}

export function WhyPrepPathIllustration() {
  return (
    <svg viewBox="0 0 420 380" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Confident student ready for placement">
      {/* Lime Green Organic Backdrop */}
      <path
        d="M52 195 C42 95, 130 42, 240 50 C340 58, 392 142, 368 238 C345 330, 195 352, 108 318 C52 296, 60 250, 52 195 Z"
        fill="#C7EC73"
      />
      {/* Subtle Silhouette Peers */}
      <g opacity="0.22" fill="#475569">
        <circle cx="118" cy="145" r="17" />
        <path d="M90 278 L98 172 C98 164, 138 164, 138 172 L144 278 Z" />
        <circle cx="165" cy="138" r="16" />
        <path d="M142 278 L148 165 C148 158, 182 158, 182 165 L188 278 Z" />
        <circle cx="268" cy="140" r="17" />
        <path d="M244 278 L250 168 C250 160, 286 160, 286 168 L292 278 Z" />
        <circle cx="314" cy="148" r="16" />
        <path d="M292 278 L298 174 C298 166, 330 166, 330 174 L336 278 Z" />
      </g>

      {/* Main Confident Student in Center */}
      <g transform="translate(178, 114)">
        {/* Legs */}
        <rect x="20" y="108" width="16" height="90" rx="4" fill="#1F2937" />
        <rect x="40" y="108" width="16" height="90" rx="4" fill="#374151" />
        <ellipse cx="26" cy="200" rx="12" ry="5" fill="#111827" />
        <ellipse cx="50" cy="200" rx="12" ry="5" fill="#111827" />
        {/* Purple Shirt */}
        <path d="M10 42 C10 30, 66 30, 66 44 L60 112 L16 112 Z" fill="#7C2AE8" />
        {/* Tablet / Checklist */}
        <rect x="24" y="64" width="38" height="28" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
        <line x1="30" y1="73" x2="54" y2="73" stroke="#7C2AE8" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="30" y1="81" x2="48" y2="81" stroke="#C7EC73" strokeWidth="2.5" strokeLinecap="round" />
        {/* Head */}
        <circle cx="38" cy="18" r="15" fill="#FDBA74" />
        <path d="M23 15 C24 0, 52 2, 53 15 C45 9, 31 9, 23 15 Z" fill="#111827" />
      </g>
      <line x1="70" y1="316" x2="350" y2="316" stroke="#1E293B" strokeWidth="1.5" opacity="0.2" />
    </svg>
  );
}

export function LoginIllustration() {
  return (
    <svg viewBox="0 0 380 360" className="w-full max-w-[340px] mx-auto h-auto" role="img" aria-label="Login illustration">
      {/* Lime Green Circular Backdrop */}
      <circle cx="195" cy="175" r="136" fill="#C7EC73" />

      {/* Background Browser Window Cards */}
      <rect x="115" y="42" width="125" height="95" rx="6" fill="#E5E7EB" />
      <rect x="125" y="56" width="60" height="8" rx="3" fill="#D1D5DB" />
      <rect x="125" y="70" width="95" height="6" rx="3" fill="#D1D5DB" />

      <rect x="65" y="104" width="110" height="85" rx="6" fill="#F3F4F6" stroke="#E5E7EB" />
      <rect x="76" y="120" width="84" height="24" rx="4" fill="#D9F99D" />

      <rect x="210" y="68" width="130" height="150" rx="6" fill="#E5E7EB" />
      <rect x="222" y="84" width="102" height="10" rx="3" fill="#D1D5DB" />
      <rect x="222" y="102" width="76" height="8" rx="3" fill="#D1D5DB" />

      {/* Purple Padlock Top Right */}
      <g transform="translate(248, 42) rotate(12)">
        <path d="M14 20 V12 C14 4, 34 4, 34 12 V20" fill="none" stroke="#7C2AE8" strokeWidth="6" strokeLinecap="round" />
        <rect x="4" y="20" width="40" height="34" rx="8" fill="#9D5CFF" />
        <circle cx="24" cy="34" r="4.5" fill="#FFFFFF" />
        <rect x="22" y="36" width="4" height="8" rx="2" fill="#FFFFFF" />
      </g>

      {/* Mobile Phone Frame */}
      <g transform="translate(152, 82)">
        <rect x="0" y="0" width="108" height="202" rx="16" fill="#334155" />
        <rect x="6" y="8" width="96" height="186" rx="11" fill="#FFFFFF" />
        {/* Phone Avatar */}
        <circle cx="54" cy="30" r="11" fill="#F3EBFF" />
        <circle cx="54" cy="27" r="4" fill="#7C2AE8" />
        <path d="M46 37 C48 33, 60 33, 62 37" fill="#7C2AE8" />
        <rect x="34" y="46" width="40" height="5" rx="2.5" fill="#7C2AE8" />

        {/* Phone Inputs */}
        <rect x="16" y="62" width="24" height="4" rx="2" fill="#7C2AE8" />
        <rect x="16" y="70" width="76" height="16" rx="4" fill="#F3F4F6" stroke="#E5E7EB" />
        <rect x="16" y="94" width="28" height="4" rx="2" fill="#7C2AE8" />
        <rect x="16" y="102" width="76" height="16" rx="4" fill="#F3F4F6" stroke="#E5E7EB" />
        <rect x="16" y="126" width="24" height="4" rx="2" fill="#7C2AE8" />
        <rect x="16" y="134" width="76" height="16" rx="4" fill="#F3F4F6" stroke="#E5E7EB" />
        <circle cx="28" cy="142" r="2" fill="#9D5CFF" />
        <circle cx="36" cy="142" r="2" fill="#9D5CFF" />
        <circle cx="44" cy="142" r="2" fill="#9D5CFF" />
        <circle cx="52" cy="142" r="2" fill="#9D5CFF" />

        {/* Phone Button */}
        <rect x="24" y="160" width="60" height="18" rx="5" fill="#9D5CFF" />
        <text x="54" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="700">
          SIGN UP
        </text>
      </g>

      {/* Purple Leaf Accent */}
      <g transform="translate(262, 185)">
        <path d="M0 78 C2 42, 16 14, 34 2 C38 22, 28 52, 8 78 Z" fill="#9D5CFF" />
        <path d="M8 78 C24 56, 42 46, 54 44 C46 60, 30 72, 8 78 Z" fill="#7C2AE8" />
      </g>

      {/* Thumbs-Up Speech Bubble */}
      <g transform="translate(92, 152)">
        <circle cx="18" cy="18" r="16" fill="#F3EBFF" stroke="#C4A5F7" strokeWidth="1.5" />
        <path
          d="M14 23 V16 L18 10 C19 10, 20 11, 20 13 L19 15 H24 C25 15, 26 16, 25 17 L24 23 Z"
          fill="#7C2AE8"
        />
        <rect x="11" y="16" width="3" height="7" rx="1" fill="#7C2AE8" />
      </g>

      {/* Woman Character Tapping Phone */}
      <g transform="translate(106, 134)">
        {/* Legs */}
        <path d="M24 88 L40 88 L36 178 L22 178 Z" fill="#1E293B" />
        <path d="M40 88 L56 88 L56 178 L42 178 Z" fill="#334155" />
        {/* Purple Shoes */}
        <ellipse cx="26" cy="180" rx="10" ry="4" fill="#7C2AE8" />
        <ellipse cx="48" cy="180" rx="10" ry="4" fill="#7C2AE8" />
        {/* Purple Top */}
        <path d="M20 38 C20 28, 52 28, 56 42 L54 90 L22 90 Z" fill="#7C2AE8" />
        {/* Arm Reaching to Phone */}
        <path d="M48 44 L86 24 L90 32 L54 56 Z" fill="#FDBA74" />
        {/* Left Arm */}
        <path d="M22 44 L8 84 L16 88 L28 52 Z" fill="#FDBA74" />
        {/* Head & Hair */}
        <circle cx="38" cy="18" r="12" fill="#FDBA74" />
        <path d="M26 16 C22 4, 48 2, 48 16 C38 12, 30 14, 26 16 Z" fill="#111827" />
        <path d="M26 16 C16 28, 18 44, 26 48 C30 38, 30 26, 26 16 Z" fill="#111827" />
      </g>

      <line x1="92" y1="316" x2="295" y2="316" stroke="#CBD5E1" strokeWidth="1.5" />
    </svg>
  );
}

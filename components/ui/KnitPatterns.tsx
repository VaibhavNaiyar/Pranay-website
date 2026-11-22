/**
 * Knit-structure patterns — one per construction Lotus actually runs,
 * plus the hero backdrop lattice.
 *
 * These are drawn from the real loop geometry of each construction, so
 * they carry information rather than decoration. Colour is applied in
 * globals.css by pattern id (currentColor inside a <pattern> resolves
 * against the pattern element, not the element referencing it).
 */
export default function KnitPatterns() {
  return (
    <svg className="sprite" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        {/* single jersey: staggered needle loops */}
        <pattern id="p-jersey" width="28" height="26" patternUnits="userSpaceOnUse">
          <path d="M3 30V17C3 7 8.5 3 14 3s11 4 11 14v13" fill="none" stroke="currentColor" strokeWidth="2.1" />
          <path d="M-11 17V4C-11-6-5.5-10 0-10S11-6 11 4v13" fill="none" stroke="currentColor" strokeWidth="2.1" />
          <path d="M17 17V4C17-6 22.5-10 28-10S39-6 39 4v13" fill="none" stroke="currentColor" strokeWidth="2.1" />
        </pattern>

        {/* lycra blend: jersey held under elastane tension */}
        <pattern id="p-lycra" width="26" height="20" patternUnits="userSpaceOnUse">
          <path d="M3 23V13C3 7 7 4 13 4s10 3 10 9v10" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M-10 13V3C-10-3-6-6 0-6s10 3 10 9v10" fill="none" stroke="currentColor" strokeWidth="1.8" opacity=".4" />
          <path d="M16 13V3C16-3 20-6 26-6s10 3 10 9v10" fill="none" stroke="currentColor" strokeWidth="1.8" opacity=".4" />
          <path d="M0 10h26" stroke="currentColor" strokeWidth="1" opacity=".35" strokeDasharray="3 3" />
        </pattern>

        {/* interlock: two loop beds locked face to face */}
        <pattern id="p-interlock" width="20" height="18" patternUnits="userSpaceOnUse">
          <path d="M2 21V12C2 5 5.5 2 10 2s8 3 8 10v9" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M-8 12V3C-8-4-4.5-7 0-7S8-4 8 3v9" fill="none" stroke="currentColor" strokeWidth="1.7" opacity=".45" />
          <path d="M12 12V3C12-4 15.5-7 20-7S28-4 28 3v9" fill="none" stroke="currentColor" strokeWidth="1.7" opacity=".45" />
        </pattern>

        {/* sinker: fine-gauge jersey with sinker loop relief */}
        <pattern id="p-sinker" width="18" height="17" patternUnits="userSpaceOnUse">
          <path d="M2 20V11C2 5 4.5 2 9 2s7 3 7 9v9" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M-7 11V2C-7-4-4.5-7 0-7s7 3 7 9v9" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".4" />
          <path d="M11 11V2C11-4 13.5-7 18-7s7 3 7 9v9" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".4" />
        </pattern>

        {/* matty: double-pique basket cell */}
        <pattern id="p-matty" width="24" height="24" patternUnits="userSpaceOnUse">
          <rect x="1.5" y="1.5" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <rect x="13.5" y="13.5" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <rect x="13.5" y="1.5" width="9" height="9" fill="currentColor" opacity=".14" />
          <rect x="1.5" y="13.5" width="9" height="9" fill="currentColor" opacity=".14" />
        </pattern>

        {/* fleece: loop ground under brushed pile */}
        <pattern id="p-fleece" width="26" height="24" patternUnits="userSpaceOnUse">
          <path d="M3 27V16C3 8 7.5 5 13 5s10 3 10 11v11" fill="none" stroke="currentColor" strokeWidth="1.8" opacity=".55" />
          <path d="M1 6q4-6 8 0t8 0 8 0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M-3 13q4-5 8 0t8 0 8 0 8 0" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".4" />
        </pattern>

        {/* dry fit: micro-channel wicking structure */}
        <pattern id="p-dryfit" width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M4 0v22M11 0v22M18 0v22" stroke="currentColor" strokeWidth="1.5" opacity=".7" />
          <path d="M0 5.5h22M0 16.5h22" stroke="currentColor" strokeWidth="1" opacity=".28" />
          <circle cx="7.5" cy="11" r="1.5" fill="currentColor" opacity=".35" />
          <circle cx="14.5" cy="11" r="1.5" fill="currentColor" opacity=".35" />
        </pattern>

        {/* honeycomb: hexagonal cell relief */}
        <pattern id="p-honeycomb" width="24" height="28" patternUnits="userSpaceOnUse">
          <path d="M12 1.5 21 7v11l-9 5.5L3 18V7z" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M0 15.5 3 18M21 18l3-2.5M0 9.5 3 7M21 7l3 2.5" stroke="currentColor" strokeWidth="1.6" opacity=".55" />
          <circle cx="12" cy="12.5" r="2.4" fill="currentColor" opacity=".22" />
        </pattern>

        {/* hero backdrop lattice */}
        <pattern id="p-hero" width="56" height="52" patternUnits="userSpaceOnUse">
          <path d="M6 60V34C6 14 17 6 28 6s22 8 22 28v26" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M-22 34V8C-22-12-11-20 0-20s22 8 22 28v26" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M34 34V8C34-12 45-20 56-20s22 8 22 28v26" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </pattern>
      </defs>
    </svg>
  );
}

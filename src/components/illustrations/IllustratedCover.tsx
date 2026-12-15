import type { CoverIllustrationKind } from "@/content/types";

interface IllustratedCoverProps {
  kind: CoverIllustrationKind;
  compact?: boolean;
}

export function IllustratedCover({ kind, compact = false }: IllustratedCoverProps) {
  const heightClass = compact ? "h-44" : "h-64 sm:h-72";

  return (
    <div
      className={`relative w-full overflow-hidden border-b-[1.5px] border-ink bg-cream ${heightClass}`}
      aria-hidden="true"
    >
      {kind === "notebook-analogy" && (
        <svg viewBox="0 0 640 300" className="h-full w-full" fill="none">
          <rect width="640" height="300" fill="#FBF7EE" />
          <path d="M0 60H640M0 120H640M0 180H640M0 240H640" stroke="#181816" strokeOpacity="0.08" />
          <rect x="64" y="42" width="210" height="216" rx="4" fill="#FFFDF8" stroke="#181816" strokeWidth="2.5" />
          <rect x="366" y="42" width="210" height="216" rx="4" fill="#E3F0EE" stroke="#181816" strokeWidth="2.5" />
          <circle cx="132" cy="112" r="24" fill="#F8ECDA" stroke="#181816" strokeWidth="2" />
          <circle cx="212" cy="188" r="20" fill="#FFFDF8" stroke="#181816" strokeWidth="2" />
          <circle cx="122" cy="204" r="14" fill="#0F5C5B" stroke="#181816" strokeWidth="2" />
          <path d="M152 126L196 174M148 118L130 190M136 204H192" stroke="#181816" strokeWidth="2" />
          <rect x="404" y="88" width="48" height="48" rx="4" fill="#FFFDF8" stroke="#0F5C5B" strokeWidth="2" />
          <rect x="486" y="164" width="44" height="44" rx="4" fill="#F8ECDA" stroke="#181816" strokeWidth="2" />
          <rect x="400" y="182" width="32" height="32" rx="4" fill="#0F5C5B" stroke="#181816" strokeWidth="2" />
          <path d="M452 122L488 164M426 136L416 182M432 198H486" stroke="#0F5C5B" strokeWidth="2.2" />
          <path
            d="M276 112C312 80 328 80 364 112"
            stroke="#0F5C5B"
            strokeWidth="2.5"
            strokeDasharray="6 5"
          />
          <polygon points="364,112 352,107 357,118" fill="#0F5C5B" />
          <rect x="285" y="136" width="70" height="26" rx="2" fill="#F8ECDA" stroke="#181816" strokeWidth="1.75" />
          <text x="320" y="153" textAnchor="middle" fill="#181816" fontSize="11" fontFamily="monospace">
            TRANSFER
          </text>
        </svg>
      )}

      {kind === "screenplay-script" && (
        <svg viewBox="0 0 640 300" className="h-full w-full" fill="none">
          <rect width="640" height="300" fill="#F2E9D8" />
          <rect x="86" y="34" width="220" height="232" fill="#FFFDF8" stroke="#181816" strokeWidth="2.5" />
          <rect x="334" y="34" width="220" height="232" fill="#FFFDF8" stroke="#181816" strokeWidth="2.5" />
          <line x1="112" y1="68" x2="246" y2="68" stroke="#181816" strokeWidth="2.5" />
          <line x1="112" y1="96" x2="274" y2="96" stroke="#181816" strokeOpacity="0.45" strokeWidth="2" />
          <line x1="112" y1="118" x2="260" y2="118" stroke="#B56E1D" strokeWidth="2.5" strokeDasharray="4 3" />
          <line x1="112" y1="142" x2="250" y2="142" stroke="#181816" strokeOpacity="0.45" strokeWidth="2" />
          <rect x="112" y="172" width="150" height="58" fill="#F8ECDA" stroke="#B56E1D" strokeWidth="1.75" />
          <text x="124" y="197" fill="#181816" fontSize="11" fontFamily="monospace">
            DRIFT DETECTED:
          </text>
          <text x="124" y="216" fill="#B56E1D" fontSize="11" fontFamily="monospace">
            PROP LEDGER MISMATCH
          </text>

          <line x1="360" y1="68" x2="504" y2="68" stroke="#0F5C5B" strokeWidth="2.5" />
          <line x1="360" y1="96" x2="522" y2="96" stroke="#181816" strokeWidth="2" />
          <line x1="360" y1="118" x2="510" y2="118" stroke="#0F5C5B" strokeWidth="2.5" />
          <line x1="360" y1="142" x2="495" y2="142" stroke="#181816" strokeWidth="2" />
          <rect x="360" y="172" width="166" height="58" fill="#E3F0EE" stroke="#0F5C5B" strokeWidth="1.75" />
          <text x="372" y="197" fill="#0F5C5B" fontSize="11" fontFamily="monospace">
            STATE CHECKED:
          </text>
          <text x="372" y="216" fill="#181816" fontSize="11" fontFamily="monospace">
            SCENE 06 -&gt; 07 SYNCED
          </text>
        </svg>
      )}

      {kind === "ocean-floats" && (
        <svg viewBox="0 0 640 300" className="h-full w-full" fill="none">
          <rect width="640" height="300" fill="#E3F0EE" />
          <path
            d="M0 95C80 78 140 112 220 95C300 78 360 112 440 95C520 78 580 105 640 95"
            stroke="#0F5C5B"
            strokeWidth="2.5"
          />
          <path
            d="M0 148C95 130 175 166 265 148C355 130 435 166 525 148C575 138 610 145 640 148"
            stroke="#0F5C5B"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <path
            d="M0 212C110 198 180 232 290 212C400 192 490 228 640 206"
            stroke="#181816"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
          <rect x="134" y="64" width="22" height="58" rx="11" fill="#FFFDF8" stroke="#181816" strokeWidth="2.2" />
          <line x1="145" y1="42" x2="145" y2="64" stroke="#181816" strokeWidth="2" />
          <circle cx="145" cy="40" r="4" fill="#B56E1D" stroke="#181816" strokeWidth="1.5" />
          <line x1="145" y1="122" x2="145" y2="236" stroke="#0F5C5B" strokeWidth="2" strokeDasharray="4 4" />

          <rect x="334" y="118" width="22" height="58" rx="11" fill="#FFFDF8" stroke="#181816" strokeWidth="2.2" />
          <line x1="345" y1="96" x2="345" y2="118" stroke="#181816" strokeWidth="2" />
          <circle cx="345" cy="94" r="4" fill="#0F5C5B" stroke="#181816" strokeWidth="1.5" />

          <rect x="444" y="54" width="154" height="72" fill="#FFFDF8" stroke="#181816" strokeWidth="2" />
          <text x="458" y="80" fill="#0F5C5B" fontSize="11" fontFamily="monospace">
            ARGO FLOAT QUERY
          </text>
          <text x="458" y="100" fill="#181816" fontSize="11" fontFamily="monospace">
            0-200 dbar · PSU
          </text>
        </svg>
      )}

      {kind === "momentum-grid" && (
        <svg viewBox="0 0 640 300" className="h-full w-full" fill="none">
          <rect width="640" height="300" fill="#FBF7EE" />
          <rect x="64" y="44" width="512" height="212" fill="#FFFDF8" stroke="#181816" strokeWidth="2.5" />
          <rect x="92" y="72" width="144" height="84" fill="#E3F0EE" stroke="#181816" strokeWidth="2" />
          <rect x="248" y="72" width="144" height="84" fill="#F8ECDA" stroke="#181816" strokeWidth="2" />
          <rect x="404" y="72" width="144" height="84" fill="#FFFDF8" stroke="#181816" strokeWidth="2" />
          <path d="M112 132L144 108L172 118L216 88" stroke="#0F5C5B" strokeWidth="3" />
          <rect x="272" y="114" width="22" height="24" fill="#B56E1D" stroke="#181816" strokeWidth="1.5" />
          <rect x="304" y="100" width="22" height="38" fill="#0F5C5B" stroke="#181816" strokeWidth="1.5" />
          <rect x="336" y="88" width="22" height="50" fill="#181816" />
          <circle cx="476" cy="114" r="24" stroke="#0F5C5B" strokeWidth="6" />
          <rect x="92" y="176" width="456" height="52" fill="#F2E9D8" stroke="#181816" strokeWidth="2" />
          <text x="112" y="207" fill="#181816" fontSize="12" fontFamily="monospace">
            WEEKLY SUSTAINABILITY LEDGER · HABIT &amp; COMMUNITY OVERVIEW
          </text>
        </svg>
      )}

      {kind === "beverage-study" && (
        <svg viewBox="0 0 640 300" className="h-full w-full" fill="none">
          <rect width="640" height="300" fill="#F2E9D8" />
          <rect x="116" y="42" width="408" height="216" fill="#FFFDF8" stroke="#181816" strokeWidth="2.5" />
          <path d="M146 82H494M146 218H494M320 82V218" stroke="#181816" strokeOpacity=".25" />
          <ellipse cx="228" cy="187" rx="67" ry="12" fill="#E3F0EE" stroke="#181816" strokeWidth="2.5" />
          <path d="M269 132H281C304 132 301 163 274 163H264" stroke="#181816" strokeWidth="2.5" />
          <path d="M180 126H276L267 167C265 180 253 187 228 187C203 187 191 180 189 167Z" fill="#0F5C5B" stroke="#181816" strokeWidth="2.5" />
          <ellipse cx="228" cy="126" rx="48" ry="11" fill="#B56E1D" stroke="#181816" strokeWidth="2.5" />
          <path d="M349 115H479M349 145H479M349 175H479" stroke="#181816" strokeOpacity=".35" strokeWidth="2" />
          <path d="M349 115H439M349 145H405M349 175H458" stroke="#0F5C5B" strokeWidth="5" />
          <path d="M220 105C212 96 229 94 222 86M239 105C231 96 248 94 241 86" stroke="#B56E1D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      {kind === "morrow-cafe" && (
        <svg viewBox="0 0 640 300" className="h-full w-full" fill="none">
          <rect width="640" height="300" fill="#F8ECDA" />
          <rect x="176" y="68" width="288" height="176" fill="#FFFDF8" stroke="#181816" strokeWidth="2.5" />
          <path d="M164 98H476L460 132H180L164 98Z" fill="#0F5C5B" stroke="#181816" strokeWidth="2.5" />
          <path d="M214 98L222 132M270 98L274 132M320 98V132M370 98L366 132M426 98L418 132" stroke="#FFFDF8" strokeWidth="4" />
          <rect x="210" y="152" width="112" height="62" fill="#E3F0EE" stroke="#181816" strokeWidth="2" />
          <rect x="352" y="152" width="76" height="92" fill="#F2E9D8" stroke="#181816" strokeWidth="2" />
          <circle cx="412" cy="198" r="4" fill="#181816" />
          <rect x="240" y="42" width="160" height="26" fill="#FFFDF8" stroke="#181816" strokeWidth="2" />
          <text x="320" y="59" textAnchor="middle" fill="#0F5C5B" fontSize="11" fontFamily="monospace">
            MORROW &amp; MINT CAFÉ
          </text>
        </svg>
      )}
    </div>
  );
}

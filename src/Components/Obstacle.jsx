function StoneSvg({ variant = "small" }) {
  const h = variant === "big" ? 36 : variant === "group" ? 32 : 28;
  const w = variant === "group" ? 44 : variant === "big" ? 32 : 24;
  const stoneColor = "#64748b";
  const darkColor = "#475569";
  const lightColor = "#94a3b8";
  const shadowColor = "#0f172a";

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      {/* Main stone body - irregular shape */}
      <path 
        d={`M ${w/2 - 6} ${h} 
           Q ${w/2 - 8} ${h - 4}, ${w/2 - 6} ${h - 8}
           Q ${w/2 - 4} ${h - 12}, ${w/2} ${h - 14}
           Q ${w/2 + 4} ${h - 12}, ${w/2 + 6} ${h - 8}
           Q ${w/2 + 8} ${h - 4}, ${w/2 + 6} ${h}
           Z`}
        fill={stoneColor}
      />
      
      {/* Highlight */}
      <ellipse cx={w/2 - 2} cy={h - 10} rx="4" ry="3" fill={lightColor} opacity="0.5" />
      
      {/* Texture lines */}
      <line x1={w/2 - 4} y1={h - 6} x2={w/2 + 4} y2={h - 8} stroke={darkColor} strokeWidth="0.8" opacity="0.4" />
      <line x1={w/2 - 3} y1={h - 4} x2={w/2 + 3} y2={h - 6} stroke={darkColor} strokeWidth="0.8" opacity="0.4" />
      
      {/* Cracks/details */}
      <path d={`M ${w/2 - 2} ${h - 12} L ${w/2} ${h - 10} L ${w/2 + 1} ${h - 8}`} 
            stroke={darkColor} strokeWidth="0.6" fill="none" opacity="0.5" />
      
      {/* Group variant - additional smaller stone */}
      {variant === "group" ? (
        <>
          <path 
            d={`M 28 ${h} 
               Q 26 ${h - 3}, 28 ${h - 6}
               Q 30 ${h - 9}, 32 ${h - 10}
               Q 34 ${h - 9}, 36 ${h - 6}
               Q 38 ${h - 3}, 36 ${h}
               Z`}
            fill={stoneColor}
            opacity="0.9"
          />
          <ellipse cx="32" cy={h - 7} rx="3" ry="2" fill={lightColor} opacity="0.4" />
        </>
      ) : null}
      
      {/* Big variant - more details */}
      {variant === "big" ? (
        <>
          <path d={`M ${w/2 - 3} ${h - 16} L ${w/2 + 1} ${h - 14} L ${w/2 + 2} ${h - 12}`} 
                stroke={darkColor} strokeWidth="0.6" fill="none" opacity="0.5" />
          <circle cx={w/2 - 4} cy={h - 6} r="1" fill={darkColor} opacity="0.6" />
          <circle cx={w/2 + 4} cy={h - 8} r="1" fill={darkColor} opacity="0.6" />
        </>
      ) : null}
      
      {/* Shadow at base */}
      <ellipse cx={w/2} cy={h - 1} rx={w/2 - 2} ry="2" fill={shadowColor} opacity="0.4" />
    </svg>
  );
}

function BeetleSvg({ frame = 0 }) {
  const legOffset = frame === 0 ? 0 : 2;
  const bodyColor = "#1e293b";
  const shellColor = "#0f172a";
  const highlightColor = "#334155";
  const legColor = "#475569";

  return (
    <svg width="56" height="40" viewBox="0 0 56 40" aria-hidden="true">
      {/* Body/Shell - rounded beetle shape - bigger */}
      <ellipse cx="28" cy="20" rx="20" ry="14" fill={shellColor} />
      <ellipse cx="28" cy="19" rx="18" ry="13" fill={bodyColor} />
      
      {/* Shell segments */}
      <line x1="28" y1="8" x2="28" y2="32" stroke={highlightColor} strokeWidth="1.5" opacity="0.4" />
      <ellipse cx="28" cy="14" rx="12" ry="8" fill={highlightColor} opacity="0.3" />
      
      {/* Head */}
      <ellipse cx="40" cy="20" rx="8" ry="7" fill={shellColor} />
      <ellipse cx="40" cy="19.5" rx="7" ry="6" fill={bodyColor} />
      
      {/* Antennae */}
      <line x1="42" y1="14" x2="45" y2="11" stroke={legColor} strokeWidth="2" strokeLinecap="round" />
      <line x1="45" y1="14" x2="48" y2="11" stroke={legColor} strokeWidth="2" strokeLinecap="round" />
      <circle cx="45" cy="11" r="2" fill={legColor} />
      <circle cx="48" cy="11" r="2" fill={legColor} />
      
      {/* Eyes */}
      <circle cx="38" cy="17" r="3" fill="#0b1020" />
      <circle cx="43" cy="17" r="3" fill="#0b1020" />
      <circle cx="38" cy="17" r="1.5" fill="#ffffff" opacity="0.4" />
      <circle cx="43" cy="17" r="1.5" fill="#ffffff" opacity="0.4" />
      
      {/* Legs - 6 legs like an insect - only bottom legs */}
      {/* Front legs */}
      <line x1="34" y1={24 + legOffset} x2="38" y2={32 + legOffset} 
            stroke={legColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="32" y1={26 + legOffset} x2="36" y2={34 + legOffset} 
            stroke={legColor} strokeWidth="2.5" strokeLinecap="round" />
      
      {/* Middle legs */}
      <line x1="26" y1={26 + (2 - legOffset)} x2="30" y2={34 + (2 - legOffset)} 
            stroke={legColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="24" y1={28 + (2 - legOffset)} x2="28" y2={36 + (2 - legOffset)} 
            stroke={legColor} strokeWidth="2.5" strokeLinecap="round" />
      
      {/* Back legs */}
      <line x1="14" y1={26 + legOffset} x2="18" y2={34 + legOffset} 
            stroke={legColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="12" y1={28 + legOffset} x2="16" y2={36 + legOffset} 
            stroke={legColor} strokeWidth="2.5" strokeLinecap="round" />
      
      {/* Shell pattern/details */}
      <circle cx="24" cy="17" r="2" fill={highlightColor} opacity="0.5" />
      <circle cx="30" cy="20" r="2" fill={highlightColor} opacity="0.5" />
      <circle cx="28" cy="23" r="2" fill={highlightColor} opacity="0.5" />
    </svg>
  );
}

export default function Obstacle({ obstacle, frame }) {
  const { x, y, w, h, kind, variant } = obstacle;
  return (
    <div
      className={`obstacle ${kind}`}
      style={{
        left: `${x}px`,
        bottom: `${y}px`,
        width: `${w}px`,
        height: `${h}px`,
      }}
    >
      {kind === "beetle" ? <BeetleSvg frame={frame} /> : <StoneSvg variant={variant} />}
    </div>
  );
}



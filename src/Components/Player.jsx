function AntSvg({ color, frame = 0, pose = "run" }) {
  // Detailed ant sprite with 6 legs, antennae, segmented body
  const legOffset = pose === "run" ? (frame === 0 ? 0 : 3) : 1;
  const headTilt = pose === "dead" ? -8 : 0;
  const bodyColor = color || "#1f2937";
  const darkColor = "#0f172a";
  const lightColor = "#374151";
  const antennaOffset = pose === "run" ? (frame === 0 ? 0 : 1) : 0;

  return (
    <svg width="40" height="32" viewBox="0 0 40 32" aria-hidden="true">
      {/* Antennae */}
      <line 
        x1="32" 
        y1={12 - antennaOffset} 
        x2="36" 
        y2={8 - antennaOffset} 
        stroke={darkColor} 
        strokeWidth="1.5" 
        strokeLinecap="round"
      />
      <line 
        x1="34" 
        y1={12 - antennaOffset} 
        x2="38" 
        y2={8 - antennaOffset} 
        stroke={darkColor} 
        strokeWidth="1.5" 
        strokeLinecap="round"
      />
      <circle cx="36" cy={8 - antennaOffset} r="1.5" fill={darkColor} />
      <circle cx="38" cy={8 - antennaOffset} r="1.5" fill={darkColor} />
      
      {/* Head */}
      <g transform={`translate(28, 14) rotate(${headTilt})`}>
        <ellipse cx="0" cy="0" rx="6" ry="5" fill={bodyColor} />
        <ellipse cx="0" cy="1" rx="5" ry="4" fill={lightColor} opacity="0.6" />
        
        {/* Compound eyes */}
        <ellipse cx="-2" cy="-1" rx="2.5" ry="2" fill="#0b1020" opacity="0.8" />
        <ellipse cx="2" cy="-1" rx="2.5" ry="2" fill="#0b1020" opacity="0.8" />
        <circle cx="-2" cy="-1" r="1" fill="#ffffff" opacity="0.3" />
        <circle cx="2" cy="-1" r="1" fill="#ffffff" opacity="0.3" />
        
        {/* Mandibles */}
        <path d="M -4 2 L -2 4 L -3 3 Z" fill={darkColor} />
        <path d="M 4 2 L 2 4 L 3 3 Z" fill={darkColor} />
      </g>
      
      {/* Thorax (middle segment) */}
      <ellipse cx="18" cy="16" rx="7" ry="6" fill={bodyColor} />
      <ellipse cx="18" cy="17" rx="6" ry="5" fill={lightColor} opacity="0.5" />
      
      {/* Abdomen (rear segment) */}
      <ellipse cx="8" cy="16" rx="8" ry="7" fill={bodyColor} />
      <ellipse cx="8" cy="17" rx="7" ry="6" fill={lightColor} opacity="0.5" />
      
      {/* Segments detail */}
      <line x1="12" y1="14" x2="12" y2="18" stroke={darkColor} strokeWidth="0.8" opacity="0.4" />
      <line x1="22" y1="14" x2="22" y2="18" stroke={darkColor} strokeWidth="0.8" opacity="0.4" />
      
      {/* Front legs (left side) */}
      <line 
        x1="24" 
        y1={18 + legOffset} 
        x2="28" 
        y2={24 + legOffset} 
        stroke={darkColor} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <line 
        x1="22" 
        y1={20 + legOffset} 
        x2="26" 
        y2={26 + legOffset} 
        stroke={darkColor} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      
      {/* Middle legs (left side) */}
      <line 
        x1="16" 
        y1={20 + (2 - legOffset)} 
        x2="20" 
        y2={26 + (2 - legOffset)} 
        stroke={darkColor} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <line 
        x1="14" 
        y1={22 + (2 - legOffset)} 
        x2="18" 
        y2={28 + (2 - legOffset)} 
        stroke={darkColor} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      
      {/* Back legs (left side) */}
      <line 
        x1="6" 
        y1={20 + legOffset} 
        x2="10" 
        y2={26 + legOffset} 
        stroke={darkColor} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <line 
        x1="4" 
        y1={22 + legOffset} 
        x2="8" 
        y2={28 + legOffset} 
        stroke={darkColor} 
        strokeWidth="2" 
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Player({ y, color, frame, pose }) {
  return (
    <div className={`player ${pose}`} style={{ bottom: `${y}px` }}>
      <AntSvg color={color} frame={frame} pose={pose} />
    </div>
  );
}



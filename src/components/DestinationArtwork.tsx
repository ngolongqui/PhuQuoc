interface DestinationArtworkProps {
  variant: 'dinh_cau' | 'vinwonders' | 'pepper_prison';
}

export function DestinationArtwork({ variant }: DestinationArtworkProps) {
  if (variant === 'dinh_cau') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full block"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="dc-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#163858" />
            <stop offset="55%" stopColor="#D96B43" />
            <stop offset="100%" stopColor="#F2B279" />
          </linearGradient>
          <linearGradient id="dc-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C3552" />
            <stop offset="100%" stopColor="#061D30" />
          </linearGradient>
        </defs>
        <rect width="400" height="205" fill="url(#dc-sky)" />
        <circle cx="200" cy="148" r="38" fill="#FFE6C2" opacity="0.92" />
        <rect y="185" width="400" height="115" fill="url(#dc-sea)" />
        {/* Sun reflection */}
        <path d="M168 188 h64 M176 198 h48 M184 209 h32 M189 221 h22 M194 234 h12" stroke="#F8D29D" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
        {/* Headland rock & Dinh Cau shrine silhouette */}
        <path d="M0 245 Q65 205 125 190 Q168 180 205 196 Q240 212 285 215 L285 300 L0 300 Z" fill="#0A1E30" />
        <path d="M112 194 L112 162 L144 162 L144 190 Z" fill="#0F2A42" />
        <path d="M104 162 L128 144 L152 162 Z" fill="#0A1E30" />
        {/* Small lighthouse */}
        <rect x="218" y="138" width="14" height="60" fill="#F8FAFC" opacity="0.9" />
        <polygon points="214,138 225,126 236,138" fill="#D94E28" />
        <circle cx="225" cy="134" r="3" fill="#FFE6A8" />
        {/* Subtle night market lanterns across shore */}
        <circle cx="42" cy="242" r="2.5" fill="#F5B86E" opacity="0.8" />
        <circle cx="58" cy="238" r="2.5" fill="#F28F5E" opacity="0.8" />
        <circle cx="76" cy="244" r="2.5" fill="#FFE0A3" opacity="0.8" />
      </svg>
    );
  }

  if (variant === 'vinwonders') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full block"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="vw-sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0C2D48" />
            <stop offset="60%" stopColor="#0D6E6E" />
            <stop offset="100%" stopColor="#5FB3A2" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#vw-sky)" />
        {/* Stylized sea curves */}
        <path d="M0 215 Q100 198 200 215 T400 212 L400 300 L0 300 Z" fill="#093B47" opacity="0.85" />
        <path d="M0 245 Q120 232 240 248 T400 242 L400 300 L0 300 Z" fill="#072536" />
        {/* Ferris wheel */}
        <g stroke="#F8FAFC" strokeWidth="1.5" fill="none" opacity="0.72">
          <circle cx="105" cy="148" r="42" />
          <circle cx="105" cy="148" r="32" opacity="0.5" />
          <line x1="105" y1="106" x2="105" y2="190" />
          <line x1="63" y1="148" x2="147" y2="148" />
          <line x1="75" y1="118" x2="135" y2="178" />
          <line x1="135" y1="118" x2="75" y2="178" />
          <path d="M88 214 L105 148 L122 214" strokeWidth="2.5" />
        </g>
        {/* Turtle aquarium dome silhouette */}
        <path d="M180 212 Q245 128 315 212 Z" fill="#E6F4F1" opacity="0.92" />
        <path d="M196 212 Q245 152 299 212 Z" fill="#145869" opacity="0.55" />
        <path d="M220 212 Q245 176 274 212" stroke="#F8FAFC" strokeWidth="1.5" fill="none" opacity="0.8" />
        <path d="M312 198 Q340 190 356 208 Q336 216 312 212 Z" fill="#D5ECE8" opacity="0.9" />
        {/* Soft architectural clouds */}
        <path d="M40 72 Q65 55 95 72 Q115 62 135 76 H40 Z" fill="#FFFFFF" opacity="0.16" />
        <path d="M265 62 Q295 45 330 62 Q350 52 372 66 H265 Z" fill="#FFFFFF" opacity="0.18" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full block"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="pp-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B3A35" />
          <stop offset="65%" stopColor="#265143" />
          <stop offset="100%" stopColor="#122B26" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#pp-bg)" />
      {/* Rolling green hills of Phu Quoc */}
      <path d="M0 190 Q110 140 230 180 T400 160 L400 300 L0 300 Z" fill="#17382F" />
      <path d="M0 225 Q130 188 260 220 T400 205 L400 300 L0 300 Z" fill="#102922" />
      {/* Sun arc */}
      <circle cx="310" cy="86" r="30" fill="#E8C28A" opacity="0.28" />
      {/* Stylized pepper vine rows */}
      {[75, 130, 185, 240, 295].map((x, idx) => {
        const h = idx % 2 === 0 ? 112 : 98;
        return (
          <g key={x} transform={`translate(${x}, ${248 - h})`}>
            <rect x="10" y="0" width="8" height={h} rx="4" fill="#3B6E52" />
            <circle cx="6" cy="24" r="5" fill="#4E8A67" />
            <circle cx="22" cy="34" r="5" fill="#4E8A67" />
            <circle cx="5" cy="52" r="5" fill="#4E8A67" />
            <circle cx="23" cy="64" r="5" fill="#4E8A67" />
            {/* Red ripe Phu Quoc peppercorns */}
            <circle cx="14" cy="20" r="2.2" fill="#D94E28" />
            <circle cx="10" cy="40" r="2.2" fill="#D94E28" />
            <circle cx="18" cy="50" r="2.2" fill="#E5984B" />
            <circle cx="12" cy="70" r="2.2" fill="#D94E28" />
          </g>
        );
      })}
      {/* Subtle heritage frame lines */}
      <rect x="18" y="18" width="364" height="264" fill="none" stroke="#E8C28A" strokeWidth="1" opacity="0.2" />
    </svg>
  );
}

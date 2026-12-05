// Define los símbolos SVG (pino y acebo) una sola vez; se reutilizan con <use>.
export function SvgDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <symbol id="tree" viewBox="0 0 160 220">
          <rect x="72" y="196" width="16" height="22" fill="#5a3a22" />
          <path d="M80 40 L122 100 L108 98 L142 152 L124 150 L156 200 L4 200 L36 150 L18 152 L52 98 L38 100 Z" fill="#355a30" />
          <path d="M80 40 L108 100 L96 98 L124 150 L110 148 L136 196 L24 196 L50 148 L36 150 L64 98 L52 100 Z" fill="#46703c" opacity=".75" />
          <path d="M30 168 Q80 186 130 164 M42 128 Q80 144 118 124 M56 88 Q80 98 104 84" stroke="#f7efe6" strokeWidth="2.4" fill="none" strokeDasharray="1 5" strokeLinecap="round" />
          <g fill="#f7efe6">
            <circle cx="50" cy="176" r="5" />
            <circle cx="112" cy="172" r="5" />
            <circle cx="66" cy="132" r="4.5" />
            <circle cx="96" cy="108" r="4" />
            <circle cx="84" cy="188" r="4" />
          </g>
          <g fill="#6b1620">
            {[[80, 66], [60, 112], [104, 140], [44, 150], [122, 186]].map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <path d={`M${x} ${y} l-9 -5 v10z M${x} ${y} l9 -5 v10z`} />
                <circle cx={x} cy={y} r="2.5" />
              </g>
            ))}
          </g>
          <path d="M80 6 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="#d9b36a" stroke="#a8782b" strokeWidth="1.5" strokeLinejoin="round" />
        </symbol>

        <symbol id="holly" viewBox="0 0 80 40">
          <path d="M40 22 Q26 2 8 14 Q20 30 40 22Z M40 22 Q54 2 72 14 Q60 30 40 22Z" fill="#3f6a3a" stroke="#2c4a28" strokeWidth="1" />
          <path d="M40 22 Q24 30 14 36 M40 22 Q56 30 66 36" stroke="#2c4a28" fill="none" />
          <g fill="#b3261e">
            <circle cx="36" cy="25" r="5" />
            <circle cx="45" cy="26" r="5" />
            <circle cx="40" cy="19" r="5" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}

export function Tree({ className = "" }) {
  return (
    <svg className={`pointer-events-none absolute drop-shadow-[0_4px_5px_rgba(0,0,0,.25)] ${className}`}>
      <use href="#tree" />
    </svg>
  );
}

export function Holly() {
  return (
    <div className="mx-auto mb-3.5 flex justify-center gap-1.5">
      <svg className="h-8 w-16"><use href="#holly" /></svg>
      <svg className="h-10 w-20"><use href="#holly" /></svg>
      <svg className="h-8 w-16"><use href="#holly" /></svg>
    </div>
  );
}

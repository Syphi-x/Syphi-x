import { useEffect, useState } from "react";

// 16 de diciembre de 2026, 15:00 (hora local del dispositivo)
const TARGET = new Date(2026, 11, 16, 15, 0, 0).getTime();
const pad = (n) => String(n).padStart(2, "0");

function useRemaining() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const s = Math.floor(Math.max(0, TARGET - now) / 1000);
  return {
    días: Math.floor(s / 86400),
    hrs: Math.floor((s % 86400) / 3600),
    min: Math.floor((s % 3600) / 60),
    seg: s % 60,
  };
}

export default function Countdown() {
  const r = useRemaining();
  return (
    <section
      className="flex justify-center gap-[30px] bg-deep px-2.5 py-9 text-cream"
      aria-label="Cuenta regresiva"
    >
      {Object.entries(r).map(([label, value]) => (
        <div key={label} className="text-center font-vibes">
          <b className="block text-[46px] font-normal leading-none">{pad(value)}</b>
          <span className="text-xl opacity-80">{label}</span>
        </div>
      ))}
    </section>
  );
}

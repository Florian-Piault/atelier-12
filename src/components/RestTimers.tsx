import { useEffect, useState } from "react";
import { Play, Timer, X } from "lucide-react";
import { repos } from "../programme.json";

const options = [
  { label: "Entre exercices", range: repos.entre_exercices_s },
  { label: "Entre tours", range: repos.entre_tours_s },
];

export function RestTimers() {
  const [seconds, setSeconds] = useState(options.map(({ range }) => range[0]));
  const [active, setActive] = useState<{ index: number; end: number; duration: number } | null>(null);
  const [left, setLeft] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!active) return;
    function tick() {
      const remaining = Math.max(0, active!.end - Date.now());
      setLeft(remaining);
      if (!remaining) {
        setActive(null);
        setMessage("Repos terminé.");
      }
    }
    const interval = window.setInterval(tick, 100);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [active]);

  function start(index: number) {
    const duration = seconds[index] * 1000;
    setLeft(duration);
    setActive({ index, end: Date.now() + duration, duration });
    setMessage(`Repos lancé : ${options[index].label.toLowerCase()}, ${seconds[index]} secondes.`);
  }
  const s = Math.ceil(left / 1000);
  return (
    <section className="rest">
      <Timer aria-hidden="true" />
      <h3>Temps de repos</h3>
      {options.map(({ label, range: [min, max] }, i) => (
        <div className="mt-3" key={label}>
          <label htmlFor={`rest-${i}`} className="block text-sm font-semibold">{label}</label>
          <div className="mt-1 flex flex-wrap gap-2">
            <select id={`rest-${i}`} className="rounded-md border px-2 py-2" value={seconds[i]} onChange={e => setSeconds(seconds.map((v, n) => n === i ? Number(e.target.value) : v))}>
              {[min, (min + max) / 2, max].map(n => <option key={n} value={n}>{n} s</option>)}
            </select>
            <button type="button" className="flex items-center gap-2 rounded-md bg-[#203b30] px-3 py-2 text-sm text-white" onClick={() => start(i)} aria-label={`Lancer le repos ${label.toLowerCase()}`}><Play size={15} /> Lancer</button>
          </div>
        </div>
      ))}
      <p>Pas de pause entre répétitions, entre côtés ou lors d’un enchaînement indiqué.</p>
      <span role="status" className="sr-only">{message}</span>
      {active && <div className="fixed inset-x-3 z-50 mx-auto flex w-fit max-w-full items-center gap-3 rounded-xl bg-[#162e26] px-5 py-3 text-white shadow-xl" style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
        <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" fill="none" strokeWidth="3">
          <circle cx="18" cy="18" r="15" stroke="#526a5c" />
          <circle cx="18" cy="18" r="15" stroke="#cef587" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - Math.min(1, left / active.duration)} transform="rotate(-90 18 18)" />
        </svg>
        <span className="text-sm">Repos · {options[active.index].label.toLowerCase()}</span>
        <strong role="timer" className="text-xl tabular-nums">{Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')}</strong>
        <button type="button" aria-label="Annuler le minuteur" title="Annuler le minuteur"
          className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-white/10"
          onClick={() => { setActive(null); setMessage("Minuteur annulé."); }}>
          <X size={18} aria-hidden="true" />
        </button>
      </div>}
    </section>
  );
}

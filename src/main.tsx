import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Dumbbell,
  Timer,
  Repeat2,
  Play,
  Film,
  Sun,
  Moon,
} from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./components/ui/accordion";
import { sessions } from "./data";
import { RestTimers } from "./components/RestTimers";
import "./style.css";

const titles = { A: "Jambes et dos", B: "Pecs, épaules, bras, gainage" };
const ids = ["A", "B"] as const;
const days = [
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
  "Dimanche",
];
function App() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try { localStorage.setItem("atelier-12.theme", theme); } catch { /* Storage may be disabled. */ }
  }
  const [id, select] = useState<"A" | "B">("A");
  return (
    <>
      <header>
        <div className="bar">
          <span className="brand">
            <Dumbbell aria-hidden="true" /> Atelier 12
          </span>
          <nav>
            <a href="#seances">Séances</a>
            <a href="#planning">Planning</a>
            <button type="button" className="grid size-10 place-items-center rounded-full border" aria-label="Mode sombre" aria-pressed={dark} title={dark ? "Passer au mode clair" : "Passer au mode sombre"} onClick={toggleTheme}>
              {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
          </nav>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="label">CARNET D’ENTRAÎNEMENT / 01</p>
            <h1>
              Haltères <em>12 kg</em>
              <br />
              en télétravail.
            </h1>
            <p>
              Une paire d’haltères, deux séances à alterner dans la semaine.
            </p>
          </div>
          <div className="plate" aria-hidden="true">
            <div className="weight">
              12<small>KG</small>
            </div>
          </div>
        </section>
        <div className="layout">
          <section id="seances">
            <p className="label">01 / ENTRAÎNEMENT</p>
            <h2>Les séances</h2>
            <div className="switch" aria-label="Choix de la séance">
              {ids.map((k) => (
                <button
                  key={k}
                  aria-pressed={id === k}
                  onClick={() => select(k)}
                >
                  Séance {k}
                </button>
              ))}
            </div>
            <h3 className="title">{titles[id]}</h3>
            <div className="meta">
              <span>
                <Repeat2 />3 tours
              </span>
              <span>
                <Timer />
                20–25 min prévues
              </span>
              <span>{sessions[id].length} exercices</span>
            </div>
            <Accordion
              key={id}
              type="single"
              collapsible
              defaultValue={sessions[id][0].id}
            >
              {sessions[id].map((e, i) => (
                <AccordionItem key={e.id} value={e.id}>
                  <AccordionTrigger>
                    <span className="exercise">
                      <b className="num">{String(i + 1).padStart(2, "0")}</b>
                      <span>
                        <strong>{e.name}</strong>
                        <small>{e.reps}</small>
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="detail">
                      <p>
                        <b>{e.primary}</b> · {e.secondary.join(", ")}
                      </p>
                      <figure className="my-3">
                        <img
                          src={e.gif.replace("github.com/", "raw.githubusercontent.com/").replace("/blob/", "/")}
                          alt={`Démonstration : ${e.name}`}
                          width={180}
                          height={180}
                          loading="lazy"
                          decoding="async"
                        />
                        <figcaption className="text-xs">© <a href="https://gymvisual.com/">Gym visual</a></figcaption>
                      </figure>
                      <ol>
                        {e.steps.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ol>
                      {e.chain && (
                        <p className="chain">
                          Sans pause →{" "}
                          {sessions[id].find((x) => x.id === e.chain)?.name}
                        </p>
                      )}
                      <div className="links">
                        <a href={e.gif} target="_blank" rel="noreferrer">
                          <Film />
                          Animation <ArrowUpRight />
                        </a>
                        <a href={e.youtube} target="_blank" rel="noreferrer">
                          <Play />
                          YouTube <ArrowUpRight />
                        </a>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
          <aside>
            <section id="planning">
              <p className="label">02 / PLANNING</p>
              <h2>Semaine type</h2>
              <ul>
                {days.map((day, i) => (
                  <li key={day}>
                    <span>{day}</span>
                    {i < 5 ? (
                      <a
                        aria-label={`${day} : ouvrir la séance ${ids[i % 2]}`}
                        href="#seances"
                        onClick={() => select(ids[i % 2])}
                      >
                        Séance {ids[i % 2]} ↗
                      </a>
                    ) : (
                      <small>
                        {i === 5 ? "Pauses actives ou marche" : "Repos"}
                      </small>
                    )}
                  </li>
                ))}
              </ul>
            </section>
            <RestTimers />
          </aside>
        </div>
      </main>
      <footer>
        <span>Atelier 12</span>
        <p>
          Consignes adaptées de{" "}
          <a href="https://github.com/hasaneyldrm/exercises-dataset">
            Hasan Emir Yıldırım
          </a>{" "}
          (<a href="./licences/dataset.txt">MIT</a>). Animations : ©{" "}
          <a href="https://gymvisual.com/">Gym visual</a>.
        </p>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

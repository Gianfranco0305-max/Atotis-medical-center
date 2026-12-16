import { useState, useRef, forwardRef, useImperativeHandle } from "react";
import {
  Search,
  X,
  ArrowUpRight,
  Plus,
  Minus,
  ArrowRight,
  CalendarDays,
  Smile,
  HeartPulse,
  Sparkles,
} from "lucide-react";
import { services, teams, type Book } from "./common";
const aliases: Record<string, string> = {
  "Igiene e prevenzione": "pulizia denti tartaro igienista prima visita",
  Conservativa: "carie otturazione",
  Endodonzia: "devitalizzazione",
  Implantologia: "impianti denti mancanti",
  Parodontologia: "gengive",
  Gnatologia: "bruxismo bite",
  Ortodonzia: "apparecchio",
  "Ortodonzia invisibile": "allineatori mascherine",
  "Protesi fissa": "corone ponti",
  "Protesi mobile": "dentiera",
  "Odontoiatria estetica": "faccette sorriso",
  Pedodonzia: "bambini kids",
  "Chirurgia generale": "chirurgo",
  Oncologia: "oncologo",
  Fisioterapia: "riabilitazione fisioterapista",
  Psicoterapia: "psicologo psicoterapeuta",
  Logopedia: "linguaggio logopedista",
  Nutrizione: "alimentazione dieta nutrizionista",
};
function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}
function matches(text: string, query: string) {
  const value = normalize(text);
  return normalize(query)
    .split(/\s+/)
    .every((word) => value.includes(word));
}
function Finder({
  label,
  value,
  update,
}: {
  label: string;
  value: string;
  update: (q: string) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <label className="search">
      <Search size={20} />
      <input
        ref={ref}
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(e) => update(e.target.value)}
      />
      {value && (
        <button
          type="button"
          aria-label="Cancella ricerca"
          onClick={() => {
            update("");
            ref.current?.focus();
          }}
        >
          <X size={18} />
        </button>
      )}
    </label>
  );
}
function Filters({
  options,
  value,
  update,
}: {
  options: string[];
  value: string;
  update: (s: string) => void;
}) {
  return (
    <div className="filters">
      {options.map((item) => (
        <button
          key={item}
          aria-pressed={item === value}
          onClick={() => update(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
export type CatalogueHandle = {
  show: (area?: string, focusSearch?: boolean) => void;
};
export const Catalogue = forwardRef<CatalogueHandle, { book: Book }>(
  function Catalogue({ book }, ref) {
    const [area, select] = useState("Tutte"),
      [query, setQuery] = useState(""),
      [expanded, expand] = useState("");
    const panel = useRef<HTMLElement>(null);
    function change(next: string) {
      select(next);
      setQuery("");
      expand("");
    }
    function show(next = "Tutte", focusSearch = false) {
      change(next);
      const element = panel.current!;
      element.scrollIntoView({ behavior: focusSearch ? "instant" : "auto" });
      element
        .querySelector<HTMLElement>(focusSearch ? "input" : "h2")
        ?.focus({ preventScroll: true });
    }
    useImperativeHandle(ref, () => ({ show }));
    const results = services.filter((s) => {
      if (area === "Kids") return s.name === "Pedodonzia";
      const extra = s.area === "Odontoiatria" ? "dentista denti" : "medico";
      return (
        (area === "Tutte" || area === s.area) &&
        matches(
          [s.name, s.area, s.desc, extra, aliases[s.name]].join(" "),
          query,
        )
      );
    });
    const gates = [
      {
        Icon: Smile,
        title: "Odontoiatria",
        text: "Cura e prevenzione",
        action: () => show("Odontoiatria"),
      },
      {
        Icon: HeartPulse,
        title: "Medicina",
        text: "Visite specialistiche",
        action: () => show("Medicina specialistica"),
      },
      {
        Icon: Sparkles,
        title: "ATOTIS Kids",
        text: "La prima visita",
        action: () => document.getElementById("kids")?.scrollIntoView(),
      },
      {
        Icon: CalendarDays,
        title: "Appuntamenti",
        text: "Parla con la segreteria",
        action: () => book(),
      },
    ];
    return (
      <>
        <div className="gateway shell">
          {gates.map(({ Icon, title, text, action }) => (
            <button className="gate" key={title} onClick={action}>
              <Icon size={28} />
              <span>
                {title}
                <small>{text}</small>
              </span>
              <ArrowUpRight size={17} />
            </button>
          ))}
        </div>
        <section id="prestazioni" className="section shell split" ref={panel}>
          <div className="lead">
            <div className="kicker">Le prestazioni</div>
            <h2 tabIndex={-1}>
              La salute, <em>su misura.</em>
            </h2>
            <p>
              Esplora le nostre aree di competenza e scopri come contattare il
              centro per informazioni.
            </p>
            <button className="link" onClick={() => book("Prima visita")}>
              Richiedi una prima visita <ArrowUpRight />
            </button>
          </div>
          <div>
            <div className="service-toolbar">
              <Finder
                label="Cerca prestazioni"
                value={query}
                update={(q) => {
                  setQuery(q);
                  select("Tutte");
                  expand("");
                }}
              />
              <Filters
                options={[
                  "Tutte",
                  "Odontoiatria",
                  "Medicina specialistica",
                  "Kids",
                ]}
                value={area}
                update={change}
              />
            </div>
            <p className="count" aria-live="polite">
              {results.length}{" "}
              {results.length === 1 ? "prestazione" : "prestazioni"}
            </p>
            {results.map((s) => {
              const open = expanded === s.name;
              return (
                <article className="service" key={s.name}>
                  <button
                    aria-expanded={open}
                    onClick={() => expand(open ? "" : s.name)}
                  >
                    <span className="number">
                      {String(services.indexOf(s) + 1).padStart(2, "0")}
                    </span>
                    <span>{s.name}</span>
                    {open ? <Minus size={20} /> : <Plus size={20} />}
                  </button>
                  {open && (
                    <div className="service-detail">
                      <small>{s.area}</small>
                      <p>{s.desc}</p>
                      <button className="link" onClick={() => book(s.name)}>
                        Informazioni e appuntamenti <ArrowUpRight />
                      </button>
                      {s.name === "Pedodonzia" && (
                        <a href="#kids" className="link">
                          ATOTIS Kids <ArrowRight />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
            {!results.length && (
              <div className="empty">
                Nessun risultato. Prova un altro termine o{" "}
                <button className="link" onClick={() => book()}>
                  contatta la segreteria
                </button>
                .
              </div>
            )}
          </div>
        </section>
      </>
    );
  },
);
export function Directory({ book }: { book: Book }) {
  const [area, setArea] = useState("Tutti"),
    [query, update] = useState("");
  const groups = teams as [string, [string, string][]][];
  const results = groups
    .flatMap(([group, people]) =>
      area === "Tutti" || area === group ? people : [],
    )
    .filter((pair) => matches(pair.join(" "), query));
  return (
    <section id="team" className="shell section split">
      <div className="lead">
        <div className="kicker">04 / Team</div>
        <h2>
          Le persone <em>prima di tutto.</em>
        </h2>
        <p>
          Competenze diverse, un obiettivo condiviso. Conosci i professionisti
          del centro.
        </p>
      </div>
      <div>
        <Finder
          label="Cerca per nome o competenza"
          value={query}
          update={update}
        />
        <div className="team-filters">
          <Filters
            options={["Tutti", ...groups.map((g) => g[0])]}
            value={area}
            update={setArea}
          />
        </div>
        <p className="count" aria-live="polite">
          {results.length}{" "}
          {results.length === 1 ? "professionista" : "professionisti"}
        </p>
        <div className="team-grid">
          {results.map(([name, role]) => (
            <article key={name}>
              <button
                onClick={() => book(name)}
                aria-label={"Contatta il centro per " + name}
              >
                <span className="monogram" aria-hidden="true">
                  {name
                    .replace(/^Dott\.(ssa)?\s*/, "")
                    .split(" ")
                    .slice(0, 2)
                    .map((s) => s[0])
                    .join("")}
                </span>
                <span>
                  {name}
                  <small>{role}</small>
                </span>
                <ArrowUpRight size={18} />
              </button>
            </article>
          ))}
        </div>
        {!results.length && (
          <p>
            Nessun professionista trovato.{" "}
            <button
              className="link"
              onClick={() => {
                update("");
                setArea("Tutti");
              }}
            >
              Mostra tutti
            </button>
          </p>
        )}
      </div>
    </section>
  );
}

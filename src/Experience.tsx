import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Search,
  MoveHorizontal,
} from "lucide-react";
import { asset } from "./common";

const pages = [
  [
    "Ascolto",
    "Prima di ogni cura,",
    "la persona.",
    "Ascoltare, comprendere e orientare. Scopri il centro a Isola del Gran Sasso d’Italia.",
    "Il nostro centro",
    "centro",
    "atotis-reception.webp",
  ],
  [
    "Tecnologia",
    "Vedere. Progettare.",
    "Realizzare.",
    "Dal laboratorio interno allo scanner intraorale, scopri le otto tecnologie del centro.",
    "Esplora le tecnologie",
    "tecnologie",
    "atotis-studio-1000.webp",
  ],
  [
    "Odontoiatria",
    "Ogni sorriso.",
    "Un percorso di cura.",
    "Dalla prevenzione alla riabilitazione, esplora le 12 prestazioni del centro.",
    "Esplora le prestazioni",
    "prestazioni",
    "atotis-trattamento-1000.webp",
  ],
  [
    "Team",
    "La competenza",
    "ha un volto.",
    "Incontra i dieci professionisti del team odontoiatrico e medico.",
    "Trova un professionista",
    "team",
    "atotis-trattamento-1000.webp",
  ],
  [
    "Integrazione",
    "Più competenze,",
    "un solo centro.",
    "Sei specialità mediche, riabilitative e di supporto alla persona.",
    "Medicina specialistica",
    "prestazioni",
    "atotis-reception.webp",
  ],
  [
    "Salute",
    "Il prossimo passo,",
    "insieme.",
    "Informazioni pratiche, orari e contatti per organizzare la tua visita.",
    "Come raggiungerci",
    "contatti",
    "atotis-esterno.webp",
  ],
];
export function Installation({
  chapter,
  url,
  alt,
}: {
  chapter: number;
  url: string;
  alt: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = canvas.current!,
      img = image.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let version = 0;
    const stop = () => {
      version++;
      dispose?.();
      dispose = undefined;
    };
    async function setup() {
      stop();
      const current = version;
      const net = (
        navigator as Navigator & { connection?: { saveData?: boolean } }
      ).connection;
      if (motion.matches || net?.saveData || !window.WebGL2RenderingContext)
        return;
      try {
        const ctx = el.getContext("webgl2", {
          alpha: false,
          antialias: true,
          powerPreference: "low-power",
        });
        if (!ctx) return;
        const [{ mount }] = await Promise.all([
          import("./scene/renderer"),
          img.decode(),
        ]);
        if (version !== current) return;
        const source = new Image();
        source.src = img.currentSrc;
        await source.decode();
        if (version === current) dispose = mount(el, ctx, source, chapter);
      } catch {
        /* The HTML photograph is the reduced-data and compatibility view. */
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          setup();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    motion.addEventListener("change", setup);
    return () => {
      observer.disconnect();
      stop();
      motion.removeEventListener("change", setup);
    };
  }, [chapter]);
  return (
    <div className="installation">
      <div className="arch">
        <img
          ref={image}
          loading={chapter === 6 ? "lazy" : "eager"}
          alt={alt}
          src={asset(url)}
          srcSet={
            url.includes("1000")
              ? [640, 1000, 1600]
                  .map(
                    (w) =>
                      asset(url.replace("1000", String(w))) + " " + w + "w",
                  )
                  .join(", ")
              : undefined
          }
          sizes="(max-width:760px) 85vw, 46vw"
        />
      </div>
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}
type Props = {
  search: () => void;
  route: (area: string) => void;
  book: () => void;
  chapter: number;
  select: (n: number) => void;
};
export function Experience({ search, route, book, chapter, select }: Props) {
  const [hint, setHint] = useState(false);
  const page = pages[chapter];
  const home = chapter < 0;
  const hero = useRef<HTMLElement>(null);
  function change(index: number) {
    select(index);
    if (
      hero.current!.getBoundingClientRect().top < 0 ||
      window.innerWidth <= 760
    )
      hero.current?.scrollIntoView();
    if (document.activeElement?.classList.contains("back"))
      hero.current?.focus({ preventScroll: true });
  }
  return (
    <section
      ref={hero}
      id="home"
      tabIndex={-1}
      className={"experience" + (chapter === 2 ? " lens" : "")}
    >
      <div className="stage shell">
        <div className="story" key={chapter} aria-live="polite">
          {home ? (
            <div className="kicker">
              <i />
              Isola del Gran Sasso d’Italia
            </div>
          ) : (
            <button className="kicker back" onClick={() => change(-1)}>
              <ArrowLeft size={16} />
              Home<span>/</span>0{chapter + 1} {page[0]}
            </button>
          )}
          {home ? (
            <h1>
              La cura <br />
              comincia <br />
              <em>dall’ascolto.</em>
            </h1>
          ) : (
            <h1 className="caption">
              {page[1]} <br />
              <em>{page[2]}</em>
            </h1>
          )}
          <p>
            {home
              ? "Odontoiatria e medicina specialistica, in un unico centro."
              : page[3]}
          </p>
          {home ? (
            <button className="find" onClick={search}>
              <Search size={22} />
              Cerca una prestazione
              <ArrowUpRight size={19} />
            </button>
          ) : (
            <div className="actions">
              {page[5] === "prestazioni" ? (
                <button
                  className="primary"
                  onClick={() =>
                    route(
                      chapter === 2 ? "Odontoiatria" : "Medicina specialistica",
                    )
                  }
                >
                  {page[4]} <ArrowRight />
                </button>
              ) : (
                <a className="primary" href={"#" + page[5]}>
                  {page[4]}
                  <ArrowRight />
                </a>
              )}
              {chapter === 2 && (
                <button className="link" onClick={book}>
                  Prima visita
                </button>
              )}
            </div>
          )}
        </div>
        <div
          className="art"
          onPointerMove={() => {
            if (!hint) setHint(true);
          }}
        >
          <Installation
            chapter={chapter}
            url={page?.[6] ?? "atotis-studio-1000.webp"}
            alt={
              [
                "Reception del centro",
                "Sala odontoiatrica",
                "Professionisti durante il trattamento",
                "Team odontoiatrico al lavoro",
                "Reception ATOTIS",
                "Ingresso del centro",
              ][chapter] ?? "Studio odontoiatrico ATOTIS"
            }
          />
          <span className={"gesture" + (hint ? " used" : "")}>
            <MoveHorizontal size={17} /> Esplora la scena
          </span>
        </div>
      </div>
      <div
        className="chapters shell"
        role="group"
        aria-label="Esplora i sei percorsi ATOTIS"
      >
        {pages.map(([name], i) => (
          <button
            type="button"
            key={name}
            onClick={() => change(i === chapter ? -1 : i)}
            aria-pressed={i === chapter}
          >
            <b aria-hidden="true">{name[0]}</b>
            <span>{name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

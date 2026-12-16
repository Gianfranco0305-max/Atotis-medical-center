import { createRoot } from "react-dom/client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "./common";
import { Experience } from "./Experience";
import { Catalogue, Directory, type CatalogueHandle } from "./Catalogue";
import { Centre, Technology, Kids, Contact, Appointment } from "./Sections";
import "./styles.css";
const links = [
  ["centro", "Il centro"],
  ["prestazioni", "Prestazioni"],
  ["tecnologie", "Tecnologie"],
  ["team", "Professionisti"],
  ["kids", "ATOTIS Kids"],
  ["contatti", "Contatti"],
];
function App() {
  const [chapter, select] = useState(-1);
  const [menu, toggle] = useState(false);
  const [active, setActive] = useState("");
  const opener = useRef<HTMLButtonElement>(null);
  const home = () => {
    toggle(false);
    select(-1);
  };
  useEffect(() => {
    // On a direct link the browser can resolve the fragment before React mounts.
    const hash = window.location.hash;
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    let active = true;
    void document.fonts.ready.then(() => {
      if (active && window.location.hash === hash && window.scrollY === 0)
        target.scrollIntoView({ behavior: "instant" });
    });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    let frame = 0;
    function track() {
      frame = 0;
      const here = links
        .filter(
          ([id]) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <=
            innerHeight * 0.32,
        )
        .sort(
          ([a], [b]) =>
            document.getElementById(b)!.offsetTop -
            document.getElementById(a)!.offsetTop,
        );
      setActive(here[0]?.[0] ?? "");
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(track);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    if (!menu) return;
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        toggle(false);
        opener.current?.focus();
      }
    }
    function close(e: Event) {
      if (!(e.target as Element).closest("header")) toggle(false);
    }
    document.addEventListener("focusin", close);
    window.addEventListener("keydown", key);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("focusin", close);
      window.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", close);
    };
  }, [menu]);
  const [booking, setBooking] = useState("");
  const catalogue = useRef<CatalogueHandle>(null);
  const book = (label = "Informazioni generali") => setBooking(label);
  const route = (area: string) => catalogue.current?.show(area);
  return (
    <>
      <a className="skip" href="#main">
        Vai al contenuto
      </a>
      <header>
        <div className="bar shell">
          <Brand home={home} />
          <button
            className="menu"
            ref={opener}
            aria-expanded={menu}
            aria-controls="navigation"
            aria-label={menu ? "Chiudi menu" : "Apri menu"}
            onClick={() => toggle(!menu)}
          >
            {menu ? "Chiudi" : "Menu"}
            {menu ? <X /> : <Menu />}
          </button>
          <nav
            id="navigation"
            aria-label="Principale"
            className={menu ? "open" : ""}
          >
            {links.map(([id, label]) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => toggle(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <button
            className="primary top-book"
            onClick={() => {
              toggle(false);
              book();
            }}
          >
            Appuntamenti <ArrowUpRight />
          </button>
        </div>
      </header>
      <main id="main">
        <Experience
          chapter={chapter}
          select={select}
          route={route}
          search={() => catalogue.current?.show("Tutte", true)}
          book={() => book("Prima visita")}
        />
        <Catalogue ref={catalogue} book={book} />
        <Centre />
        <Technology />
        <Kids book={book} show={() => route("Kids")} />
        <Directory book={book} />
      </main>
      <Contact book={book} home={home} />
      {booking && <Appointment label={booking} close={() => setBooking("")} />}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

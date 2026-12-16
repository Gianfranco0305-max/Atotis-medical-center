import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Mail,
  Phone,
  X,
  MapPin,
  ArrowUp,
  Plus,
} from "lucide-react";
import {
  type Book,
  Brand,
  Photo,
  phone,
  contact,
  technologies,
} from "./common";
import { Installation } from "./Experience";

const instruments: Record<string, string> = {
  "Laboratorio interno":
    "Il laboratorio odontotecnico interno favorisce il dialogo tra lavoro clinico e realizzazione di protesi, faccette e bite.",
  "TAC Cone Beam 3D":
    "L’imaging tridimensionale consente di valutare le strutture dentali e ossee quando è clinicamente indicato.",
  "Scanner intraorale":
    "Le impronte digitali permettono di acquisire la geometria delle arcate dentali.",
  "Sedazione cosciente":
    "Una tecnica di supporto alla gestione dell’ansia, da valutare con il professionista.",
  "Chirurgia computer guidata":
    "Strumenti digitali per pianificare interventi selezionati.",
  Ortopanoramica: "Radiografia panoramica delle arcate dentarie.",
  "Sistema Damon":
    "Sistema di apparecchi ortodontici con attacchi autoleganti.",
  Ecografia: "Imaging mediante ultrasuoni.",
};
const parents = [
  [
    "Come preparo mio figlio alla visita?",
    "Raccontagli con parole semplici che incontrerà chi si prende cura del suo sorriso.",
  ],
  [
    "Cosa porto con me?",
    "Tessera sanitaria, documento ed eventuali referti già disponibili. Chiedi alla segreteria le indicazioni per l’accompagnamento del minore.",
  ],
];
const faq = [
  [
    "Come si svolge la prima visita?",
    "Il professionista raccoglie le informazioni utili, valuta le esigenze e illustra gli eventuali passi successivi. La durata e gli accertamenti dipendono dal tipo di visita.",
  ],
  [
    "Cosa devo portare alla prima visita?",
    "Un documento, la tessera sanitaria e, se disponibili, referti, radiografie precedenti e l’elenco dei farmaci assunti. Non eseguire nuovi esami senza indicazioni del professionista.",
  ],
  [
    "Come posso prenotare?",
    "Chiama la segreteria oppure prepara una richiesta di richiamata via email. L’appuntamento viene confermato dalla segreteria.",
  ],
  [
    "Come sposto o annullo una visita?",
    "Contatta la segreteria appena possibile indicando l’appuntamento da modificare.",
  ],
  [
    "Come chiedo informazioni sui costi o sulle convenzioni?",
    "Chiedi alla segreteria quali modalità di pagamento, preventivi e convenzioni sono disponibili per la prestazione scelta.",
  ],
  [
    "Posso portare mio figlio per una visita?",
    "Contatta la segreteria per informazioni sui percorsi di pedodonzia e sulle modalità di accompagnamento del minore.",
  ],
  parents[0],
];
function Rows({
  items,
  openFirst = false,
}: {
  items: string[][];
  openFirst?: boolean;
}) {
  return (
    <div className="rows">
      {items.map(([q, a], i) => (
        <details key={q} open={openFirst && i === 0}>
          <summary>
            {q}
            <Plus size={19} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function Centre() {
  return (
    <section id="centro" className="centre">
      <div className="shell feature section">
        <figure>
          <Photo
            name="reception"
            alt="Reception ATOTIS con l’insegna del centro"
          />
          <figcaption>01 / Accoglienza</figcaption>
        </figure>
        <div>
          <div className="kicker">01 / Ascolto</div>
          <h2>
            Un luogo.
            <br />
            Più competenze.
            <br />
            <em>Una persona.</em>
          </h2>
          <p>
            Un ambiente pensato per accogliere, ascoltare e orientare. La salute
            orale e la medicina specialistica si incontrano in un percorso che
            parte dalle tue esigenze.
          </p>
          <a href="#team" className="link">
            Conosci i professionisti <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
export function Technology() {
  return (
    <section id="tecnologie" className="night">
      <div className="shell section feature tech">
        <div>
          <div className="kicker">02 / Tecnologia</div>
          <h2>
            Precisione.
            <br />
            <em>Al servizio della cura.</em>
          </h2>
          <p>
            Strumenti e metodiche che supportano il lavoro dei professionisti,
            secondo le indicazioni cliniche.
          </p>
          <Rows
            items={technologies.map((label) => [label, instruments[label]])}
          />
        </div>
        <figure>
          <Photo
            name="trattamento-1000"
            alt="Il team odontoiatrico ATOTIS durante un trattamento"
          />
          <figcaption>02 / Ambiente clinico</figcaption>
        </figure>
      </div>
    </section>
  );
}
export function Kids({ book, show }: { book: Book; show: () => void }) {
  return (
    <section id="kids" className="kids">
      <div className="section shell">
        <div className="kicker">ATOTIS Kids / Pedodonzia</div>
        <h2>
          Piccoli sorrisi.
          <br />
          <em>Grandi attenzioni.</em>
        </h2>
        <div className="family">
          <Installation
            chapter={6}
            alt="La reception di ATOTIS"
            url="atotis-reception.webp"
          />
        </div>
        <div className="kids-details">
          <h3>La prima visita</h3>
          <p>Un percorso odontoiatrico dedicato ai bambini.</p>
          <Rows items={parents} openFirst />
          <div className="actions">
            <button className="primary" onClick={() => book("Pedodonzia")}>
              Parla con la segreteria <ArrowUpRight />
            </button>
            <button className="link" onClick={show}>
              Scopri Kids
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
function Phones() {
  return (
    <>
      {[contact.phone, contact.mobile].map((number) => (
        <a key={number} href={phone(number)}>
          <Phone size={18} />
          {number}
        </a>
      ))}
    </>
  );
}
export function Contact({ book, home }: { book: Book; home: () => void }) {
  const [category, choose] = useState(0);
  const questions = [faq, faq.slice(0, 2), faq.slice(2, 5), faq.slice(5)];
  return (
    <>
      <section className="faq section shell split" id="faq">
        <div>
          <div className="kicker">Informazioni utili</div>
          <h2>
            Prima <em>della visita.</em>
          </h2>
        </div>
        <div>
          <div className="filters">
            {["Tutte", "Prima visita", "Appuntamenti e costi", "Bambini"].map(
              (topic, i) => (
                <button
                  key={topic}
                  aria-pressed={i === category}
                  onClick={() => choose(i)}
                >
                  {topic}
                </button>
              ),
            )}
          </div>
          <Rows items={questions[category]} />
        </div>
      </section>
      <section className="contact night" id="contatti">
        <div className="shell section feature">
          <div>
            <div className="kicker">06 / Salute</div>
            <h2>
              Il prossimo passo
              <br />
              <em>lo facciamo insieme.</em>
            </h2>
            <button className="primary" onClick={() => book()}>
              Prenota una visita <ArrowUpRight />
            </button>
            <div className="channels">
              <Phones />
              <a href={"mailto:" + contact.email}>
                <Mail size={18} />
                {contact.email}
              </a>
            </div>
            <h3>Orari di apertura</h3>
            <dl>
              {contact.hours.map(([day, hours]) => (
                <div key={day}>
                  <dt>{day}</dt>
                  <dd>{hours}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="address">
            <Photo name="esterno" alt="Ingresso esterno del centro" />
            <h3>Dove siamo</h3>
            <p>{contact.address}</p>
            <a
              className="link"
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent("Centro Medico ATOTIS " + contact.address)
              }
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={18} />
              Indicazioni stradali <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      <footer className="shell">
        <Brand home={home} />
        <span>
          Centro Medico Odontoiatrico · Isola del Gran Sasso d'Italia
          <br />
          <small>Anteprima progettuale · Dati da confermare</small>
        </span>
        <a href="#home" onClick={home} className="link">
          Torna in alto <ArrowUp />
        </a>
        <details>
          <summary>Privacy e contatti</summary>Gli appuntamenti si concordano
          con la segreteria. Questa anteprima apre il telefono o il programma di
          posta del dispositivo e non invia moduli. Non inserire dati sanitari
          nelle email. I collegamenti esterni sono soggetti alle rispettive
          informative.
        </details>
      </footer>
      <div className="mobile-dock">
        <a href={phone(contact.phone)}>
          <Phone size={18} /> Chiama
        </a>
        <button onClick={() => book()}>
          <CalendarDays size={18} /> Appuntamenti
        </button>
      </div>
    </>
  );
}
export function Appointment({
  label,
  close,
}: {
  label: string;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [time, setTime] = useState("Indifferente");
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const body = encodeURIComponent(
    "Buongiorno, vorrei essere ricontattato per informazioni su un appuntamento. Fascia preferita: " +
      time +
      ". Grazie.",
  );
  return (
    <dialog
      aria-labelledby="booking-title"
      ref={dialog}
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
    >
      <div className="dialog-content">
        <button
          className="dialog-close"
          aria-label="Chiudi appuntamenti"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <div className="kicker">Segreteria ATOTIS</div>
        <h2 id="booking-title">
          Il tuo prossimo <em>appuntamento.</em>
        </h2>
        <strong>{label}</strong>
        <p>
          Contatta la segreteria per conoscere le disponibilità. La prenotazione
          sarà confermata dal centro.
        </p>
        <div className="channels">
          <Phones />
        </div>
        <label>
          Fascia oraria preferita
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            <option>Indifferente</option>
            <option>Mattina</option>
            <option>Pomeriggio</option>
          </select>
        </label>
        <a
          className="primary"
          href={
            "mailto:" +
            contact.email +
            "?subject=Richiesta%20di%20richiamata&body=" +
            body
          }
        >
          Richiedi una richiamata <Mail />
        </a>
        <small>
          Si aprirà il programma di posta con la sola preferenza oraria. Non
          includere dati sanitari. Per le emergenze sanitarie chiama il 112.
        </small>
      </div>
    </dialog>
  );
}

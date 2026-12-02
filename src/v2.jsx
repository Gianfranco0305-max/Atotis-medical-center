import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight,ArrowDown,Menu,X,Phone,MapPin,HeartPulse,MoveRight} from 'lucide-react';
import './v2.css';
import IdentityHero from './identity.jsx';
import {PatientActions,ServiceFinder,Kids,VisitFAQ} from './patient.jsx';
const media={
intro:import.meta.env.BASE_URL+'images/atotis-studio.png',
dent:import.meta.env.BASE_URL+'images/atotis-trattamento.png',
medical:import.meta.env.BASE_URL+'images/atotis-trattamento.png',
details:import.meta.env.BASE_URL+'images/atotis-studio.png',
human:import.meta.env.BASE_URL+'images/atotis-trattamento.png'
};
const dentalTreatments=[
['Igiene e prevenzione','Sedute di igiene professionale e prevenzione delle patologie dentali e gengivali.'],
['Conservativa','Trattamenti per preservare la struttura e la funzione dei denti.'],
['Endodonzia','Terapie dei tessuti interni del dente e trattamenti canalari.'],
['Implantologia','Soluzioni implantari per la sostituzione di elementi dentari mancanti.'],
['Parodontologia','Diagnosi e trattamento dei tessuti di sostegno del dente.'],
['Gnatologia','Valutazione della funzione masticatoria e dei disturbi correlati.'],
['Ortodonzia','Percorsi di correzione delle malocclusioni dentali e scheletriche.'],
['Ortodonzia invisibile','Allineatori trasparenti personalizzati e rimovibili.'],
['Protesi fissa','Corone, ponti e restauri protesici stabili.'],
['Protesi mobile','Soluzioni protesiche rimovibili.'],
['Odontoiatria estetica','Trattamenti per migliorare l’armonia del sorriso.'],
['Pedodonzia','Prevenzione e cure odontoiatriche dedicate ai bambini.']
];
const medicalTreatments=[
['Chirurgia generale','Valutazioni specialistiche in ambito chirurgico.'],
['Oncologia','Consulenze specialistiche in ambito oncologico.'],
['Fisioterapia','Percorsi di prevenzione e riabilitazione funzionale.'],
['Psicoterapia','Sostegno psicologico e percorsi psicoterapeutici.'],
['Logopedia','Valutazione e trattamento dei disturbi del linguaggio e della comunicazione.'],
['Nutrizione','Consulenze dedicate all’alimentazione e al benessere nutrizionale.']
];
const technologies=[
['Sedazione cosciente','Tecnica di supporto per affrontare le cure con maggiore serenità.'],
['Chirurgia computer guidata','Pianificazione digitale degli interventi implantari.'],
['Ortopanoramica','Indagine radiologica panoramica delle arcate dentarie.'],
['Laboratorio odontotecnico','Laboratorio interno dedicato alle lavorazioni protesiche.'],
['Sistema Damon','Tecnologia ortodontica con attacchi autoleganti.'],
['Ecografo','Strumento per indagini diagnostiche ecografiche.'],
['Scanner intraorale','Acquisizione digitale delle impronte dentali.'],
['TAC Cone Beam 3D','Imaging tridimensionale per la diagnostica odontoiatrica.']
];
const dentalTeam=[['Dott. Manuel Betti','Odontoiatra'],['Dott. Domenico Travaglini','Odontoiatra'],['Dott.ssa Silvia Astolfi','Ortodontista'],['Dott.ssa Giulia Tarquini','Igienista dentale'],['Matthew Capulli','Odontotecnico']];
const medicalTeam=[['Dott. Pietro Campanaro','Medico chirurgo e nutrizionista'],['Dott.ssa Anna Di Marco','Psicoterapeuta'],['Dott.ssa Silvia Di Mauro','Logopedista'],['Dott. Berardo De Berardis','Medico chirurgo oncologo'],['Dott. Remo Di Paolo','Fisioterapista']];
const articles=[['Parodontite: come curarla','https://www.centromedicoatotis.com/'],['Mi fa male un dente. Meglio aspettare?','https://www.centromedicoatotis.com/'],['Visite di controllo dentale','https://www.centromedicoatotis.com/'],['Pulizia dei denti: è primavera anche per loro!','https://www.centromedicoatotis.com/']];
function App(){const[menu,setMenu]=useState(false);
return <><div className="v2-banner">ATOTIS · ANTEPRIMA CREATIVA V3 — NON SITO UFFICIALE</div><header className="v2-header"><a className="v2-brand" href="#home" aria-label="ATOTIS, torna all'inizio"><img className="v2-logo" src={import.meta.env.BASE_URL+'images/atotis-logo-originale.png'} alt="ATOTIS Centro Medico Odontoiatrico"/></a><nav className={menu?'v2-nav opened':'v2-nav'}><a onClick={()=>setMenu(false)} href="#filosofia">Il centro</a><a onClick={()=>setMenu(false)} href="#percorsi">Le aree di cura</a><a onClick={()=>setMenu(false)} href="#trattamenti">Trattamenti</a><a onClick={()=>setMenu(false)} href="#team">Team</a><a onClick={()=>setMenu(false)} href="#kids">Kids</a><a onClick={()=>setMenu(false)} href="#tecnologie">Tecnologie</a><a onClick={()=>setMenu(false)} href="#contatti">Contatti</a><a onClick={()=>setMenu(false)} className="v2-nav-call" href="tel:+390861975403">Chiama il centro <ArrowUpRight size={17}/></a></nav><button className="v2-menu" onClick={()=>setMenu(!menu)} aria-label={menu?'Chiudi menu':'Apri menu'} aria-expanded={menu}>{menu?<X/>:<Menu/>}</button></header>
<main><IdentityHero/><PatientActions/>
<section id="filosofia" className="v2-intro"><div className="v2-wrap v2-intro-grid"><div><span className="v2-label">01 — LA NOSTRA FILOSOFIA</span><h2>Un nuovo modo<br/>di sentirsi <em>bene.</em></h2></div><div><p>ATOTIS è un centro medico odontoiatrico a Isola del Gran Sasso d'Italia. Dal 2017, odontoiatria e medicina specialistica si incontrano in un luogo dedicato alla salute.</p><a className="v2-text-link" href="#percorsi">Esplora i nostri percorsi <MoveRight size={20}/></a></div></div><div className="v2-wordmark" aria-hidden="true">ATOTIS</div><div className="v2-reception-visual"><img loading="lazy" src={import.meta.env.BASE_URL+"images/atotis-studio.png"} alt="Ingresso esterno del Centro Medico Odontoiatrico ATOTIS"/><div><span>IL NOSTRO CENTRO</span><strong>Un luogo reale.<br/>Una cura autentica.</strong></div></div></section>
<section id="percorsi" className="v2-paths"><div className="v2-wrap"><span className="v2-label">02 — LE AREE DI CURA</span><div className="v2-section-heading"><h2>Ogni percorso<br/>inizia <em>dall'ascolto.</em></h2><p>Due aree di attività, un'unica attenzione: la persona.</p></div><div className="v2-cards"><article><div className="v2-card-img"><img src={media.dent} alt="Sala odontoiatrica originale ATOTIS"/><span>01</span></div><div className="v2-card-meta"><div><span>ODONTOIATRIA</span><h3>La bellezza di<br/>stare bene.</h3><p>Prevenzione, igiene orale e percorsi odontoiatrici.</p></div><a href="tel:+390861975403" aria-label="Informazioni odontoiatria"><ArrowUpRight/></a></div></article><article><div className="v2-card-img"><img src={media.medical} alt="Professionista sanitario del centro ATOTIS"/><span>02</span></div><div className="v2-card-meta"><div><span>MEDICINA SPECIALISTICA</span><h3>Prendersi cura<br/>di sé.</h3><p>Prestazioni specialistiche dedicate alle diverse esigenze di salute.</p></div><a href="tel:+390861975403" aria-label="Informazioni medicina specialistica"><ArrowUpRight/></a></div></article></div></div></section>
<section className="v2-manifesto"><div className="v2-manifesto-image"><img src={media.details} alt="Dettaglio del riunito odontoiatrico ATOTIS"/></div><div className="v2-manifesto-copy"><span className="v2-label">03 — IL NOSTRO APPROCCIO</span><h2>La differenza<br/>è nei <em>dettagli.</em></h2><p>Un luogo in cui professionalità e attenzione alla persona sono al centro dell'esperienza di cura.</p><div className="v2-small-feature"><HeartPulse size={26}/><span>Odontoiatria e medicina specialistica</span></div><div className="v2-detail-image"><img loading="lazy" src={media.human} alt="Strumentazione odontoiatrica ATOTIS"/></div></div></section>
<section id="trattamenti" className="v2-expanded"><div className="v2-wrap"><span className="v2-label">03 — TRATTAMENTI</span><div className="v2-section-heading"><h2>La cura, in ogni<br/><em>specializzazione.</em></h2><p>Scopri i percorsi indicati sul sito del centro. Per disponibilità e indicazioni cliniche, contatta la segreteria.</p></div><ServiceFinder dental={dentalTreatments} medical={medicalTreatments}/></div></section><Kids/>
<section id="team" className="v2-team"><div className="v2-wrap"><span className="v2-label">04 — LE PERSONE</span><div className="v2-section-heading"><h2>La competenza<br/>ha un <em>volto.</em></h2><p>Professionisti riportati sul sito ATOTIS. Elenco da confermare prima della pubblicazione definitiva.</p></div><div className="v2-team-columns"><div><h3>Team odontoiatrico</h3>{dentalTeam.map(([name,role])=><div className="v2-person" key={name}><strong>{name}</strong><span>{role}</span></div>)}</div><div><h3>Team medico</h3>{medicalTeam.map(([name,role])=><div className="v2-person" key={name}><strong>{name}</strong><span>{role}</span></div>)}</div></div></div></section>
<section id="tecnologie" className="v2-tech"><div className="v2-wrap"><span className="v2-label">05 — INNOVAZIONE</span><div className="v2-section-heading"><h2>Tecnologia al servizio<br/>della <em>persona.</em></h2><p>Strumenti e metodiche presentati dal centro per supportare diagnosi e trattamenti.</p></div><div className="v2-tech-grid">{technologies.map(([name,description],i)=><article className="v2-tech-card" key={name}><span>{String(i+1).padStart(2,'0')} / 08</span><h3>{name}</h3><p>{description}</p></article>)}</div></div></section>
<section className="v2-editorial"><div className="v2-wrap"><span className="v2-label">06 — APPROFONDIMENTI</span><div className="v2-section-heading"><h2>La conoscenza<br/>è <em>prevenzione.</em></h2><p>Argomenti già trattati sul sito originale. Gli approfondimenti completi restano consultabili sul sito attuale.</p></div><div className="v2-editorial-grid">{articles.map(([title,url],i)=><a key={title} href={url} target="_blank" rel="noreferrer"><span>ARTICOLO {String(i+1).padStart(2,'0')}</span><h3>{title}</h3><ArrowUpRight size={22}/></a>)}</div></div></section><VisitFAQ/><section id="contatti" className="v2-contact"><div className="v2-wrap v2-contact-grid"><div><span className="v2-label">04 — CONTATTI</span><h2>Il primo passo?<br/><em>Parliamone.</em></h2><p>Per informazioni e appuntamenti, contatta direttamente il centro.</p><a className="v2-contact-btn" href="tel:+390861975403">Chiama 0861 975403 <ArrowUpRight/></a></div><div className="v2-contact-panel"><MapPin/><div><span>DOVE SIAMO</span><p>Contrada Pratuccia, 4<br/>64045 Isola del Gran Sasso d'Italia (TE)</p><a href="https://www.google.com/maps/search/?api=1&query=Contrada+Pratuccia+4+Isola+del+Gran+Sasso" target="_blank" rel="noreferrer">Indicazioni stradali <ArrowUpRight size={15}/></a></div><div className="v2-contact-extra"><p><strong>Telefono</strong><br/><a href="tel:+390861975403">0861 975403</a><br/><a href="tel:+393517665409">351 7665409</a></p><p><strong>Email</strong><br/><a href="mailto:info@centromedicoatotis.it">info@centromedicoatotis.it</a></p><p><strong>Orari indicati sul sito originale</strong><br/>Lunedì 14:30–19:00<br/>Martedì–Venerdì 09:00–12:30 / 14:30–19:00<br/>Sabato e domenica chiuso</p><small>Orari e disponibilità da confermare telefonicamente.</small></div></div></div></section></main>
<footer className="v2-footer"><div className="v2-wrap"><div className="v2-footer-brand">ATOTIS</div><div className="v2-footer-bottom"><span>Concept Medical Luxury · Anteprima non ufficiale · P.IVA 02011010671 · Direttore sanitario Dott. Manuel Betti (dati da verificare)</span><a href="https://www.centromedicoatotis.com/" target="_blank" rel="noreferrer">Sito ufficiale attuale <ArrowUpRight size={14}/></a></div></div></footer></>}
createRoot(document.getElementById('root')).render(<App/>);

# ATOTIS 3.0

Anteprima del Centro Medico Odontoiatrico ATOTIS. React 18, TypeScript, Vite e Three.js. Il catalogo in `src/content.json` e i testi delle FAQ richiedono la conferma del centro prima della pubblicazione. L’anteprima mantiene `noindex,nofollow`. Le versioni storiche si trovano sul branch `archive/pre-reset-2026-12-09`.

## Avvio

La CI usa Node 22. Servono npm e Python 3 con Pillow e NumPy. In un ambiente Python dedicato e attivo si possono installare con `python3 -m pip install Pillow numpy`.

```sh
npm ci
npm run dev
```

Aprire `http://localhost:5173/Atotis-medical-center/` sul computer che esegue Vite. La porta 5173 è fissa. Il primo avvio genera le varianti mancanti in `public/images`. Per aggiornarle dopo un cambio delle foto eseguire `python3 scripts/optimize_images.py`.

Nel cloud, configurare un portale HTTP sulla porta 5173. Per l’avvio passare a Vite il solo nome host di quel portale, senza schema o percorso, tramite `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`. Usare un singolo host specifico e preservare la policy di rete. Un rifiuto di CONNECT dal proxy di uscita richiede una verifica separata dell’accesso autenticato in ingresso. Il server va riavviato se il runtime non lo mantiene in esecuzione.

## Esperienza

- `src/Experience.tsx` gestisce i sei percorsi e l’alternativa fotografica. Il caricamento della scena avviene in prossimità del viewport, con WebGL 2 disponibile e senza preferenze di risparmio dati o riduzione del movimento.
- `src/scene/glass.ts` genera le geometrie. `renderer.ts` calcola la prospettiva in base al puntatore e rende prima la fotografia e il pavimento, poi il vetro. Gli shader simulano rifrazione, luce e ombre. Il ciclo si ferma quando la scena è stabile o fuori vista.
- `src/Catalogue.tsx` gestisce ricerca, sinonimi, prestazioni e professionisti. `src/Sections.tsx` include il percorso Kids e i contatti. La richiamata apre il client email con la sola preferenza oraria. Nessun sistema di prenotazione o database è collegato.

## Verifiche

```sh
npm run lint
npm run typecheck
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Con l’anteprima attiva, in una seconda sessione, eseguire `npm test`. La suite usa il browser Playwright oppure il Chromium di sistema disponibile su Linux. È possibile indicare il binario con `CHROMIUM_PATH` o installare quello Playwright con `npx playwright install chromium`. Usare `QA_DIR` per scegliere la destinazione dei PNG e `QA_URL` per cambiare l’URL del test.

La suite verifica le quattro larghezze principali, le interazioni, il movimento e la stabilità del canvas, il funzionamento senza WebGL e con movimento ridotto, le immagini e gli errori in console. La verifica su dispositivi fisici e con lettori di schermo resta separata.

Il workflow GitHub Pages esistente effettua il deploy su push a main o avvio manuale. Per lo sviluppo usare un branch dedicato.

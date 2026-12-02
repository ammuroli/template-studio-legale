# Template sito per studio legale

Sito statico in italiano per uno studio legale: home, chi siamo, professionisti, tre aree di attività (civile, lavoro, penale), FAQ, contatti, aggiornamenti, privacy e cookie policy.

> **Template dimostrativo.** Nome, indirizzo, telefono, email, P.IVA e logo sono segnaposto. Le policy sono testi di esempio e non costituiscono consulenza legale: vanno adattate al titolare reale prima di qualsiasi uso.

Nasce da un lavoro realizzato per un cliente, ripulito da ogni dato reale.

## Cosa c'è dentro
- HTML statico, senza build lato server.
- CSS con **Tailwind CSS v3** già compilato in `assets/tailwind.css`. Per rigenerarlo: `npx tailwindcss@3 -i ./src/input.css -o ./assets/tailwind.css --minify` (usa `tailwind.config.js`).
- Footer condiviso in `assets/footer.js`, un solo punto da modificare per tutte le pagine.
- Dati strutturati `LegalService` (schema.org) nella home.
- Modulo contatti senza backend: apre il programma di posta con il messaggio già compilato.
- Header di sicurezza e cache in `netlify.toml` (con `noindex`: toglilo quando pubblichi sul serio).

## Da personalizzare
1. Cerca e sostituisci `Studio Legale Esempio`, `info@example.com`, `+39 000 0000000`, `00000000000` (P.IVA), `Via Esempio, 1` e `[Città]`.
2. Sostituisci `assets/logo-*.svg`, `assets/favicon.svg` e le immagini `assets/hero.jpg` e `assets/news-featured.jpg`.
3. Aggiungi la tua piattaforma di consenso cookie (CMP) e un embed mappa, e aggiorna `cookie-policy.html` e `privacy-policy.html`.
4. Cambia il dominio in `sitemap.xml`, `robots.txt`, `canonical` e nei dati strutturati (`https://www.example.com`).

## Licenza
Il codice è MIT, vedi `LICENSE`.

La foto di copertina `assets/hero.jpg` (golfo di Napoli e Vesuvio) è uno scatto di Arturo Maria Muroli, **tutti i diritti riservati**: non rientra nella licenza MIT. Sostituiscila con una tua immagine.

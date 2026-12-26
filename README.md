# Google 2013 — progetto dimostrativo

## Avvio
Apri `index.html` nel browser oppure avvia un server statico locale dalla cartella:
`python -m http.server 8000`
poi visita `http://localhost:8000`.

## Pagine
- `index.html`: homepage in stile 2013.
- `results.html`: pagina ponte che apre la ricerca reale su Google.
- `accounts.html`: ricostruzione grafica della pagina storica; non raccoglie password e rimanda al dominio ufficiale Google.

## Ricerca
Per sicurezza e affidabilità, la ricerca viene eseguita direttamente su `https://www.google.com/search`. Per incorporare risultati dentro una pagina personalizzata serve configurare un servizio/API di ricerca autorizzato (ad esempio Google Programmable Search Engine, se disponibile per il caso d'uso).

## Nota sui materiali
I due ZIP caricati contengono principalmente pagine e risorse della Wayback Machine. Sono stati estratti alcuni asset storici Google presenti negli archivi; gli screenshot caricati sono stati usati come riferimenti visivi. Le pagine sono una ricostruzione non ufficiale.

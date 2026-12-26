# Google 2013 — interfaccia multilingua

Lingue disponibili: `/it/`, `/en/`, `/fr/`, `/de/`, `/es/`.

La root `/` contiene il selettore della lingua. Ogni cartella contiene le pagine localizzate e le risorse necessarie.

## Ricerca
Qualsiasi ricerca dalla home o dalla pagina risultati viene inviata direttamente a Google vero (`google.com/search`) con la query inserita. Il pulsante **Mi sento fortunato** usa la ricerca Google con l'opzione corrispondente. Non servono API key, account o backend. Dopo l'invio, la pagina dei risultati è quella ufficiale di Google, non una replica locale.

Per GitHub Pages: carica il contenuto dello ZIP nella root del repository e abilita Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

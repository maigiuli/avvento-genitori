# Calendario dell'Avvento (con video YouTube)

## Dove mettere il materiale
- `img/` → un'immagine per giorno (facoltativa): `01.jpg` ... `24.jpg` (anche .png / .webp)
- `giorni.js` → per ogni giorno la frase e il link del video YouTube

Esempio in `giorni.js`:
    5: { frase: "Il nostro **primo** concerto", video: "https://youtu.be/XXXXXXXXXXX?t=30" },

Se manca qualcosa (immagine, frase o video), quell'elemento non compare.

## Video YouTube
- Vanno bene video pubblici o "non in elenco". I video privati non si vedono.
- Se un video non parte, controlla che il proprietario permetta l'incorporamento (YouTube Studio > Dettagli > Mostra altro > "Consenti incorporamento"). In ogni caso sotto al video c'è il link "Apri su YouTube".
- Il sito deve essere aperto da internet (GitHub Pages): aprendo `index.html` direttamente dal computer i video possono dare errore.

## Pubblicare su GitHub Pages
1. Crea un repository pubblico e carica il contenuto di questa cartella.
2. Settings > Pages > "Deploy from a branch" > `main`, cartella `/ (root)` > Save.
3. Dopo un minuto il sito è su `https://TUOUTENTE.github.io/NOMEREPO/`

## Provare il sito prima di dicembre
Aggiungi `?test` all'indirizzo: compare l'interruttore che sblocca tutte le caselle.

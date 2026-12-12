# Studio Dentistico

Gestionale web per uno studio dentistico, sviluppato per l’esame di Sviluppo di Applicazioni Web (SAW). L’app è realizzata con React e Vite, usa Firebase Authentication per il login e Cloud Firestore per salvare pazienti e appuntamenti.

**Una versione online è disponibile a:** https://sawprogettov2.web.app/

## Funzionalità

- Accesso con email e password.
- Inserimento, modifica ed eliminazione dei pazienti. Ogni scheda contiene nome, cognome, email, telefono e note facoltative.
-Controlli sull'inserimento dei dati dei pazienti, anche sulla duplicazione dei pazienti tramite controllo su mail e telefoni già presenti
- Per quanto riguarda gli appuntamente non è possibile metterne due allo stesso esatto momento
- Agenda giornaliera con inserimento, modifica ed eliminazione degli appuntamenti, ciascuno associato a un paziente.
- PWA installabile con una pagina offline per consultare, in sola lettura, l’ultima copia dell’agenda salvata nel browser.
- Notifica push di prova inviata tramite uno script Node.js.

## Avvio in locale

1. Copiare il file `.env` nella cartella principale del progetto.
2. Installare le dipendenze con `npm ci`.
3. Avviare il progetto con `npm run dev` e aprire l’indirizzo mostrato nel terminale.
4. Accedere con le credenziali di prova fornite nella mail di consegna.

## Prova dell’agenda offline

1. Aprire l’app online, accedere e attendere il caricamento di pazienti e appuntamenti.
2. Per una prova da desktop, attivare **Offline** in **DevTools → Application → Service Workers** e ricaricare la home.
3. Selezionare un giorno con appuntamenti. La pagina mostrerà l’orario, il nome e il cognome del paziente e la data dell’ultimo aggiornamento.

## Prova delle notifiche push

Per l’invio di prova aggiungere al `.env` la coppia di chiavi VAPID usata per la demo e un indirizzo di contatto:

```
VITE_VAPID_PUBLIC_KEY=
VAPID_PRIVATE_KEY=
VAPID_SUBJECT=mailto:indirizzo@example.com
```

Se si configura una nuova coppia per la prima volta, eseguire `npm exec -- web-push generate-vapid-keys` e riavviare Vite dopo aver salvato il `.env`. Per provare un sito già pubblicato, usare la coppia corrispondente alla chiave pubblica con cui è stata compilata quella versione.

1. Aprire l’app, accedere e cliccare **Attiva notifiche** nel browser che deve ricevere la notifica.
2. Salvare `iscrizione-push.json` nella cartella principale.
3. Eseguire:

```bash
node --env-file=.env invia-push.cjs
```
Arriverà una notifica nel browser associato all'iscrizione, anche con la finestra chiusa .
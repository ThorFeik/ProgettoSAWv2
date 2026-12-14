# Studio Dentistico

Gestionale web per uno studio dentistico, sviluppato per l’esame di Sviluppo di Applicazioni Web (SAW). L’app è realizzata con React e Vite, usa Firebase Authentication per il login e Cloud Firestore per salvare pazienti e appuntamenti.

**Versione online:** https://sawprogettov2.web.app/

Le creadenziali di prova sono:

**email**: prova@prova.com
**passowrd**: prova1234
 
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
2. Per una prova da desktop, spuntare il quadratino **Offline** in **DevTools → Application → Service Workers** e ricaricare la home.
3. In modalità offline la pagina mostrerà un elenco in sola lettura degli appuntamenti.

## Prova delle notifiche push

Il file `.env` contiene già le chiavi generate VAPID per inviare le notifiche e questa procedura funziona anche per telefono 

1. Aprire l’app, accedere e cliccare **Attiva notifiche** nel browser che deve ricevere la notifica.
2. Salvare il file `iscrizione-push.json` nella cartella principale.
3. Se si vuole attivare le notifiche sul cellulare bisognerà spostare il file dal telefono al pc
4. Eseguire il comando:

```bash
node --env-file=.env invia-push.cjs
```
Arriverà una notifica nel browser associato all'iscrizione.
const webPush = require("web-push");

async function inviaNotifica() {
    const { VAPID_SUBJECT, VITE_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY } = process.env;
    if (!VAPID_SUBJECT || !VITE_VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY) {
        throw new Error("Completa le tre variabili VAPID nel file .env.");
    }

    const iscrizione = require("./iscrizione-push.json");
    webPush.setVapidDetails(VAPID_SUBJECT, VITE_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
    await webPush.sendNotification(iscrizione, "Notifica di prova del gestionale.", { TTL: 60 });
    console.log("Messaggio accettato dal servizio push.");
}

inviaNotifica().catch(errore => {
    console.error("Invio fallito:", errore.statusCode ?? errore.message);
    process.exitCode = 1;
});

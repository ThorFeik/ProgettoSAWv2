import React from "react";
import { createRoot } from "react-dom/client";
import { Pazienti } from "./Pazienti.jsx";
import { Appuntamenti } from "./Appuntamenti.jsx";
import { Login } from "./Login.jsx"
import { collection, onSnapshot } from "firebase/firestore";
import { auth, database } from "./firebase.js";
import { onAuthStateChanged, signOut } from "firebase/auth";


function App() {
    const [statoPush, setStatoPush] = React.useState("");
    const [schermata, setSchermata] = React.useState("pazienti");
    const [pazienti, setPazienti] = React.useState(() =>
        JSON.parse(localStorage.getItem("saw-pazienti") ?? "[]")
    );
    const [appuntamenti, setAppuntamenti] = React.useState(() =>
        JSON.parse(localStorage.getItem("saw-appuntamenti") ?? "[]")
    );

    const [utente, setUtente] = React.useState(null);

    React.useEffect(() => {
        if (!utente) {
            setPazienti([]);
            return;
        }

        return onSnapshot(
            collection(database, "pazienti"),
            (risultato) => {
                setPazienti(risultato.docs.map(documento => ({
                    ...documento.data(),
                    id: documento.id,
                })));
            },
            (errore) => console.error("Lettura pazienti fallita:", errore)
        );
    }, [utente]);

    React.useEffect(() => {
        if (!utente) {
            setAppuntamenti([]);
            return;
        }

        return onSnapshot(
            collection(database, "appuntamenti"),
            (risultato) => {
                const elenco = risultato.docs.map(documento => ({
                    ...documento.data(),
                    id: documento.id,
                }));
                setAppuntamenti(elenco);

                if (!risultato.metadata.fromCache && !risultato.metadata.hasPendingWrites) {
                    try {
                        localStorage.setItem("saw-agenda-offline", JSON.stringify({
                            aggiornataIl: new Date().toISOString(),
                            appuntamenti: elenco.map(({ giorno, ora }) => ({ giorno, ora })),
                        }));
                    } catch (errore) {
                        console.warn("Copia offline non salvata:", errore);
                    }
                }
            },
            (errore) => console.error("Lettura appuntamenti fallita:", errore),
            { includeMetadataChanges: true }
        );
    }, [utente]);

    React.useEffect(() => {
        const annullaAscolto = onAuthStateChanged(auth, account => {
            if (!account) {
                try {
                    localStorage.removeItem("saw-agenda-offline");
                } catch (errore) {
                    console.warn("Copia offline non rimossa:", errore);
                }
            }
            setUtente(account);
        });
        return annullaAscolto;
    }, []);

    async function attivaNotifiche() {
        const chiavePubblica = import.meta.env.VITE_VAPID_PUBLIC_KEY;
        if (!chiavePubblica) {
            setStatoPush("Configura VITE_VAPID_PUBLIC_KEY nel file .env.");
            return;
        }

        if (!navigator.serviceWorker || !window.PushManager || !window.Notification) {
            setStatoPush("Questo browser non supporta le notifiche push.");
            return;
        }

        try {
            const permesso = await Notification.requestPermission();
            if (permesso !== "granted") {
                setStatoPush("Consenti le notifiche nelle impostazioni del browser.");
                return;
            }

            const registrazione = await navigator.serviceWorker.getRegistration();
            if (!registrazione?.active) {
                setStatoPush("Ricarica la pagina per attivare il service worker.");
                return;
            }

            const iscrizioneEsistente = await registrazione.pushManager.getSubscription();
            const iscrizione = iscrizioneEsistente ?? await registrazione.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: chiavePubblica,
            });

            const file = new Blob([JSON.stringify(iscrizione.toJSON(), null, 2)], {
                type: "application/json",
            });
            const url = URL.createObjectURL(file);
            const link = document.createElement("a");
            link.href = url;
            link.download = "iscrizione-push.json";
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            setStatoPush("Notifiche attive. Salva iscrizione-push.json accanto a package.json.");
        } catch (errore) {
            console.error("Iscrizione alle notifiche fallita:", errore);
            setStatoPush("Iscrizione fallita. Controlla la console del browser.");
        }
    }

    if (!utente) {
        return (
            <div className="gestionale centra-login">
                <main className="gestionale schermata-login">
                    <h1 className="gestionale h1-login">Studio Dentistico</h1>
                    <Login />
                </main>
            </div>
        );
    }

    let pagina;
    if (schermata === "pazienti") {
        pagina = <Pazienti pazienti={pazienti} setPazienti={setPazienti}
            appuntamenti={appuntamenti} />;
    } else if ((schermata === "appuntamenti")) {
        pagina = <Appuntamenti pazienti={pazienti} appuntamenti={appuntamenti} />;
    } else if (schermata === "login") {
        pagina = <Login></Login>

    }

    return (
        <main className="gestionale">
            <h1>Studio Dentistico</h1>
            {utente?.email}
            <Menu schermata={schermata} setSchermata={setSchermata}
                attivaNotifiche={attivaNotifiche} />
            {statoPush && <p role="status">{statoPush}</p>}
            {pagina}
        </main>
    );
}

function Menu({ schermata, setSchermata, attivaNotifiche }) {
    return (
        <nav className="menu" aria-label="Sezioni del gestionale">
            <button type="button" aria-pressed={schermata === "pazienti"}
                onClick={() => setSchermata("pazienti")}>Pazienti</button>
            <button type="button" aria-pressed={schermata === "appuntamenti"}
                onClick={() => setSchermata("appuntamenti")}>Appuntamenti</button>
            <button type="button" aria-pressed={schermata === "login"}
                onClick={() => setSchermata("login")}>Login</button>
            <button type="button" onClick={() => signOut(auth)}>Esci</button>
            <button type="button" onClick={attivaNotifiche}>Attiva notifiche</button>
        </nav>

    );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js")
        .catch(errore => console.error("Registrazione del service worker fallita:", errore));
}

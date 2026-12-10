import React from "react";
import { createRoot } from "react-dom/client";
import { Pazienti } from "./Pazienti.jsx";
import { Appuntamenti } from "./Appuntamenti.jsx";
import { Login } from "./Login.jsx"
import { collection, onSnapshot } from "firebase/firestore";
import { auth, database } from "./firebase.js";
import { onAuthStateChanged, signOut } from "firebase/auth";


function App() {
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
                    id: documento.id,
                    nome: documento.data().nome,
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
                setAppuntamenti(risultato.docs.map(documento => ({
                    ...documento.data(),
                    id: documento.id,
                })));
            },
            (errore) => console.error("Lettura appuntamenti fallita:", errore)
        );
    }, [utente]);

    React.useEffect(() => {
        const annullaAscolto = onAuthStateChanged(auth, setUtente);
        return annullaAscolto;
    }, []);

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
            <Menu schermata={schermata} setSchermata={setSchermata} />
            {pagina}
        </main>
    );
}

function Menu({ schermata, setSchermata }) {
    return (
        <nav className="menu" aria-label="Sezioni del gestionale">
            <button type="button" aria-pressed={schermata === "pazienti"}
                onClick={() => setSchermata("pazienti")}>Pazienti</button>
            <button type="button" aria-pressed={schermata === "appuntamenti"}
                onClick={() => setSchermata("appuntamenti")}>Appuntamenti</button>
            <button type="button" aria-pressed={schermata === "login"}
                onClick={() => setSchermata("login")}>Login</button>
            <button type="button" onClick={() => signOut(auth)}>Esci</button>
        </nav>

    );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js")
        .catch(errore => console.error("Registrazione del service worker fallita:", errore));
}

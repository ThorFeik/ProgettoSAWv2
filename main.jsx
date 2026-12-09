import React from "react";
import { createRoot } from "react-dom/client";
import { Pazienti } from "./Pazienti.jsx";
import { Appuntamenti } from "./Appuntamenti.jsx";

function App() {
    const [schermata, setSchermata] = React.useState("pazienti");
    const [pazienti, setPazienti] = React.useState(() =>
        JSON.parse(localStorage.getItem("saw-pazienti") ?? "[]")
    );
    const [appuntamenti, setAppuntamenti] = React.useState(() =>
        JSON.parse(localStorage.getItem("saw-appuntamenti") ?? "[]")
    );

    React.useEffect(() => {
        localStorage.setItem("saw-pazienti", JSON.stringify(pazienti));
    }, [pazienti]);

    React.useEffect(() => {
        localStorage.setItem("saw-appuntamenti", JSON.stringify(appuntamenti));
    }, [appuntamenti]);

    let pagina;
    if (schermata === "pazienti") {
        pagina = <Pazienti pazienti={pazienti} setPazienti={setPazienti}
            appuntamenti={appuntamenti} />;
    } else if((schermata === "appuntamenti")) {
        pagina = <Appuntamenti pazienti={pazienti} appuntamenti={appuntamenti}
            setAppuntamenti={setAppuntamenti} />;
    } else {
        
    }

    return (
        <main className="gestionale">
            <h1>Studio Dentistico</h1>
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
        </nav>
    );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);

import React from "react";
import { addDoc, collection, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { database } from "./firebase.js";

export function Appuntamenti({ pazienti, appuntamenti }) {
    const [giorno, setGiorno] = React.useState(() => {
        const oggi = new Date();
        const mese = String(oggi.getMonth() + 1).padStart(2, "0");
        const data = String(oggi.getDate()).padStart(2, "0");
        return `${oggi.getFullYear()}-${mese}-${data}`;
    });
    const [ora, setOra] = React.useState("");
    const [pazienteId, setPazienteId] = React.useState("");
    const [idInModifica, setIdInModifica] = React.useState(null);
    const [errore, setErrore] = React.useState("");

    const agenda = appuntamenti
        .filter(voce => voce.giorno === giorno)
        .sort((prima, seconda) => prima.ora.localeCompare(seconda.ora));

    function azzeraModulo() {
        setOra("");
        setPazienteId("");
        setIdInModifica(null);
        setErrore("");
    }

    async function salvaAppuntamento(evento) {
        evento.preventDefault();
        setErrore("");

        const dati = { giorno, ora, pazienteId };

        const orarioOccupato = appuntamenti.some(voce =>
            voce.id !== idInModifica &&
            voce.giorno === dati.giorno &&
            voce.ora === dati.ora
        );

        if (orarioOccupato) {
            setErrore("C’è già un appuntamento in questo giorno e a quest’ora.");
            return;
        }

        try {
            if (idInModifica === null) {
                await addDoc(collection(database, "appuntamenti"), dati);
            } else {
                const riferimento = doc(database, "appuntamenti", idInModifica);
                await updateDoc(riferimento, dati);
            }

            azzeraModulo();
        } catch (errore) {
            setErrore("Salvataggio dell'appuntamento non riuscito.");
            console.error(errore);
        }
    }

    function modificaAppuntamento(voce) {
        setIdInModifica(voce.id);
        setOra(voce.ora);
        setPazienteId(voce.pazienteId);
        setErrore("");
    }

    async function eliminaAppuntamento(id) {
        setErrore("");

        try {
            await deleteDoc(doc(database, "appuntamenti", id));

            if (idInModifica === id) {
                azzeraModulo();
            }
        } catch (errore) {
            setErrore("Eliminazione dell'appuntamento non riuscita.");
            console.error(errore);
        }
    }

    return (
        <section className="scheda">
            <h2>Appuntamenti</h2>

            <form className="modulo" onSubmit={salvaAppuntamento}>
                <label>
                    Giorno
                    <input
                        type="date"
                        required
                        value={giorno}
                        onChange={evento => setGiorno(evento.target.value)}
                    />
                </label>

                <label>
                    Ora
                    <input
                        type="time"
                        required
                        value={ora}
                        onChange={evento => setOra(evento.target.value)}
                    />
                </label>

                <label>
                    Paziente
                    <select
                        required
                        value={pazienteId}
                        onChange={evento => setPazienteId(evento.target.value)}
                    >
                        <option value="">Seleziona un paziente</option>
                        {pazienti.map(paziente => (
                            <option key={paziente.id} value={paziente.id}>
                                {paziente.nome}
                            </option>
                        ))}
                    </select>
                </label>

                <button type="submit" disabled={pazienti.length === 0}>
                    {idInModifica ? "Salva modifica" : "Aggiungi"}
                </button>

                {idInModifica && (
                    <button type="button" onClick={azzeraModulo}>
                        Annulla
                    </button>
                )}
            </form>

            {errore && <p className="errore" role="alert">{errore}</p>}
            {pazienti.length === 0 && (
                <p>Aggiungi un paziente per fissare un appuntamento.</p>
            )}
            {agenda.length === 0 && <p>Nessun appuntamento per questo giorno.</p>}

            <ul className="elenco">
                {agenda.map(voce => (
                    <li key={voce.id}>
                        <span>
                            <strong>{voce.ora}</strong>
                            {" · "}
                            {pazienti.find(paziente => paziente.id === voce.pazienteId)?.nome}
                        </span>
                        <div className="azioni">
                            <button type="button" onClick={() => modificaAppuntamento(voce)}>
                                Modifica
                            </button>
                            <button type="button" onClick={() => eliminaAppuntamento(voce.id)}>
                                Elimina
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
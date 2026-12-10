import React from "react";
import { addDoc, collection, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { database } from "./firebase.js";

export function Pazienti({ pazienti, setPazienti, appuntamenti }) {
    const [nome, setNome] = React.useState("");
    const [idInModifica, setIdInModifica] = React.useState(null);
    const [errore, setErrore] = React.useState("");

    function azzeraModulo() {
        setNome("");
        setIdInModifica(null);
        setErrore("");
    }

    async function salvaPaziente(evento) {
        evento.preventDefault();
        const nomePulito = nome.trim();
        if (!nomePulito) {
            setErrore("Inserisci il nome del paziente.");
            return;
        }

        if (idInModifica === null) {
            try {
                const documento = await addDoc(collection(database, "pazienti"), {
                    nome: nomePulito,
                });
            } catch (errore) {
                setErrore("Salvataggio su Firestore non riuscito.");
                console.error(errore);
                return;
            }
        } else {
            try {
                await updateDoc(doc(database, "pazienti", idInModifica), {
                    nome: nomePulito,
                });
            } catch (errore) {
                setErrore("Modifica su Firestore non riuscita.");
                console.error(errore);
                return;
            }
            ;
        }
        azzeraModulo();
    }

    async function eliminaPaziente(id) {
        if (appuntamenti.some(appuntamento => appuntamento.pazienteId === id)) {
            setErrore("Elimina o riassegna prima gli appuntamenti di questo paziente.");
            return;
        }

        try {
            await deleteDoc(doc(database, "pazienti", id));
        } catch (errore) {
            setErrore("Eliminazione su Firestore non riuscita.");
            console.error(errore);
            return;
        }
        setErrore("");
        if (idInModifica === id) azzeraModulo();
    }

    return (
        <section className="scheda">
            <h2>Pazienti</h2>
            <form className="modulo" onSubmit={salvaPaziente}>
                <label>
                    Nome del paziente
                    <input required value={nome}
                        onChange={evento => setNome(evento.target.value)} />
                </label>
                <button type="submit">{idInModifica ? "Salva modifica" : "Aggiungi"}</button>
                {idInModifica && <button type="button" onClick={azzeraModulo}>Annulla</button>}
            </form>
            {errore && <p className="errore" role="alert">{errore}</p>}
            {pazienti.length === 0 && <p>Nessun paziente inserito.</p>}
            <ul className="elenco">
                {pazienti.map(paziente => (
                    <li key={paziente.id}>
                        <span>{paziente.nome}</span>
                        <div className="azioni">
                            <button type="button" onClick={() => {
                                setIdInModifica(paziente.id);
                                setNome(paziente.nome);
                                setErrore("");
                            }}>Modifica</button>
                            <button type="button"
                                onClick={() => eliminaPaziente(paziente.id)}>Elimina</button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

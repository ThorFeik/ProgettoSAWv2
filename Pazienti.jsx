import React from "react";
import { addDoc, collection, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { database } from "./firebase.js";

function nomeValido(valore) {
    return /^\p{L}[\p{L}\p{M}]*(?:[ '’-]\p{L}[\p{L}\p{M}]*)*$/u.test(valore);
}


// porto il telefono in uno standard prima per controllare anche che non si ripeta
function normalizzaTelefono(valore) {
    return valore.replace(/[ ().-]/g, "");
}

function telefonoValido(valore) {
    return /^\+?\d{7,15}$/.test(normalizzaTelefono(valore));
}
// per email non uso check, tanto il campo type=email già chiede una forma specifica del testo

export function Pazienti({ pazienti, setPazienti, appuntamenti }) {
    const [nome, setNome] = React.useState("");
    const [cognome, setCognome] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [telefono, setTelefono] = React.useState("");
    const [nota, setNota] = React.useState("");
    const [idInModifica, setIdInModifica] = React.useState(null);
    const [errore, setErrore] = React.useState("");

    function azzeraModulo() {
        setNome("");
        setCognome("");
        setEmail("");
        setTelefono("");
        setNota("");
        setIdInModifica(null);
        setErrore("");
    }

    async function salvaPaziente(evento) {
        evento.preventDefault();
        const dati = {
            nome: nome.trim(),
            cognome: cognome.trim(),
            email: email.trim(),
            telefono: telefono.trim(),
            note: nota.trim(),
        };

        if (!dati.nome || !dati.cognome || !dati.email || !dati.telefono) {
            setErrore("Inserisci tutti i campi del paziente.");
            return;
        }

        if (!nomeValido(dati.nome) || !nomeValido(dati.cognome)) {
            setErrore("Inserisci un nome e un cognome validi.");
            return;
        }

        if (!telefonoValido(dati.telefono)) {
            setErrore("Inserisci un numero di telefono valido.");
            return;
        }

        const emailDaSalvare = dati.email.toLowerCase();
        const telefonoDaSalvare = normalizzaTelefono(dati.telefono);

        if (pazienti.some(paziente =>
            paziente.id !== idInModifica &&
            paziente.email.trim().toLowerCase() === emailDaSalvare
        )) {
            setErrore("Questa email è già associata a un altro paziente.");
            return;
        }

        if (pazienti.some(paziente =>
            paziente.id !== idInModifica &&
            normalizzaTelefono(paziente.telefono) === telefonoDaSalvare
        )) {
            setErrore("Questo numero di telefono è già associato a un altro paziente.");
            return;
        }

        if (idInModifica === null) {
            try {
                const documento = await addDoc(collection(database, "pazienti"), dati);
            } catch (errore) {
                setErrore("Salvataggio su Firestore non riuscito.");
                console.error(errore);
                return;
            }
        } else {
            try {
                await updateDoc(doc(database, "pazienti", idInModifica), dati);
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
                <label>
                    Cognome del paziente
                    <input required value={cognome}
                        onChange={evento => setCognome(evento.target.value)} />
                </label>
                <label>
                    Email del paziente
                    <input type="email" required value={email}
                        onChange={evento => setEmail(evento.target.value)} />
                </label>
                <label>
                    Telefono del paziente
                    <input type="tel" required value={telefono}
                        onChange={evento => setTelefono(evento.target.value)} />
                </label>
                {/*nota è l'unico campo facoltativo, gli altri 4 lo sono tutti, ci sta anche il check*/}
                <label>
                    Note
                    <input type="text" value={nota}
                        onChange={evento => setNota(evento.target.value)} />
                </label>
                <button type="submit">{idInModifica ? "Salva modifica" : "Aggiungi"}</button>
                {idInModifica && <button type="button" onClick={azzeraModulo}>Annulla</button>}
            </form>
            {errore && <p className="errore" role="alert">{errore}</p>}
            {pazienti.length === 0 && <p>Nessun paziente inserito.</p>}
            <ul className="elenco">
                {pazienti.map(paziente => (
                    <li key={paziente.id}>
                        <div>
                            <strong>{paziente.nome} {paziente.cognome}</strong>
                            {paziente.email && <div>{paziente.email}</div>}
                            {paziente.telefono && <div>{paziente.telefono}</div>}
                            {paziente.note && <div><em>{paziente.note}</em></div>}
                        </div>
                        <div className="azioni">
                            <button type="button" onClick={() => {
                                setIdInModifica(paziente.id);
                                setNome(paziente.nome);
                                setCognome(paziente.cognome);
                                setEmail(paziente.email);
                                setTelefono(paziente.telefono);
                                setNota(paziente.note);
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

import React from "react";

export function Appuntamenti({ pazienti, appuntamenti, setAppuntamenti }) {
    const [giorno, setGiorno] = React.useState(() => {
        const oggi = new Date();
        const mese = String(oggi.getMonth() + 1).padStart(2, "0");
        const data = String(oggi.getDate()).padStart(2, "0");
        return `${oggi.getFullYear()}-${mese}-${data}`;
    });
    const [ora, setOra] = React.useState("");
    const [pazienteId, setPazienteId] = React.useState("");
    const [idInModifica, setIdInModifica] = React.useState(null);
    const agenda = appuntamenti.filter(voce => voce.giorno === giorno)
        .sort((prima, seconda) => prima.ora.localeCompare(seconda.ora));

    function azzeraModulo() {
        setOra("");
        setPazienteId("");
        setIdInModifica(null);
    }

    function salvaAppuntamento(evento) {
        evento.preventDefault();
        const dati = { giorno, ora, pazienteId };
        if (idInModifica === null) {
            const nuovo = { id: crypto.randomUUID(), ...dati };
            setAppuntamenti(lista => [...lista, nuovo]);
        } else {
            setAppuntamenti(lista => lista.map(voce =>
                voce.id === idInModifica ? { ...voce, ...dati } : voce
            ));
        }
        azzeraModulo();
    }

    return (
        <section className="scheda">
            <h2>Appuntamenti</h2>
            <form className="modulo" onSubmit={salvaAppuntamento}>
                <label>
                    Giorno
                    <input type="date" required value={giorno}
                        onChange={evento => setGiorno(evento.target.value)} />
                </label>
                <label>
                    Ora
                    <input type="time" required value={ora}
                        onChange={evento => setOra(evento.target.value)} />
                </label>
                <label>
                    Paziente
                    <select required value={pazienteId}
                        onChange={evento => setPazienteId(evento.target.value)}>
                        <option value="">Seleziona un paziente</option>
                        {pazienti.map(paziente => (
                            <option key={paziente.id} value={paziente.id}>{paziente.nome}</option>
                        ))}
                    </select>
                </label>
                <button type="submit" disabled={pazienti.length === 0}>
                    {idInModifica ? "Salva modifica" : "Aggiungi"}
                </button>
                {idInModifica && <button type="button" onClick={azzeraModulo}>Annulla</button>}
            </form>
            {pazienti.length === 0 && <p>Aggiungi un paziente per fissare un appuntamento.</p>}
            {agenda.length === 0 && <p>Nessun appuntamento per questo giorno.</p>}
            <ul className="elenco">
                {agenda.map(voce => (
                    <li key={voce.id}>
                        <span><strong>{voce.ora}</strong> · {pazienti.find(p => p.id === voce.pazienteId)?.nome}</span>
                        <div className="azioni">
                            <button type="button" onClick={() => {
                                setIdInModifica(voce.id);
                                setOra(voce.ora);
                                setPazienteId(voce.pazienteId);
                            }}>Modifica</button>
                            <button type="button" onClick={() => {
                                setAppuntamenti(lista => lista.filter(item => item.id !== voce.id));
                                if (idInModifica === voce.id) azzeraModulo();
                            }}>Elimina</button>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}


import React from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase.js";

/* manca da mettere la regola su Firestore per il login solo con gli account
che hanno il permesso ma non mi carica la console, devo riprovare dopo */



export function Login(){

async function accedi(evento) {
  evento.preventDefault();
  const dati = new FormData(evento.currentTarget);

  try {
    await signInWithEmailAndPassword(
      auth,
      dati.get("email"),
      dati.get("password")
    );
    console.log("Accesso riuscito");
  } catch (errore) {
    console.error("Accesso fallito", errore.code);
  }
}
function disconnetti(email){
    utente.email === null

}

return(
    <div>
    <form className="login" onSubmit={accedi}>
        <input name="email" type="email"></input>
        <input name="password" type="password"></input>
        <button>submit</button>
    </form>
    <button onClick={() => disconnetti(utente.email)}>disconnetti</button>
    </div>
)
}

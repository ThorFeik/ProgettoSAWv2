
import React from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase.js";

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

return(
    <div>
    <form className="login" onSubmit={accedi}>
        <input name="email" type="email"></input>
        <input name="password" type="password"></input>
        <button>submit</button>
    </form>
    </div>
)
}

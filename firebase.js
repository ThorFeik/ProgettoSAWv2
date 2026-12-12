// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FirebaseApiKey,
  authDomain: import.meta.env.VITE_FirebaseAuthDomain,
  projectId: import.meta.env.VITE_FirebaseProjectId,
  storageBucket: import.meta.env.VITE_FirebaseStorageBucket,
  messagingSenderId: import.meta.env.VITE_FirebaseMessagingSenderId,
  appId: import.meta.env.VITE_FirebaseAppId
};

// Initialize Firebase
//DEBUG console.log("Chiave caricata:", Boolean(firebaseConfig.apiKey));
const app = initializeApp(firebaseConfig);
export const database = getFirestore(app);
export const auth = getAuth(app);
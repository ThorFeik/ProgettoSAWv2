// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD-57Btto2lc7V3ul-L1r6CuL8i1dOTNk4",
  authDomain: "sawprogettov2.firebaseapp.com",
  projectId: "sawprogettov2",
  storageBucket: "sawprogettov2.firebasestorage.app",
  messagingSenderId: "842458232374",
  appId: "1:842458232374:web:1856cb221060722b990a97"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const database = getFirestore(app);
export const auth = getAuth(app);
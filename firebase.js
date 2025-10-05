// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// 🔹 Your actual Firebase config (from Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyAm7VNoSvPdSkdhw3arm6VIxZkqVg1CA0U",
  authDomain: "devdeakin-4726a.firebaseapp.com",
  projectId: "devdeakin-4726a",
  storageBucket: "devdeakin-4726a.firebasestorage.app",
  messagingSenderId: "665785098119",
  appId: "1:665785098119:web:aba08b76d86a0276d87d22",
  measurementId: "G-T7W2NYRS69"
};


// 🔹 Initialize Firebase app
const app = initializeApp(firebaseConfig);

// 🔹 Initialize Firestore & Storage
export const db = getFirestore(app);

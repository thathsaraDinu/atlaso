// src/firebase.js

import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

// Replace with your Firebase project's configuration
const firebaseConfig = {
  apiKey: "AIzaSyDfdJEyfFO5ujKrTSsdC-jZuK1wTXGSxfk",
  authDomain: "countries-api-project-10eb2.firebaseapp.com",
  projectId: "countries-api-project-10eb2",
  storageBucket: "countries-api-project-10eb2.firebasestorage.app",
  messagingSenderId: "499335000910",
  appId: "1:499335000910:web:c39db31929971cbae4641f",
  measurementId: "G-VHZJFWSES7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Export authentication methods
export {
  auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
};

// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBRTrytduEk1k0Tk3fM8USVk-H0ZSzUHkc",
  authDomain: "task16-7ff4b.firebaseapp.com",
  projectId: "task16-7ff4b",
  storageBucket: "task16-7ff4b.firebasestorage.app",
  messagingSenderId: "635947075498",
  appId: "1:635947075498:web:b79bd30155a3ada344cdd3",
  measurementId: "G-HCMSHDLBJG"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);

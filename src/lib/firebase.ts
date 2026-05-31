import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCjmRiH9uzPKSCYN92VyOCj5mhKav2dV-M",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "vigi-chain.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "vigi-chain",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "vigi-chain.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "569492402208",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:569492402208:web:e2ca46779f2d75f5e00c45",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-REXNLFD7DJ",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD82foONlO5QQOBEF7tDnlzrPbdblLLoX8",
  authDomain: "nova-ai-health-care.firebaseapp.com",
  projectId: "nova-ai-health-care",
  storageBucket: "nova-ai-health-care.firebasestorage.app",
  messagingSenderId: "751337815695",
  appId: "1:751337815695:web:a35775641c6c7faee03afa",
  measurementId: "G-SFG2NKL3L7"
};

// Initialize Firebase App
export const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Cloud Firestore
export const db = getFirestore(app);

// Initialize Firebase Storage
export const storage = getStorage(app);

export default app;

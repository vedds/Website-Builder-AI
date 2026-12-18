import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ai-website-builder-1892a.firebaseapp.com",
  projectId: "ai-website-builder-1892a",
  storageBucket: "ai-website-builder-1892a.firebasestorage.app",
  messagingSenderId: "658249356796",
  appId: "1:658249356796:web:aa28a88c41208a13750e79",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const googleProvider = provider;
export default app;

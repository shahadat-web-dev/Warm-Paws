// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // ✅ import auth

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDvvFJ2JJ2nj0aILeF-q09oGvEbRJpvOIQ",
  authDomain: "warm-paws.firebaseapp.com",
  projectId: "warm-paws",
  storageBucket: "warm-paws.firebasestorage.app",
  messagingSenderId: "350239328141",
  appId: "1:350239328141:web:c2260e3cd7183450c91fc4",
  measurementId: "G-E6TJSXK3D7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase Authentication and export it
export const auth = getAuth(app);

// ✅ Export default app (optional, for future use)
export default app;

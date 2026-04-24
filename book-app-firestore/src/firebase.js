// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCVNcoWGCemvDR8UhnV_jr8U_D9d77zsek",
  authDomain: "my-awt-cource.firebaseapp.com",
  projectId: "my-awt-cource",
  storageBucket: "my-awt-cource.firebasestorage.app",
  messagingSenderId: "985474283194",
  appId: "1:985474283194:web:bf0b1146e32776dc7c7483",
  measurementId: "G-01VTPDWVNE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore (our database)
const db = getFirestore(app);

export { db };
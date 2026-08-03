// Import the functions you need from the Firebase SDK
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDp5Z3sSGyIhApktpF-kUbCuDILQFa0X4s",
  authDomain: "fidha-58e10.firebaseapp.com",
  projectId: "fidha-58e10",
  storageBucket: "fidha-58e10.firebasestorage.app",
  messagingSenderId: "433480025594",
  appId: "1:433480025594:web:ac874f2b0bb2448f8cd043",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Export all services
export { app, auth, db, storage };
// Import Firebase modules
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your Firebase Configuration (Replace with your own details)
const firebaseConfig = {
    apiKey: "AIzaSyA3A_ExcKN7DB7W3otYAQtbzkVaqt6-YGQ",
    authDomain: "feedback-data-ec6b1.firebaseapp.com",
    projectId: "feedback-data-ec6b1",
    storageBucket: "feedback-data-ec6b1.firebasestorage.app",
    messagingSenderId: "207993318092",
    appId: "1:207993318092:web:3dadbf92c7674541ccf069"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

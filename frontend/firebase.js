// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBiPqJiiy4Omuc-RszPeceyqejYj2QTKdo",
  authDomain: "urlshortner-fe7a0.firebaseapp.com",
  projectId: "urlshortner-fe7a0",
  storageBucket: "urlshortner-fe7a0.firebasestorage.app",
  messagingSenderId: "418256893696",
  appId: "1:418256893696:web:dbb0a01ba7356d1376a5e5",
  measurementId: "G-94HSLQKQZH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Initialize Analytics (optional)
const analytics = getAnalytics(app);

export { db, analytics };
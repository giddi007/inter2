import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA2dBGz1xFcP2rJx2YuWC6R2MF9SKNx6WI",
  authDomain: "gidiprep-1a1e2.firebaseapp.com",
  projectId: "gidiprep-1a1e2", 
  "project_id": "gidiprep-1a1e2",
  storageBucket: "gidiprep-1a1e2.firebasestorage.app",
  messagingSenderId: "170064562701",
  appId: "1:170064562701:web:9706690ce7d6026f56a344",
  measurementId: "G-JNMXK6LVFL"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);

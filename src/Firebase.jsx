import { getFirestore } from 'firebase/firestore';
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyD7fxpqByrJ8wZ0IAOcFq3OclsTlEq286Q",
  authDomain: "twitter-clone-d6f56.firebaseapp.com",
  projectId: "twitter-clone-d6f56",
  storageBucket: "twitter-clone-d6f56.firebasestorage.app",
  messagingSenderId: "201385926027",
  appId: "1:201385926027:web:d694f23d9a7ba67699e38e",
  measurementId: "G-PKFKLWH4BW"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);


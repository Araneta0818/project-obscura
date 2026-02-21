import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDrJXPJk2fk2plsxhAvz7vTwXExcSTkUBg",
  authDomain: "project-obscura-25194.firebaseapp.com",
  projectId: "project-obscura-25194",
  storageBucket: "project-obscura-25194.firebasestorage.app",
  messagingSenderId: "201642624828",
  appId: "1:201642624828:web:03f8f4b2cedb91a1c50039"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
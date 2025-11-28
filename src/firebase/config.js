// Import the functions you need from Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getDatabase, ref, set } from "firebase/database";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyASubtqnkqfJr4pc0XJXjPpgH72nGais7w",
  authDomain: "kido-95aca.firebaseapp.com",
  databaseURL: "https://kido-95aca-default-rtdb.firebaseio.com",
  projectId: "kido-95aca",
  storageBucket: "kido-95aca.firebasestorage.app",
  messagingSenderId: "907291955582",
  appId: "1:907291955582:web:1976c6716e4a440d53e32f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getDatabase(app);

/**
 * Push data to Firebase Realtime Database
 * @param {string} nodeName - Root node name, e.g., "objects" or "stories"
 * @param {object} dataObj - Object data to push, key-value pairs
 */
export const pushDataToFirebase = async (nodeName, dataObj) => {
  try {
    for (let key in dataObj) {
      await set(ref(db, `${nodeName}/${key}`), dataObj[key]);
      console.log(`${key} added to ${nodeName}!`);
    }
    console.log(`All data added to ${nodeName} successfully!`);
  } catch (error) {
    console.error("Error pushing data to Firebase:", error);
  }
};

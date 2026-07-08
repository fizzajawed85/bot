import { auth, provider as googleProvider } from "./config";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithPopup, signOut } from "firebase/auth";

// Email/Password SignUp
export const signUp = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

// Email/Password Login
export const logIn = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

// Google Login
export const signInWithGoogle = () =>
  signInWithPopup(auth, googleProvider);

// Password Reset
export const forgotPassword = (email) =>
  sendPasswordResetEmail(auth, email);

// Logout
export const logOut = () => signOut(auth);

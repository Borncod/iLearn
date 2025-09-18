// Import the functions you need from the SDKs you need
//import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyARKJdUgKq5Hx7I_02kBx__VY574QheHew",
  authDomain: "ilearn-532e4.firebaseapp.com",
  projectId: "ilearn-532e4",
  storageBucket: "ilearn-532e4.firebasestorage.app",
  messagingSenderId: "1049375897143",
  appId: "1:1049375897143:web:bf09a8f5bd62e54f50b1b2",
  measurementId: "G-CEZ4XHBHMJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
export const auth = getAuth(app);
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// WARNING: REMEMBER THAT IT'S BAD PRACTICE TO STRAIGHT UP PUT IN THE APIKEY INFO
// AND EVERYTHING ELSE HERE!! IT IS BETTER TO HAVE A .ENV FILE (THAT YOU MAKE SURE IS IGNORED
// IN .gitignore) AND TO USE THAT INSTEAD.
// Here we're just putting everything straight up for convenience as an EXAMPLE!!!
// See this link for more info:
// https://www.google.com/url?sa=t&source=web&rct=j&opi=89978449&url=https://vite.dev/guide/env-and-mode&ved=2ahUKEwiOnJe2xNaQAxXWM1kFHdqxLe4QFnoECAcQAQ&usg=AOvVaw2D48h7RZRZJapSlpAzMGla
const firebaseConfig = {
  apiKey: "AIzaSyAUmu7n84F_Dv9NOr5xJ45ubGRNuztuGmY",
  authDomain: "fir-auth-f25.firebaseapp.com",
  projectId: "fir-auth-f25",
  storageBucket: "fir-auth-f25.firebasestorage.app",
  messagingSenderId: "214447785637",
  appId: "1:214447785637:web:c45b95746696ea720a2f4c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCUUhiNr7HGySUY-_hK-3mXfnbuB6Pme4w",
    authDomain: "recipe-book-6261c.firebaseapp.com",
    projectId: "recipe-book-6261c",
    storageBucket: "recipe-book-6261c.firebasestorage.app",
    messagingSenderId: "1002070797740",
    appId: "1:1002070797740:web:8f19600fee3fde657d9e09"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAmvBE3LlP4w3pP9GxTfxhTOYmUkeLG95s",
    authDomain: "fir-with-private-route-59a34.firebaseapp.com",
    projectId: "fir-with-private-route-59a34",
    storageBucket: "fir-with-private-route-59a34.firebasestorage.app",
    messagingSenderId: "461381821183",
    appId: "1:461381821183:web:57bbc1791ae44031d8a2ca",
    measurementId: "G-MM70NQRNZE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);

export { auth, analytics };
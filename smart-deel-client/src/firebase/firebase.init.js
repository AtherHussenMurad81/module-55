// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAykS9JmnPoJCO-qFuBkRrQRFmBmmr4gKI",
  authDomain: "smart-deels.firebaseapp.com",
  projectId: "smart-deels",
  storageBucket: "smart-deels.firebasestorage.app",
  messagingSenderId: "919466248989",
  appId: "1:919466248989:web:5382b435d6deb75634eff4",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

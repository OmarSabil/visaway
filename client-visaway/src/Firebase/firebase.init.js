// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD7FDMLUOZZYhTA26EUqLEdgBaXt4_dcig",
  authDomain: "b10-a10-client-side-omarsabil.firebaseapp.com",
  projectId: "b10-a10-client-side-omarsabil",
  storageBucket: "b10-a10-client-side-omarsabil.firebasestorage.app",
  messagingSenderId: "470118069922",
  appId: "1:470118069922:web:84dc844bc9861e5b3389fb",
  measurementId: "G-NQ2MXGCTX2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export {
    auth, app
}
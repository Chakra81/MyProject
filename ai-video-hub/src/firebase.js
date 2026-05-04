import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "portfolio-auth-chakra-v1",
  appId: "1:800679395851:web:adf913d0668a69319ebd0e",
  storageBucket: "portfolio-auth-chakra-v1.firebasestorage.app",
  apiKey: "AIzaSyA9nKbyXSvVVLV4uaHchoXMVzVLhZ4ORmk",
  authDomain: "portfolio-auth-chakra-v1.firebaseapp.com",
  messagingSenderId: "800679395851",
  projectNumber: "800679395851"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;

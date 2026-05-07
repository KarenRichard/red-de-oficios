import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDPbFMoMD7VH_OXGeA3gmh8Oz3dVKeoL0I",
  authDomain: "red-de-oficios-d134d.firebaseapp.com",
  projectId: "red-de-oficios-d134d",
  storageBucket: "red-de-oficios-d134d.firebasestorage.app",
  messagingSenderId: "903686243390",
  appId: "1:903686243390:web:ed766ade39820c24ab7d6f",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
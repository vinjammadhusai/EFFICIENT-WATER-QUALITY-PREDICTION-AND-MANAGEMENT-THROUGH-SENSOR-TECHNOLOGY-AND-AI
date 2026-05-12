import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAw83bd5M_sN2fvObsNH8Ffzs3isXs5R98",
  authDomain: "aquarium-wqm.firebaseapp.com",
  databaseURL: "https://aquarium-wqm-default-rtdb.firebaseio.com",
  projectId: "aquarium-wqm",
  storageBucket: "aquarium-wqm.firebasestorage.app",
  messagingSenderId: "980985606384",
  appId: "1:980985606384:web:01d23fe8b5f49cca9fd235",
  measurementId: "G-K76NSXKPMC",
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export { ref, onValue };

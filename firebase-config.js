
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBA9PZ2so5gImCCWPIQlGRRRIjdu_tVUmU",
  authDomain: "crevo-connect-2026.firebaseapp.com",
  projectId: "crevo-connect-2026",
  storageBucket: "crevo-connect-2026.firebasestorage.app",
  messagingSenderId: "685444267094",
  appId: "1:685444267094:web:4380cd5ef7b4132f078ff7",
  measurementId: "G-5QB655Z24J"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const CREVO_API_URL =
  "https://crevo-backend.onrender.com";

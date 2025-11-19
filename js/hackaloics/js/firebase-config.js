import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "hackahloics.firebaseapp.com",
  projectId: "hackahloics",
  storageBucket: "hackahloics.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const app = initializeApp(firebaseConfig);

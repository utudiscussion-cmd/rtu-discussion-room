
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import {
  getAuth,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

import {
  getDatabase
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyB7k_ah7KEiILpsKolcnOVyz-6ozECn9BM",
  authDomain: "rtu-discussion-room-fc209.firebaseapp.com",
  databaseURL: "https://rtu-discussion-room-fc209-default-rtdb.firebaseio.com",
  projectId: "rtu-discussion-room-fc209",
  storageBucket: "rtu-discussion-room-fc209.firebasestorage.app",
  messagingSenderId: "513832684706",
  appId: "1:513832684706:web:2477b1c591b03f1e17dbfb"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

export { app, auth, db, signInAnonymously };


import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCsfojDZQuwP5AaLF1crj40U9g_k1UT-OQ",
  authDomain: "saniya-998c6.firebaseapp.com",
  projectId: "saniya-998c6",
  storageBucket: "saniya-998c6.firebasestorage.app",
  messagingSenderId: "427307687281",
  appId: "1:427307687281:web:ba0bcda9bfb705f8526ad0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

export default app;

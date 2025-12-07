import { auth, db } from "./firebaseConfig.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";
import { Logger } from "./logger.js";

document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const pass = document.getElementById("pass").value;
  try {
    const res = await signInWithEmailAndPassword(auth, email, pass);
    Logger.info("Login success", res.user.uid);
  } catch (e) { alert(e.message); }
});

document.getElementById("registerForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("regEmail").value;
  const pass = document.getElementById("regPass").value;
  const isAdmin = document.getElementById("isAdmin").checked;
  try {
    const res = await createUserWithEmailAndPassword(auth, email, pass);
    await setDoc(doc(db, "users", res.user.uid), { admin: isAdmin });
    alert("Registered successfully");
    Logger.info("Registered new user", { uid: res.user.uid, admin: isAdmin });
  } catch (e) { alert(e.message); }
});

onAuthStateChanged(auth, async (u) => {
  if (!u) return;
  const snapshot = await doc(db, "users", u.uid).get();
  const data = snapshot.data();
  window.location = data?.admin ? "admin/dashboard.html" : "user/dashboard.html";
});

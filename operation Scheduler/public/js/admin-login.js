import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";


const firebaseConfig = {
  apiKey: "AIzaSyDynzOusc6LMRW-vzD4y7-u8IwKhIvsmLI",
  authDomain: "operation-scheduler-83dfd.firebaseapp.com",
  projectId: "operation-scheduler-83dfd",
  storageBucket: "operation-scheduler-83dfd.firebasestorage.app",
  messagingSenderId: "421542406531",
  appId: "1:421542406531:web:bc06b7b4cbddb8adb3aeb6",
  measurementId: "G-RYMPER77XT"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const form = document.getElementById('adminLoginForm');
const message = document.getElementById('message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

 
  if (!email.endsWith("@admin.com")) {
    message.textContent = "Only admin accounts (@admin.com) are allowed.";
    message.style.color = "orange";
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    message.textContent = "Admin login successful!";
    message.style.color = "lightgreen";
    setTimeout(() => {
      window.location.href = "admin-home.html"; // Redirect
    }, 1500);
  } catch (error) {
    message.textContent = "Login failed: " + error.message;
    message.style.color = "red";
  }
});

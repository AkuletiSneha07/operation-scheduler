import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, fetchSignInMethodsForEmail } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";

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

const form = document.getElementById('registerForm');
const message = document.getElementById('message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPass').value;
  const isAdmin = document.getElementById('isAdmin').checked;

  
  if (isAdmin && !email.endsWith('@admin.com')) {
    message.textContent = "Only admin emails (@admin.com) are allowed to register as Admin.";
    message.style.color = "orange";
    return;
  }

  try {
    
    const methods = await fetchSignInMethodsForEmail(auth, email);
    if (methods.length > 0) {
      message.textContent = "Email is already registered.";
      message.style.color = "red";
      return;
    }

    await createUserWithEmailAndPassword(auth, email, password);
    message.textContent = "Successfully Registered!";
    message.style.color = "green";
    form.reset();
  } catch (error) {
    message.textContent = "Registration failed: " + error.message;
    message.style.color = "red";
  }
});

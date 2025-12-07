import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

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
const db = getFirestore(app);

document.getElementById('doctorForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await addDoc(collection(db, 'doctors'), {
      doctorName: document.getElementById('doctorName').value,
      specialization: document.getElementById('specialization').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value
    });
    alert('Doctor added successfully.');
    e.target.reset();
  } catch (error) {
    alert('Error adding doctor: ' + error);
  }
});

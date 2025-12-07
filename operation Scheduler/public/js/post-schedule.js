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

document.getElementById('scheduleForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await addDoc(collection(db, 'schedules'), {
      otId: document.getElementById('otId').value,
      surgeryTime: document.getElementById('surgeryTime').value,
      anesthetist: document.getElementById('anesthetist').value,
      medic: document.getElementById('medic').value,
      nurse: document.getElementById('nurse').value,
      prePostEvents: document.getElementById('prePostEvents').value,
      surgeryReport: document.getElementById('surgeryReport').value,
      remarks: document.getElementById('remarks').value,
      itemsRequired: document.getElementById('itemsRequired').value
    });
    alert('Schedule posted successfully.');
    e.target.reset();
  } catch (error) {
    alert('Error posting schedule: ' + error);
  }
});
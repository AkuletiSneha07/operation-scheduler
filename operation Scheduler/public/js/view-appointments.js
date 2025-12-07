import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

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
const tableBody = document.querySelector("#appointmentsTable tbody");

async function loadAppointments() {
  const querySnapshot = await getDocs(collection(db, "appointments"));
  if (querySnapshot.empty) {
    tableBody.innerHTML = "<tr><td colspan='7'>No appointments found.</td></tr>";
    return;
  }

  querySnapshot.forEach((doc) => {
    const data = doc.data();
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${data.otId}</td>
      <td>${data.doctorName}</td>
      <td>${data.userName}</td>
      <td>${data.age}</td>
      <td>${data.gender}</td>
      <td>${data.contact}</td>
      <td>${new Date(data.appointmentTime).toLocaleString()}</td>
    `;
    tableBody.appendChild(row);
  });
}

loadAppointments();

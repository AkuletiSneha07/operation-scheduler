import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  where,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getAuth,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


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
const auth = getAuth();


function generateOTId() {
  const prefix = "OT";
  const random = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${random}`;
}


window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("otId").value = generateOTId();
  const urlParams = new URLSearchParams(window.location.search);
  const doctorName = urlParams.get("doctor");
  if (doctorName) {
    document.getElementById("doctorName").value = doctorName;
  }
});


document.getElementById("appointmentForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const appointmentTime = document.getElementById("appointmentTime").value;

  const q = query(
    collection(db, "appointments"),
    where("appointmentTime", "==", appointmentTime)
  );
  const existing = await getDocs(q);

  if (!existing.empty) {
    document.getElementById("message").textContent =
      "Selected time slot is already booked. Please choose a different time.";
    return;
  }

  
  const user = auth.currentUser;
  if (!user) {
    document.getElementById("message").textContent =
      "Please log in before booking an appointment.";
    return;
  }


  const appointment = {
    otId: document.getElementById("otId").value,
    doctorName: document.getElementById("doctorName").value,
    userName: document.getElementById("userName").value,
    age: parseInt(document.getElementById("age").value),
    gender: document.getElementById("gender").value,
    contact: document.getElementById("contact").value,
    appointmentTime: appointmentTime,
    userId: user.uid // 
  };

  try {
    await addDoc(collection(db, "appointments"), appointment);
    document.getElementById("message").textContent =
      "Appointment booked successfully!";
    document.getElementById("appointmentForm").reset();
    document.getElementById("otId").value = generateOTId();
  } catch (error) {
    console.error("Error:", error);
    document.getElementById("message").textContent =
      "Error booking appointment. Try again.";
  }
});

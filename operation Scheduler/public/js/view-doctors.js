import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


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

const doctorList = document.getElementById("doctorList");

async function loadDoctors() {
  const querySnapshot = await getDocs(collection(db, "doctors"));
  querySnapshot.forEach((doc) => {
    const data = doc.data();

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${data.doctorName}</h3>
      <p><strong>Specialization:</strong> ${data.specialization}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <button class="book-btn" onclick="location.href='book-appointment.html?doctor=${encodeURIComponent(data.doctorName)}'">
        Book Appointment
      </button>
    `;
    doctorList.appendChild(card);
  });
}

window.bookAppointment = function(name, email) {
  alert(`Booking request sent for Dr. ${name} (${email}).\n\n[This should redirect to booking form if available]`);
};

window.logout = function() {
  alert("Logged out successfully!");
  window.location.href = "../index.html";
};

loadDoctors();

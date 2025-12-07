import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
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

const searchBtn = document.getElementById("searchBtn");
const otInput = document.getElementById("otSearch");
const resultTable = document.getElementById("resultTable");
const tableBody = resultTable.querySelector("tbody");
const message = document.getElementById("message");

let currentUser = null;

onAuthStateChanged(auth, (user) => {
  if (user) {
    currentUser = user;
  } else {
    alert("Please login to view your appointments.");
    window.location.href = "../user/user-login.html";
  }
});

searchBtn.addEventListener("click", async () => {
  const otId = otInput.value.trim();
  message.textContent = "";
  resultTable.style.display = "none";
  tableBody.innerHTML = "";

  if (!otId || !currentUser) return;

  const q = query(
    collection(db, "appointments"),
    where("otId", "==", otId),
    where("userId", "==", currentUser.uid)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    message.textContent = "No appointment found with this OT ID.";
  } else {
    snapshot.forEach(doc => {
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
    resultTable.style.display = "table";
  }
});

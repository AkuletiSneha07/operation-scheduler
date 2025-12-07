import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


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
const auth = getAuth(app);

window.logout = function () {
  signOut(auth)
    .then(() => {
      alert("Logged out.");
      window.location.href = "../index.html";
    })
    .catch((error) => {
      console.error("Logout error:", error);
    });
};

window.searchSchedule = async function () {
  const otId = document.getElementById("searchInput").value.trim();
  const resultContainer = document.getElementById("resultContainer");
  resultContainer.innerHTML = "";

  if (!otId) {
    alert("Please enter OT ID.");
    return;
  }

  try {
    const querySnapshot = await getDocs(collection(db, "schedules"));
    let found = false;

    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data();
      if (data.otId.toLowerCase() === otId.toLowerCase()) {
        found = true;
        resultContainer.innerHTML = `
          <h3>Schedule Details</h3>
          <p><strong>OT ID:</strong> ${data.otId}</p>
          <p><strong>Surgery Time:</strong> ${new Date(data.surgeryTime).toLocaleString()}</p>
          <p><strong>Anesthetist:</strong> ${data.anesthetist}</p>
          <p><strong>Medic:</strong> ${data.medic || '-'}</p>
          <p><strong>Nurse:</strong> ${data.nurse || '-'}</p>
          <p><strong>Pre/Post Events:</strong> ${data.prePostEvents || '-'}</p>
          <p><strong>Remarks:</strong> ${data.remarks || '-'}</p>
        `;
      }
    });

    if (!found) {
      resultContainer.innerHTML = `<p>No operation schedule found for OT ID: <strong>${otId}</strong>.</p>`;
    }
  } catch (error) {
    console.error("Error fetching data:", error);
    alert("Failed to load schedule.");
  }
};

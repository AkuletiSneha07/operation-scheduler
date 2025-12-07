
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs, doc, deleteDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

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
const doctorTable = document.getElementById('doctorTable').querySelector('tbody');

async function loadDoctors() {
  doctorTable.innerHTML = '';
  const querySnapshot = await getDocs(collection(db, "doctors"));
  querySnapshot.forEach(docSnap => {
    const docData = docSnap.data();
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${docData.doctorName}</td>
      <td>${docData.specialization}</td>
      <td>${docData.email}</td>
      <td>${docData.phone}</td>
      <td class="action-btns">
        <button class="edit-btn" onclick="editDoctor('${docSnap.id}', '${docData.doctorName}', '${docData.specialization}', '${docData.email}', '${docData.phone}')">Edit</button>
        <button class="delete-btn" onclick="deleteDoctor('${docSnap.id}')">Delete</button>
      </td>
    `;
    doctorTable.appendChild(row);
  });
}

window.editDoctor = function(id, name, specialization, email, phone) {
  document.getElementById('editId').value = id;
  document.getElementById('editName').value = name;
  document.getElementById('editSpec').value = specialization;
  document.getElementById('editEmail').value = email;
  document.getElementById('editPhone').value = phone;
  document.getElementById('editModal').style.display = 'block';
};

window.closeModal = function () {
  document.getElementById('editModal').style.display = 'none';
};

document.getElementById('editForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('editId').value;
  const name = document.getElementById('editName').value;
  const specialization = document.getElementById('editSpec').value;
  const email = document.getElementById('editEmail').value;
  const phone = document.getElementById('editPhone').value;

  const doctorRef = doc(db, "doctors", id);
  await updateDoc(doctorRef, {
    doctorName: name,
    specialization,
    email,
    phone
  });

  alert("Doctor details updated.");
  closeModal();
  loadDoctors();
});

window.deleteDoctor = async function(id) {
  if (confirm("Are you sure you want to delete this doctor?")) {
    await deleteDoc(doc(db, "doctors", id));
    alert("Doctor deleted.");
    loadDoctors();
  }
};

loadDoctors();

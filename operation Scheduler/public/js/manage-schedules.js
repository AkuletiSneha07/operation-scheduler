import {
  initializeApp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore, collection, getDocs, deleteDoc, doc, updateDoc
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
const scheduleTable = document.getElementById('scheduleTable').querySelector('tbody');
const modal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');

async function loadSchedules() {
  scheduleTable.innerHTML = '';
  const querySnapshot = await getDocs(collection(db, "schedules"));
  querySnapshot.forEach(docSnap => {
    const schedule = docSnap.data();
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${schedule.otId}</td>
      <td>${schedule.surgeryTime}</td>
      <td>${schedule.anesthetist}</td>
      <td>${schedule.medic || '-'}</td>
      <td>${schedule.nurse || '-'}</td>
      <td>${schedule.prePostEvents || '-'}</td>
      <td>${schedule.remarks || '-'}</td>
      <td class="action-btns">
        <button class="edit-btn" onclick="editSchedule('${docSnap.id}', '${schedule.otId}', '${schedule.surgeryTime}', '${schedule.anesthetist}', '${schedule.medic}', '${schedule.nurse}', \`${schedule.prePostEvents}\`, \`${schedule.remarks}\`)">Edit</button>
        <button class="delete-btn" onclick="deleteSchedule('${docSnap.id}')">Delete</button>
      </td>
    `;
    scheduleTable.appendChild(row);
  });
}
window.editSchedule = function (id, otId, surgeryTime, anesthetist, medic, nurse, events, remarks) {
  document.getElementById('editId').value = id;
  document.getElementById('editOtId').value = otId;
  document.getElementById('editSurgeryTime').value = surgeryTime;
  document.getElementById('editAnesthetist').value = anesthetist;
  document.getElementById('editMedic').value = medic;
  document.getElementById('editNurse').value = nurse;
  document.getElementById('editEvents').value = events;
  document.getElementById('editRemarks').value = remarks;
  modal.style.display = 'block';
};

window.closeModal = function () {
  modal.style.display = 'none';
};

window.deleteSchedule = async function (id) {
  if (confirm("Are you sure you want to delete this schedule?")) {
    await deleteDoc(doc(db, "schedules", id));
    alert("Schedule deleted.");
    loadSchedules();
  }
};

editForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.getElementById('editId').value;
  const scheduleRef = doc(db, "schedules", id);

  await updateDoc(scheduleRef, {
    otId: document.getElementById('editOtId').value,
    surgeryTime: document.getElementById('editSurgeryTime').value,
    anesthetist: document.getElementById('editAnesthetist').value,
    medic: document.getElementById('editMedic').value,
    nurse: document.getElementById('editNurse').value,
    prePostEvents: document.getElementById('editEvents').value,
    remarks: document.getElementById('editRemarks').value
  });

  alert("Schedule updated successfully.");
  modal.style.display = 'none';
  loadSchedules();
});

loadSchedules();

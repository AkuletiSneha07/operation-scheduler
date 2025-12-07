import { db } from "./firebaseConfig.js";
import { collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";
import { Logger } from "./logger.js";

const form = document.getElementById("addPatientForm");
const list = document.getElementById("patientList");

async function loadPatients() {
  list.innerHTML = "";
  (await getDocs(collection(db, "patients"))).forEach(d => {
    const li = document.createElement("li");
    const pt = d.data();
    li.textContent = `${pt.pid} — ${pt.pname}`;
    list.appendChild(li);
  });
}

form.onsubmit = async e => {
  e.preventDefault();
  const patient = { pname: form.pname.value, pid: form.pid.value };
  await addDoc(collection(db, "patients"), patient);
  Logger.info("Patient added", patient);
  form.reset();
  loadPatients();
};

loadPatients();

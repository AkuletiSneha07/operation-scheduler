import { signOut } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
import { auth } from "./firebaseConfig.js";
import { Logger } from "./logger.js";
document.getElementById("logout").onclick = () => {
  signOut(auth).then(() => {
    Logger.info("Admin signed out");
    window.location = "../index.html";
  });
};

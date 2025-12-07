import { auth } from "./firebaseConfig.js";
import { signOut } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
import { Logger } from "./js/logger.js";

document.getElementById("logout").onclick = () => {
  signOut(auth).then(() => {
    Logger.info("User signed out");
    window.location = "../index.html";
  });
};

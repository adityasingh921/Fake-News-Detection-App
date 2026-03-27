// 🔥 Firebase Config (replace with your real config)
const firebaseConfig = {
  apiKey: "YOUR_REAL_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// 🔐 Signup
function signup() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (!email || !password) {
        alert("Enter email & password ❗");
        return;
    }

    firebase.auth().createUserWithEmailAndPassword(email, password)
    .then(() => {
        alert("Signup Successful ✅");
        window.location.href = "dashboard.html"; // redirect
    })
    .catch(err => alert(err.message));
}

// 🔓 Login
function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    firebase.auth().signInWithEmailAndPassword(email, password)
    .then(() => {
        alert("Login Successful ✅");
        window.location.href = "dashboard.html"; // redirect
    })
    .catch(err => alert(err.message));
}
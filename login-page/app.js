 // paste exact config you got from Firebase console
const firebaseConfig = {
  apiKey: "AIzaSyB7m-Xc5aYj72htJsO7yWRVRse37zz2JMo",
  authDomain: "quickaid-bc3b1.firebaseapp.com",
  projectId: "quickaid-bc3b1",
  storageBucket: "quickaid-bc3b1.firebasestorage.app",
  messagingSenderId: "778337543353",
  appId: "1:778337543353:web:ff95a085f1587559b6a768",
  measurementId: "G-WYEC1ZHBBY"
};

// Initialize (compat)
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const userInfo = document.getElementById("userInfo");

loginBtn.addEventListener("click", () => {
  // use popup (works on localhost). If popup blocked, try redirect.
  auth.signInWithPopup(provider)
    .then(result => {
      // signed in
      console.log("Signed in:", result.user);
      //redireted imediately after succesful login
            window.location.href = "../frontend/home.html";

    })
    .catch(err => {
      console.error("SignIn error:", err);
      alert("SignIn error: " + err.code + " — " + err.message);
    });
});

logoutBtn.addEventListener("click", () => {
  auth.signOut();
});

// update UI on auth state change
auth.onAuthStateChanged(user => {
  if (user) {
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
    userInfo.innerHTML = `
      <img src="${user.photoURL || ''}" width="64" style="border-radius:50%;margin-bottom:8px"><br>
      <strong>${user.displayName || ''}</strong><br>
      ${user.email || ''}
    `;
  } else {
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
    userInfo.innerHTML = '';
  }
});

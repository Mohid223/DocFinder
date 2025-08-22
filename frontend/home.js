// firebase auth check
firebase.auth().onAuthStateChanged(user => {
    if (!user) {
      // agar login nahi hai to wapas login page par bhej do
      window.location.href = "../login-page/login.html"; // ya tumhara login page jo bhi hai
    }
  });

    
   const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
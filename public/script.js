const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtnn = document.getElementById('login');
registerBtn.addEventListener('click', ()=>{
  container.classList.add("active");
})
loginBtnn.addEventListener('click', ()=>{
  container.classList.remove("active");
})

// 📍 تسجيل حساب
const signupForm = document.querySelector(".sign-up form");
const signupName = document.getElementById("signup-name");
const signupEmail = document.getElementById("signup-email");
const signupPassword = document.getElementById("signup-password");

// 📍 تسجيل الدخول
const loginForm = document.querySelector(".sign-in form");
const loginEmail = document.getElementById("login-email");
const loginPassword = document.getElementById("login-passwrod");

// 📍 تسجيل حساب
signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const res = await fetch("/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: signupName.value,
      email: signupEmail.value,
      password: signupPassword.value
    })
  });

  const data = await res.json();
  alert(data.message);
});

// 📍 تسجيل الدخول
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const res = await fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: loginEmail.value,
      password: loginPassword.value
    })
  });

  const data = await res.json();

  if (res.ok) {
    alert(data.message);
    window.location.href = "/dashboard"; // يوجه لموقع المقهى
  } else {
    alert(data.message);
  }
});

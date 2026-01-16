document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const error = document.getElementById("error");

  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();

    const user = document.getElementById("usuario").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
      localStorage.setItem("admin", "true");
      window.location.href = "admin.html";
    } else {
      error.textContent = "Usuario o contraseña incorrectos";
    }
  });
});

const form = document.getElementById("formContacto");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valido = true;

  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const comentario = document.getElementById("comentario");

  const errorNombre = document.getElementById("errorNombre");
  const errorCorreo = document.getElementById("errorCorreo");
  const errorComentario = document.getElementById("errorComentario");

  // Limpiar errores
  errorNombre.textContent = "";
  errorCorreo.textContent = "";
  errorComentario.textContent = "";

  // VALIDACIÓN NOMBRE
  if (nombre.value.trim() === "") {
    errorNombre.textContent = "El nombre es obligatorio.";
    valido = false;
  } else if (nombre.value.length > 100) {
    errorNombre.textContent = "Máximo 100 caracteres.";
    valido = false;
  }

  // VALIDACIÓN CORREO
  const regexCorreo = /^[a-zA-Z0-9._%+-]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/;

  if (correo.value.trim() === "") {
    errorCorreo.textContent = "El correo es obligatorio.";
    valido = false;
  } else if (!regexCorreo.test(correo.value)) {
    errorCorreo.textContent = "Ingrese un correo valido.";
    valido = false;
  }

  // VALIDACIÓN COMENTARIO
  if (comentario.value.trim() === "") {
    errorComentario.textContent = "El comentario es obligatorio.";
    valido = false;
  } else if (comentario.value.length > 500) {
    errorComentario.textContent = "Máximo 500 caracteres.";
    valido = false;
  }

  if (valido) {
    alert("Mensaje enviado correctamente.");
    form.reset();
  }
});

document.querySelectorAll(".product-card button")
  .forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Producto agregado");
    });
  });

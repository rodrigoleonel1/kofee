// Menú hamburguesa (mobile)
const menu = document.querySelector("#menu-movil");

function abrirMenu() {
  menu.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function cerrarMenu() {
  menu.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

document.querySelector("#abrir-menu").addEventListener("click", abrirMenu);
document.querySelector("#cerrar-menu").addEventListener("click", cerrarMenu);

document.querySelectorAll("#menu-movil a").forEach((link) => {
  link.addEventListener("click", cerrarMenu);
});

const form = document.querySelector("#form-contacto");
const aviso = document.querySelector("#aviso-contacto");

let avisoTimer;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = form.nombre.value.trim();
  aviso.hidden = false;
  aviso.textContent = nombre
    ? `Gracias, ${nombre}. Tu mensaje fue recibido.`
    : "Gracias. Tu mensaje fue recibido.";

  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => {
    aviso.hidden = true;
  }, 3000);

  form.reset();
});

form.addEventListener("input", () => {
  clearTimeout(avisoTimer);
  aviso.hidden = true;
});

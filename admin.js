const seccionSelect = document.getElementById("seccion");
const formularioDiv = document.getElementById("formulario");
const listaDiv = document.getElementById("listaPublicaciones");

let publicaciones = JSON.parse(localStorage.getItem("publicaciones")) || {};

seccionSelect.addEventListener("change", mostrarFormulario);

function mostrarFormulario() {
  const seccion = seccionSelect.value;
  formularioDiv.innerHTML = "";

  if (!seccion) return;

  let campos = "";

  if (seccion === "banners") {
    campos = `
      <input type="text" id="titulo" placeholder="Título del banner">
      <textarea id="texto" placeholder="Texto del banner"></textarea>
      <input type="text" id="imagen" placeholder="URL de imagen">
    `;
  } else if (seccion === "noticias" || seccion === "eventos") {
    campos = `
      <input type="text" id="titulo" placeholder="Título">
      <textarea id="texto" placeholder="Contenido"></textarea>
      <input type="text" id="imagen" placeholder="URL de imagen (opcional)">
    `;
  } else if (seccion === "directorio") {
    campos = `
      <input type="text" id="nombre" placeholder="Nombre del lugar">
      <input type="text" id="contacto" placeholder="Contacto">
      <input type="text" id="ubicacion" placeholder="Ubicación">
      <input type="text" id="mapa" placeholder="Enlace de Google Maps">
    `;
  }

  formularioDiv.innerHTML = campos + `<button id="guardar">Guardar</button>`;
  document.getElementById("guardar").addEventListener("click", guardarPublicacion);
}

function guardarPublicacion() {
  const seccion = seccionSelect.value;
  if (!publicaciones[seccion]) publicaciones[seccion] = [];

  const nueva = {};

  if (seccion === "directorio") {
    nueva.nombre = document.getElementById("nombre").value;
    nueva.contacto = document.getElementById("contacto").value;
    nueva.ubicacion = document.getElementById("ubicacion").value;
    nueva.mapa = document.getElementById("mapa").value;
  } else {
    nueva.titulo = document.getElementById("titulo").value;
    nueva.texto = document.getElementById("texto")?.value || "";
    nueva.imagen = document.getElementById("imagen")?.value || "";
  }

  publicaciones[seccion].push(nueva);
  localStorage.setItem("publicaciones", JSON.stringify(publicaciones));
  mostrarPublicaciones(seccion);
}

function mostrarPublicaciones(seccion) {
  listaDiv.innerHTML = "";
  if (!publicaciones[seccion]) return;
  publicaciones[seccion].forEach((pub) => {
    const div = document.createElement("div");
    div.classList.add("publicacion-item");
    if (seccion === "directorio") {
      div.innerHTML = `<h4>${pub.nombre}</h4><p>Contacto: ${pub.contacto}</p><p>Ubicación: ${pub.ubicacion}</p><a href="${pub.mapa}" target="_blank">Ver mapa</a>`;
    } else {
      div.innerHTML = `<h4>${pub.titulo}</h4><p>${pub.texto}</p>${pub.imagen ? `<img src="${pub.imagen}">` : ""}`;
    }
    listaDiv.appendChild(div);
  });
}

// --- Función genérica para guardar en localStorage ---
function guardar(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// --- BANNERS ---
function agregarBanner() {
  const titulo = document.getElementById('bannerTitulo').value;
  const texto = document.getElementById('bannerTexto').value;
  const imgInput = document.getElementById('bannerImagen');
  const reader = new FileReader();
  reader.onload = () => {
    const banners = JSON.parse(localStorage.getItem('banners')) || [];
    banners.push({ titulo, texto, imagen: reader.result });
    guardar('banners', banners);
    mostrarBanners();
  };
  if (imgInput.files[0]) reader.readAsDataURL(imgInput.files[0]);
}

function mostrarBanners() {
  const cont = document.getElementById('listaBanners');
  const banners = JSON.parse(localStorage.getItem('banners')) || [];
  cont.innerHTML = banners.map((b, i) => `
    <div class="item">
      <h3>${b.titulo}</h3><p>${b.texto}</p>
      <img src="${b.imagen}" alt="banner">
      <button onclick="eliminarBanner(${i})">Eliminar</button>
    </div>
  `).join('');
}
function eliminarBanner(i) {
  const banners = JSON.parse(localStorage.getItem('banners')) || [];
  banners.splice(i, 1); guardar('banners', banners); mostrarBanners();
}

// --- NOTICIAS ---
function agregarNoticia() {
  const titulo = document.getElementById('noticiaTitulo').value;
  const texto = document.getElementById('noticiaTexto').value;
  const imgInput = document.getElementById('noticiaImagen');
  const reader = new FileReader();
  reader.onload = () => {
    const noticias = JSON.parse(localStorage.getItem('noticias')) || [];
    noticias.push({ titulo, texto, imagen: reader.result });
    guardar('noticias', noticias); mostrarNoticias();
  };
  if (imgInput.files[0]) reader.readAsDataURL(imgInput.files[0]);
}
function mostrarNoticias() {
  const cont = document.getElementById('listaNoticias');
  const noticias = JSON.parse(localStorage.getItem('noticias')) || [];
  cont.innerHTML = noticias.map((n, i) => `
    <div class="item">
      <h3>${n.titulo}</h3><p>${n.texto}</p>
      ${n.imagen ? `<img src="${n.imagen}">` : ''}
      <button onclick="eliminarNoticia(${i})">Eliminar</button>
    </div>
  `).join('');
}
function eliminarNoticia(i) {
  const noticias = JSON.parse(localStorage.getItem('noticias')) || [];
  noticias.splice(i, 1); guardar('noticias', noticias); mostrarNoticias();
}

// --- EVENTOS ---
function agregarEvento() {
  const titulo = document.getElementById('eventoTitulo').value;
  const texto = document.getElementById('eventoTexto').value;
  const fecha = document.getElementById('eventoFecha').value;
  const imgInput = document.getElementById('eventoImagen');
  const reader = new FileReader();
  reader.onload = () => {
    const eventos = JSON.parse(localStorage.getItem('eventos')) || [];
    eventos.push({ titulo, texto, fecha, imagen: reader.result });
    guardar('eventos', eventos); mostrarEventos();
  };
  if (imgInput.files[0]) reader.readAsDataURL(imgInput.files[0]);
}
function mostrarEventos() {
  const cont = document.getElementById('listaEventos');
  const eventos = JSON.parse(localStorage.getItem('eventos')) || [];
  cont.innerHTML = eventos.map((e, i) => `
    <div class="item">
      <h3>${e.titulo}</h3><p>${e.texto}</p><small>${e.fecha}</small>
      ${e.imagen ? `<img src="${e.imagen}">` : ''}
      <button onclick="eliminarEvento(${i})">Eliminar</button>
    </div>
  `).join('');
}
function eliminarEvento(i) {
  const eventos = JSON.parse(localStorage.getItem('eventos')) || [];
  eventos.splice(i, 1); guardar('eventos', eventos); mostrarEventos();
}

// --- GALERÍA ---
function agregarGaleria() {
  const input = document.getElementById('galeriaImagen');
  const files = Array.from(input.files);
  const galeria = JSON.parse(localStorage.getItem('galeria')) || [];
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = () => {
      galeria.push({ imagen: reader.result });
      guardar('galeria', galeria); mostrarGaleria();
    };
    reader.readAsDataURL(file);
  });
}
function mostrarGaleria() {
  const cont = document.getElementById('listaGaleria');
  const galeria = JSON.parse(localStorage.getItem('galeria')) || [];
  cont.innerHTML = galeria.map((g, i) => `
    <div class="item"><img src="${g.imagen}"><button onclick="eliminarFoto(${i})">❌</button></div>
  `).join('');
}
function eliminarFoto(i) {
  const galeria = JSON.parse(localStorage.getItem('galeria')) || [];
  galeria.splice(i, 1); guardar('galeria', galeria); mostrarGaleria();
}

// Inicializar vistas
window.onload = () => {
  mostrarBanners();
  mostrarNoticias();
  mostrarEventos();
  mostrarGaleria();
};

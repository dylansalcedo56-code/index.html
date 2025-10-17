/* ==== Navegación y utilidades ==== */
function navegar(pagina) {
  window.location.href = pagina;
  document.title = "Nuevo Título de la Página";
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ==== Dato aleatorio (con typewriter) ==== */
function mostrarDato() {
  const datos = [
    "🌊 Cada minuto se vierte un camión de basura plástica en el océano.",
    "🔁 Solo el 9% del plástico en el mundo ha sido reciclado.",
    "🔥 La quema de basura contribuye al cambio climático.",
    "🚯 El 80% de la basura marina proviene de actividades terrestres.",
    "🐢 Más de 100.000 animales mueren al año por desechos plásticos."
  ];
  const indice = Math.floor(Math.random() * datos.length);
  const el = document.getElementById("datoBasura");
  if (!el) return;
  el.textContent = "";
  typewriter(el, datos[indice]);
}

/* ==== Soluciones extra ==== */
function mostrarMasSoluciones() {
  const contenedor = document.getElementById("solucionesExtra");
  if (!contenedor) return;

  const solucionesExtra = [
    "🌿 Usá bolsas de tela reutilizables.",
    "📦 Reutilizá cajas y envoltorios.",
    "🚴‍♂️ Reducí el uso del auto para bajar emisiones.",
    "🔌 Ahorrá energía para reducir la huella de carbono.",
    "🛍️ Comprá a granel y evitá sobreempaquetados."
  ];

  let html = "<ul class='checklist small'>";
  for (let i = 0; i < solucionesExtra.length; i++) {
    html += `<li>${solucionesExtra[i]}</li>`;
  }
  html += "</ul>";
  contenedor.innerHTML = html;
}

/* ==== Validación de formulario con storage ==== */
function validarFormulario() {
  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const mensaje = document.getElementById("mensaje").value.trim();

  if (!nombre || !correo || !mensaje) {
    toast("❌ Todos los campos son obligatorios.");
    return false;
  }

  if (!correo.includes("@") || !correo.includes(".")) {
    toast("⚠️ Ingresá un correo válido.");
    return false;
  }

  const usuario = { nombre, correo, mensaje };
  guardarUsuario(usuario);

  const ok = document.getElementById("mensajeExito");
  if (ok) {
    ok.textContent = "✅ ¡Gracias por registrarte! Te contactaremos pronto.";
    ok.classList.add("show");
    setTimeout(() => ok.classList.remove("show"), 5000);
  }
  document.getElementById("formContacto").reset();
  return false;
}

function guardarUsuario(usuario) {
  let registros = JSON.parse(localStorage.getItem("usuarios")) || [];
  registros.push(usuario);
  localStorage.setItem("usuarios", JSON.stringify(registros));
}

function mostrarRegistros() {
  const registros = JSON.parse(localStorage.getItem("usuarios")) || [];
  if (registros.length === 0) {
    console.log("No hay registros aún.");
    return;
  }
  console.log("Usuarios registrados:");
  registros.forEach((user, index) => {
    console.log(`${index + 1}. ${user.nombre} (${user.correo}) - ${user.mensaje}`);
  });
}

/* ==== Animaciones de entrada (on-scroll) ==== */
const io = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add("in");
    });
  },
  { threshold: 0.12 }
);
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
});

/* ==== Hamburguesa / menú mobile ==== */
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");
  if (btn && menu) {
    btn.addEventListener("click", () => {
      btn.classList.toggle("open");
      menu.classList.toggle("open");
    });
  }
});

/* ==== Slider hero ==== */
let currentSlide = 0;
let sliderTimer = null;

function showSlide(n) {
  const slides = Array.from(document.querySelectorAll(".hero .slide"));
  if (slides.length === 0) return;
  currentSlide = (n + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("current", i === currentSlide));
  updateDots();
}

function nextSlide() { showSlide(currentSlide + 1); }
function prevSlide() { showSlide(currentSlide - 1); }

function buildDots() {
  const dotsC = document.getElementById("sliderDots");
  const slides = document.querySelectorAll(".hero .slide");
  if (!dotsC) return;
  dotsC.innerHTML = "";
  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.className = "dot";
    b.addEventListener("click", () => {
      showSlide(i);
      restartSlider();
    });
    dotsC.appendChild(b);
  });
}

function updateDots() {
  const dots = document.querySelectorAll(".dot");
  dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
}

function startSlider() {
  if (sliderTimer) clearInterval(sliderTimer);
  sliderTimer = setInterval(nextSlide, 5500);
}
function restartSlider() {
  clearInterval(sliderTimer);
  startSlider();
}

document.addEventListener("DOMContentLoaded", () => {
  const prev = document.getElementById("prevSlide");
  const next = document.getElementById("nextSlide");
  if (prev) prev.addEventListener("click", () => { prevSlide(); restartSlider(); });
  if (next) next.addEventListener("click", () => { nextSlide(); restartSlider(); });
  buildDots();
  startSlider();
});

/* ==== Modal de video ==== */
document.addEventListener("DOMContentLoaded", () => {
  const open = document.getElementById("openVideo");
  const modal = document.getElementById("videoModal");
  const close = document.getElementById("closeVideo");
  const frame = document.getElementById("ytFrame");
  if (!modal || !open || !close) return;

  open.addEventListener("click", () => {
    modal.showModal();
    // Autoplay al abrir
    frame.src += (frame.src.includes("?") ? "&" : "?") + "autoplay=1";
  });
  close.addEventListener("click", () => {
    modal.close();
    // Cortar reproducción
    const src = frame.src.replace("&autoplay=1", "").replace("?autoplay=1", "");
    frame.src = src;
  });
  modal.addEventListener("click", (e) => {
    const dialogRect = modal.querySelector(".video-wrap").getBoundingClientRect();
    if (e.clientX < dialogRect.left || e.clientX > dialogRect.right ||
        e.clientY < dialogRect.top || e.clientY > dialogRect.bottom) {
      close.click();
    }
  });
});

/* ==== TikTok ==== */
function redirigir() {
  window.open(
    "https://www.tiktok.com/@promo259911?_t=ZM-90W01KscN36&_r=1",
    "_blank"
  );
}
 /* ==== Instagram ==== */
function redirigir() {
  window.open(
    "https://www.instagram.com/poruncabin9_maslimpio?igsh=eGJwaDE5dG5vaDlx",
    "_blank"
  );
}

/* ==== Accordion ==== */
function toggleAccordion(btn) {
  const expanded = btn.getAttribute("aria-expanded") === "true";
  btn.setAttribute("aria-expanded", String(!expanded));
  const panel = btn.nextElementSibling;
  panel.style.maxHeight = expanded ? null : panel.scrollHeight + "px";
  if (!expanded) mostrarMasSoluciones();
}

/* ==== Typewriter + microanimaciones ==== */
function typewriter(el, text, speed = 18) {
  let i = 0;
  const id = setInterval(() => {
    el.textContent += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(id);
  }, speed);
}

function microShake(btn) {
  btn.classList.remove("shake");
  void btn.offsetWidth; // reflow
  btn.classList.add("shake");
}

/* ==== Toast simple ==== */
function toast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 300);
  }, 2500);
}

/* ==== Contadores (información) ==== */
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".num[data-count]");
  const io2 = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.count, 10);
        const dur = 1400;
        const start = performance.now();
        const animate = (ts) => {
          const p = Math.min((ts - start) / dur, 1);
          el.textContent = Math.floor(target * p).toLocaleString("es-AR");
          if (p < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        io2.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => io2.observe(c));
});

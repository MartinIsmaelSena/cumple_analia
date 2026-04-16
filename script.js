let claveCorrecta = "240207";
let intento = 0;
let i = 0;

// 🚀 INICIO
window.addEventListener("DOMContentLoaded", () => {

  // 🐞 debug
  window.onerror = function(e) {
    console.log("Error detectado:", e);
  }

  // 🌙 modo oscuro
  let modo = localStorage.getItem("modo");

  if (!modo) {
    document.body.classList.add("dark");
    localStorage.setItem("modo", "dark");
  } else {
    document.body.classList.add(modo);
  }

  actualizarBoton();

  // 🔓 asegurar input activo
  document.getElementById("inputClave").disabled = false;

  // 💖 SI YA ELIGIÓ "SIEMPRE"
  if (localStorage.getItem("respuesta") === "siempre") {

    let contenedor = document.getElementById("clave");

    let mensaje = document.createElement("p");
    mensaje.innerText = "💖 Qué lindo verte de nuevo...";
    mensaje.style.marginTop = "10px";
    mensaje.style.opacity = "0.8";

    contenedor.appendChild(mensaje);
  }

});

// 🔁 cambiar modo
function toggleModo() {
  let body = document.body;

  if (body.classList.contains("dark")) {
    body.classList.remove("dark");
    localStorage.setItem("modo", "light");
  } else {
    body.classList.add("dark");
    localStorage.setItem("modo", "dark");
  }

  actualizarBoton();
}

// 🔘 texto botón
function actualizarBoton() {
  let btn = document.getElementById("btnModo");
  if (!btn) return;

  btn.innerText = document.body.classList.contains("dark")
    ? "☀️ Modo claro"
    : "🌙 Modo oscuro";
}

// 🔐 VALIDAR
function validar() {
  let input = document.getElementById("inputClave").value;

  if (input === claveCorrecta) {

    let flash = document.getElementById("flash");
    flash.style.opacity = 1;

    setTimeout(() => {
      flash.style.transition = "opacity 1s";
      flash.style.opacity = 0;
    }, 200);

    setTimeout(() => {
      document.getElementById("clave").classList.remove("active");
      document.getElementById("exp").classList.add("active");

      setTimeout(() => escribir(), 500);
    }, 800);

  } else {

    intento++;

    let pista = document.getElementById("pista");
    let error = document.getElementById("error");
    let inputBox = document.getElementById("inputClave");

    if (intento === 1) {
      pista.innerText = "Pista: 2....7";
      pista.style.display = "inline-block";
    }

    else if (intento === 2) {
      error.innerText = "No sos Analia";
    }

    else if (intento >= 3) {
      error.innerText = "Ya listo, no sos Analia. Dejá de joder!";
      inputBox.disabled = true;
    }

    error.style.animation = "none";
    error.offsetHeight;
    error.style.animation = "aparecerError 0.3s ease";

    inputBox.style.animation = "none";
    inputBox.offsetHeight;
    inputBox.style.animation = "shake 0.3s";
  }
}

// 💌 MENSAJE
let textos = [
"Hola...",
"Si estás viendo esto…\nes porque hoy no es un día cualquiera.\n\nHoy es tu día.",
"Y aunque seguramente ya te dijeron muchas cosas…\nyo quería decirte algo a mi manera…",
"Espero que este día esté lleno de todo lo lindo que das siempre:\nalegría, cariño y esa forma tan especial que tenés de estar para los demás.",
"No te das una idea de lo importante que sos.\n\nNo solo para mí… sino para muchas personas que tienen la suerte de cruzarse con vos.",
"Sos de esas personas que no pasan desapercibidas.\nDe esas que dejan huellas… de las que no se borran.",
"Y yo…\nyo me siento un afortunado.",
"Afortunado de poder compartir momentos con vos,\nde reírnos, de hablar, de coincidir…",
"Porque cada instante con vos\nse vuelve un recuerdo que vale la pena guardar.",
"Hay personas que aparecen…\ny sin hacer ruido,\nte cambian un poquito la vida.",
"Y vos sos una de ellas.",
"Gracias por ser como sos.\nPor lo que das, incluso sin darte cuenta.",
"Te quiero un montón ❤️",
"De verdad… mucho.",
"Y si algún día dudás de lo que valés…\nvolvés acá…\ny te acordás de todo lo que sos…\ny de lo mucho que significás.",
"Feliz cumpleaños 🎉",
"(Esperá un segundo...)"
];

// ✍️ escribir
function escribirTexto(el, texto, index = 0) {
  let velocidad = (i === 0) ? 60 : 25;

  if (index < texto.length) {
    el.innerHTML += texto.charAt(index);
    setTimeout(() => escribirTexto(el, texto, index + 1), velocidad);
  }
}

// 🎧 escribir + música
function escribir() {
  let el = document.getElementById("texto");
  el.innerHTML = "";

  if (i === 0) {
    let audio = document.getElementById("musica");
    audio.volume = 0;
    audio.play().catch(() => {});

    let vol = 0;
    let fade = setInterval(() => {
      if (vol < 0.4) {
        vol += 0.02;
        audio.volume = vol;
      } else {
        clearInterval(fade);
      }
    }, 200);
  }

  escribirTexto(el, textos[i]);
}

// 👉 siguiente
function next() {
  i++;

  if (i === textos.length - 1) {
    escribir();

    setTimeout(() => {
      document.getElementById("exp").classList.remove("active");
      document.getElementById("final").classList.add("active");
    }, 2500);

  } else if (i < textos.length) {
    escribir();
  } else {
    document.getElementById("exp").classList.remove("active");
    document.getElementById("final").classList.add("active");
  }
}

// 💾 respuesta
function responder(opcion) {
  localStorage.setItem("respuesta", opcion);

  // ocultar pantalla actual
  document.getElementById("final").classList.remove("active");

  let mensaje = document.getElementById("mensajeFinal");

  if (opcion === "siempre") {
    mensaje.innerText = "💖 Me alegra que quieras quedarte...\n\nEsta página siempre va a estar para vos.";
  } else {
    mensaje.innerText = "🎂 Gracias por vivir este momento...\n\nEspero que te haya alegrado el dia un poquito más.";
  }

  // mostrar despedida
  document.getElementById("despedida").classList.add("active");
}

function reiniciar() {
  let despedida = document.getElementById("despedida");
  let exp = document.getElementById("exp");

  // 🌫️ animación salida
  despedida.classList.add("disolver-out");

  // ⏳ esperar a que termine animación
  setTimeout(() => {

    despedida.classList.remove("active", "disolver-out");

    i = 0;

    // 👉 preparar entrada
    exp.classList.add("active", "disolver-in");

    escribir();

    // limpiar clase después
    setTimeout(() => {
      exp.classList.remove("disolver-in");
    }, 1400);

  }, 1200); // ⬅️ mismo tiempo que el CSS
}


function salir() {

  document.body.innerHTML = `
    <div style="display:flex;justify-content:center;align-items:center;height:100vh;text-align:center;">
      <h2 class="gracias">💖 Gracias por estar... por existir.</h2>
    </div>
  `;

  // ⏳ esperar y volver
  setTimeout(() => {
    location.reload();
  }, 3500);
}

// 💖 efectos
let elementos = ["💖", "🎂", "🎉", "✨"];

setInterval(() => {
  let e = document.createElement("div");
  e.className = "corazon";
  e.innerText = elementos[Math.floor(Math.random() * elementos.length)];
  e.style.left = Math.random() * 100 + "vw";

  document.body.appendChild(e);
  setTimeout(() => e.remove(), 8000);
}, 500);

// 💫 partículas
setInterval(() => {
  let p = document.createElement("div");
  p.className = "particula";
  p.style.left = Math.random() * 100 + "vw";

  document.body.appendChild(p);
  setTimeout(() => p.remove(), 10000);
}, 200);

function reaccion(tipo) {
  let cont = document.getElementById("respuestaReaccion");

  if (tipo === "amor") {
    cont.innerHTML = `
      <p>💖 Sabía que te iba a gustar...</p>
      <img src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif" width="200">
    `;
  }

  else if (tipo === "emocion") {
    cont.innerHTML = `
      <p>🥹 Bueno… misión cumplida entonces</p>
      <img src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif" width="200">
    `;
  }

  else if (tipo === "cursi") {
    cont.innerHTML = `
      <p>😏 Y sí… pero te gustó igual</p>
      <img src="https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif" width="200">
    `;
  }
}
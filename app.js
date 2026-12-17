let indiceActual = parseInt(localStorage.getItem("leccion") || "0");
let xp = parseInt(localStorage.getItem("xp") || "0");
let completadas = JSON.parse(localStorage.getItem("completadas") || "[]");

// Estructura de Mundos y Rangos (fácil de ampliar en futuras actualizaciones)
const mundos = [
  {
    nombre: "Mundo 1: Lógica y Pseudocódigo",
    rangoPremio: "🥉 Desarrolladora Bronce I",
    inicio: 0,
    fin: 3 // Lecciones 1 a 4 (índice 3 es el reto de cierre del mundo)
  },
  {
    nombre: "Mundo 2: Variables y Datos en Python",
    rangoPremio: "🥉 Desarrolladora Bronce II",
    inicio: 4,
    fin: 10 // Lecciones 5 a 11
  },
  {
    nombre: "Mundo 3: Decisiones Inteligentes (if/else)",
    rangoPremio: "🥈 Desarrolladora Plata I",
    inicio: 11,
    fin: 16 // Lecciones 12 a 17
  },
  {
    nombre: "Mundo 4: Listas, Bucles y Proyecto",
    rangoPremio: "🥇 Desarrolladora Oro I",
    inicio: 17,
    fin: 21 // Lecciones 18 a 22
  }
];

function iniciar() {
  actualizarUI();
  renderizarMapa();
  mostrarVista("inicio");
}

function mostrarVista(nombre) {
  document.querySelectorAll(".vista").forEach(v => v.classList.add("oculto"));
  document.getElementById(`vista-${nombre}`).classList.remove("oculto");
  if (nombre === "mapa") renderizarMapa();
}

function abrirLeccionActual() {
  mostrarVista("estudio");
  cargarLeccion();
}

function abrirLeccionEspecifica(indice) {
  indiceActual = indice;
  mostrarVista("estudio");
  cargarLeccion();
}

function renderizarMapa() {
  const contenedor = document.getElementById("contenedor-mapa");
  contenedor.innerHTML = "";

  mundos.forEach((mundo) => {
    const card = document.createElement("div");
    card.className = "mundo-card";

    const mundoSuperado = completadas.includes(mundo.fin);
    const estadoRango = mundoSuperado ? `✅ ${mundo.rangoPremio}` : `Meta: ${mundo.rangoPremio}`;

    let htmlNodos = `<div class="mundo-header">
      <span class="mundo-titulo">${mundo.nombre}</span>
      <span class="mundo-rango">${estadoRango}</span>
    </div><div class="nodos-lista">`;

    for (let i = mundo.inicio; i <= mundo.fin && i < lecciones.length; i++) {
      const lec = lecciones[i];
      const estaHecha = completadas.includes(i);
      const esJefeFinal = (i === mundo.fin);
      const icono = estaHecha ? "✅" : (esJefeFinal ? "🏆" : "⭐");
      const claseExtra = estaHecha ? "completado" : (esJefeFinal ? "evaluacion" : "");

      htmlNodos += `
        <button class="nodo-item ${claseExtra}" onclick="abrirLeccionEspecifica(${i})">
          <span>${icono} ${lec.titulo}</span>
          <span>${estaHecha ? "Repasar" : (esJefeFinal ? "Evaluación" : "Jugar")} ➡</span>
        </button>`;
    }

    htmlNodos += `</div>`;
    card.innerHTML = htmlNodos;
    contenedor.appendChild(card);
  });
}

function calcularRango() {
  let rango = "🌱 Aprendiz Jandev";
  mundos.forEach((m) => {
    if (completadas.includes(m.fin)) {
      rango = m.rangoPremio;
    }
  });
  return rango;
}

function cargarLeccion() {
  if (indiceActual < 0) indiceActual = 0;
  if (indiceActual >= lecciones.length) indiceActual = lecciones.length - 1;
  localStorage.setItem("leccion", indiceActual);

  const lec = lecciones[indiceActual];
  const yaCompletada = completadas.includes(indiceActual);

  document.getElementById("titulo-leccion").innerText = lec.titulo;
  document.getElementById("teoria").innerText = lec.teoria;
  document.getElementById("instruccion").innerText = lec.instruccion;
  document.getElementById("feedback").className = "oculto";

  document.getElementById("indicador-leccion").innerText = `${indiceActual + 1} / ${lecciones.length}`;
  document.getElementById("btn-anterior").disabled = indiceActual === 0;
  document.getElementById("btn-siguiente").disabled = indiceActual === lecciones.length - 1;

  const badgeOk = document.getElementById("estado-completado");
  if (yaCompletada) badgeOk.classList.remove("oculto");
  else badgeOk.classList.add("oculto");

  const secOpciones = document.getElementById("modo-opciones");
  const secCodigo = document.getElementById("modo-codigo");
  const badge = document.getElementById("badge-tipo");

  if (lec.tipo === "pseudocodigo") {
    badge.innerText = "🧩 Pseudocódigo";
    secOpciones.classList.remove("oculto");
    secCodigo.classList.add("oculto");

    const contenedor = document.getElementById("lista-opciones");
    contenedor.innerHTML = "";
    lec.opciones.forEach((op) => {
      const btn = document.createElement("button");
      btn.className = "btn-opcion";
      btn.innerText = op.texto;
      btn.onclick = () => evaluarOpcion(op);
      contenedor.appendChild(btn);
    });
  } else {
    badge.innerText = "🐍 Python";
    secOpciones.classList.add("oculto");
    secCodigo.classList.remove("oculto");
    document.getElementById("codigo").value = lec.codigoInicial;
  }
}

function registrarAcierto(mensajeExtra) {
  const fb = document.getElementById("feedback");
  fb.classList.remove("oculto", "correcto", "error");
  fb.classList.add("correcto");

  const mundoCompletado = mundos.find(m => m.fin === indiceActual);
  let avisoAscenso = "";
  if (mundoCompletado && !completadas.includes(indiceActual)) {
    avisoAscenso = `<br><br>🎉 <strong>¡ASCENSO DE RANGO!</strong> Ahora eres <strong>${mundoCompletado.rangoPremio}</strong>`;
  }

  const botonSiguiente = indiceActual < lecciones.length - 1
    ? `<button onclick="irSiguiente()">Siguiente lección ➡</button>`
    : `<button onclick="mostrarVista('mapa')">🗺️ Volver al Mapa</button>`;

  if (!completadas.includes(indiceActual)) {
    completadas.push(indiceActual);
    localStorage.setItem("completadas", JSON.stringify(completadas));
    sumarXP(50);
    document.getElementById("estado-completado").classList.remove("oculto");
    fb.innerHTML = `<strong>✅ ¡Excelente! (+50 XP)</strong><br>${mensajeExtra}${avisoAscenso}<br>${botonSiguiente}`;
  } else {
    fb.innerHTML = `<strong>✅ ¡Correcto! (Modo repaso)</strong><br>${mensajeExtra}<br>${botonSiguiente}`;
  }
}

function evaluarOpcion(opcion) {
  if (opcion.correcta) {
    registrarAcierto(opcion.feedback);
  } else {
    const fb = document.getElementById("feedback");
    fb.classList.remove("oculto", "correcto", "error");
    fb.classList.add("error");
    fb.innerHTML = `<strong>❌ Casi, revisemos por qué:</strong><br>${opcion.feedback}`;
  }
}

function insertar(texto) {
  const area = document.getElementById("codigo");
  const inicio = area.selectionStart;
  const fin = area.selectionEnd;
  area.value = area.value.substring(0, inicio) + texto + area.value.substring(fin);
  area.focus();
  area.selectionStart = area.selectionEnd = inicio + texto.length;
}

document.getElementById("btn-ejecutar").addEventListener("click", () => {
  const codigoUsuario = document.getElementById("codigo").value;
  const lec = lecciones[indiceActual];
  const resultado = lec.evaluar(codigoUsuario);

  if (resultado.ok) {
    registrarAcierto("Lo lograste a la perfección.");
  } else {
    const fb = document.getElementById("feedback");
    fb.classList.remove("oculto", "correcto", "error");
    fb.classList.add("error");
    fb.innerHTML = `<strong>❌ Revisemos qué pasó:</strong><br>${resultado.error}<br><br><strong>💡 Cómo hacerlo:</strong><br>${lec.explicacion}`;
  }
});

function sumarXP(cantidad) {
  xp += cantidad;
  localStorage.setItem("xp", xp);
  actualizarUI();
}

function irAnterior() {
  if (indiceActual > 0) {
    indiceActual--;
    cargarLeccion();
  }
}

function irSiguiente() {
  if (indiceActual < lecciones.length - 1) {
    indiceActual++;
    cargarLeccion();
  }
}

function actualizarUI() {
  const nivel = Math.floor(xp / 100) + 1;
  const progreso = xp % 100;
  document.getElementById("nivel").innerText = `Nivel ${nivel}`;
  document.getElementById("xp-text").innerText = `${xp} XP`;
  document.getElementById("xp-fill").style.width = `${progreso}%`;
  document.getElementById("rango-actual").innerText = calcularRango();
}

// BLOQUE CARTITA DE SINCERATE

document.getElementById("form-sincerate").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = document.getElementById("form-sincerate");
  const estado = document.getElementById("estado-envio");
  const textoEnvio = document.getElementById("texto-envio");

  const tema = document.getElementById("input-tema").value;
  const animo = document.getElementById("input-animo").value;
  const mensaje = document.getElementById("input-mensaje").value;

  const formData = new FormData();
  formData.append("access_key", "43e10cb1-6f49-44f2-a12d-7c204fead5ab");
  formData.append("subject", `💌 Sincérate Jandev'Py - ${animo}`);
  formData.append("from_name", "Janeth (Jandev'Py)");
  formData.append("Tema", tema);
  formData.append("Estado_de_animo", animo);
  formData.append("Progreso", `Nivel ${Math.floor(xp / 100) + 1} (${xp} XP)`);
  formData.append("Mensaje", mensaje);

  form.classList.add("oculto");
  estado.classList.remove("oculto");
  textoEnvio.innerText = "Enviando tu cartita...";

  const endpoint = ["https:/", "api.web3forms.com", "submit"].join("/");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (response.ok) {
      textoEnvio.innerHTML = "✅ <strong>¡Cartita recibida!</strong><br>Gracias por sincerarte, lo leeré muy pronto para ayudarte.";
      form.reset();
    } else {
      textoEnvio.innerHTML = `❌ Error: ${data.message}`;
    }
  } catch (error) {
    textoEnvio.innerHTML = "❌ Sin conexión a internet. Conéctate un momento para enviar tu cartita.";
  }

  setTimeout(() => {
    estado.classList.add("oculto");
    form.classList.remove("oculto");
  }, 3500);
});

let eventoInstalacion = null;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  eventoInstalacion = e;
  const btnInstalar = document.getElementById("btn-instalar-pwa");
  if (btnInstalar) btnInstalar.classList.remove("oculto");
});

async function instalarPWA() {
  if (!eventoInstalacion) return;
  eventoInstalacion.prompt();
  const { outcome } = await eventoInstalacion.userChoice;
  if (outcome === "accepted") {
    document.getElementById("btn-instalar-pwa").classList.add("oculto");
  }
  eventoInstalacion = null;
}


iniciar();

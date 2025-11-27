// js/app.js
import { Chofer, Colonia, Ruta, Incidencia } from "./models.js";

class AppChofer {
  constructor() {
    // Datos simulados por ahora
    this.chofer = new Chofer(1, "Juan Pérez", "Unidad 05", "Mañana");
    this.colonias = [
      new Colonia(1, "Colonia Centro", "Zona comercial principal"),
      new Colonia(2, "Colonia Hidalgo", "Zona residencial"),
      new Colonia(3, "Colonia Reforma", "Zona residencial"),
    ];
    this.ruta = new Ruta(1, new Date(), this.chofer, this.colonias);
    this.incidencias = [];

    // Elementos del DOM
    this.infoChofer = document.getElementById("infoChofer");
    this.listaColonias = document.getElementById("listaColonias");
    this.modalFondo = document.getElementById("modalFondo");
    this.mensajeIncidencia = document.getElementById("mensajeIncidencia");
    this.btnIncidencia = document.getElementById("btnIncidencia");
    this.btnCerrarModal = document.getElementById("btnCerrarModal");
    this.btnEnviarIncidencia = document.getElementById("btnEnviarIncidencia");

    this.incidenciaSeleccionada = null;
  }

  iniciar() {
    console.log("AppChofer iniciando..."); // para comprobar
    this.mostrarInfoChofer();
    this.mostrarColonias();
    this.configurarEventosIncidencias();
  }

  mostrarInfoChofer() {
    const c = this.chofer;
    this.infoChofer.innerHTML = `
      <div><strong>Chofer:</strong> ${c.nombre}</div>
      <div><strong>Camión:</strong> ${c.camion}</div>
      <div><strong>Turno:</strong> ${c.turno}</div>
    `;
  }

  mostrarColonias() {
    this.listaColonias.innerHTML = "";

    this.colonias.forEach(colonia => {
      const card = document.createElement("article");
      card.className = "colonia-card";
      card.dataset.id = colonia.id;

      card.innerHTML = `
        <div class="colonia-titulo">${colonia.nombre}</div>
        <div class="colonia-detalle">${colonia.descripcion}</div>
        <div class="colonia-estado">Estado: ${this.traducirEstado(colonia.estado)}</div>
        <div class="colonia-botones">
          <button class="btn-atendida">✅ Atendida</button>
          <button class="btn-no-atendida">🚫 No atendida</button>
        </div>
        <div class="mensaje"></div>
      `;

      const btnAtendida = card.querySelector(".btn-atendida");
      const btnNoAtendida = card.querySelector(".btn-no-atendida");
      const mensaje = card.querySelector(".mensaje");
      const estadoTexto = card.querySelector(".colonia-estado");

      btnAtendida.addEventListener("click", () => {
        colonia.estado = "atendida";
        estadoTexto.textContent = "Estado: Atendida";
        mensaje.textContent = "Colonia marcada como ATENDIDA.";
      });

      btnNoAtendida.addEventListener("click", () => {
        colonia.estado = "no_atendida";
        estadoTexto.textContent = "Estado: No atendida";
        mensaje.textContent = "Colonia marcada como NO atendida.";
      });

      this.listaColonias.appendChild(card);
    });
  }

  traducirEstado(estado) {
    if (estado === "atendida") return "Atendida";
    if (estado === "no_atendida") return "No atendida";
    return "Pendiente";
  }

  configurarEventosIncidencias() {
    this.btnIncidencia.addEventListener("click", () => {
      this.modalFondo.style.display = "flex";
      this.mensajeIncidencia.textContent = "";
      this.incidenciaSeleccionada = null;
    });

    this.btnCerrarModal.addEventListener("click", () => {
      this.modalFondo.style.display = "none";
    });

    document.querySelectorAll(".modal-opciones button").forEach(btn => {
      btn.addEventListener("click", () => {
        this.incidenciaSeleccionada = btn.dataset.tipo;
        this.mensajeIncidencia.textContent =
          "Incidencia seleccionada: " + this.incidenciaSeleccionada;
      });
    });

    this.btnEnviarIncidencia.addEventListener("click", () => {
      if (!this.incidenciaSeleccionada) {
        this.mensajeIncidencia.textContent =
          "Por favor, selecciona un tipo de incidencia.";
        return;
      }

      const inc = new Incidencia(
        Date.now(),
        this.incidenciaSeleccionada,
        "",
        new Date(),
        this.ruta.id,
        null
      );

      this.incidencias.push(inc);
      console.log("Incidencias:", this.incidencias);

      this.mensajeIncidencia.textContent =
        "Incidencia enviada: " + this.incidenciaSeleccionada;

      setTimeout(() => {
        this.modalFondo.style.display = "none";
      }, 1200);
    });
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const app = new AppChofer();
  app.iniciar();
});

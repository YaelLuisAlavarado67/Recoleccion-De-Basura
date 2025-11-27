// js/admin.js
import { Chofer, Colonia, Ruta, Incidencia } from "./models.js";

class AdminApp {
  constructor() {
    // Por ahora simulamos los mismos datos que en app.js
    this.chofer = new Chofer(1, "Juan Pérez", "Unidad 05", "Mañana");
    this.colonias = [
      new Colonia(1, "Colonia Centro", "Zona comercial principal", "atendida"),
      new Colonia(2, "Colonia Hidalgo", "Zona residencial", "no_atendida"),
      new Colonia(3, "Colonia Reforma", "Zona residencial", "pendiente"),
    ];
    this.ruta = new Ruta(1, new Date(), this.chofer, this.colonias);

    // Incidencias simuladas
    this.incidencias = [
      new Incidencia(
        1,
        "Falla mecánica",
        "Camión se detuvo en Colonia Hidalgo",
        new Date(),
        this.ruta.id,
        2
      ),
      new Incidencia(
        2,
        "Bloqueo",
        "Calle cerrada en Colonia Reforma",
        new Date(),
        this.ruta.id,
        3
      ),
    ];

    // Elementos del DOM
    this.resumenDia = document.getElementById("resumenDia");
    this.tablaColoniasAdmin = document.getElementById("tablaColoniasAdmin");
    this.listaIncidencias = document.getElementById("listaIncidencias");
  }

  iniciar() {
    this.mostrarResumen();
    this.mostrarColoniasAdmin();
    this.mostrarIncidencias();
  }

  mostrarResumen() {
    const total = this.colonias.length;
    const atendidas = this.colonias.filter(c => c.estado === "atendida").length;
    const noAtendidas = this.colonias.filter(c => c.estado === "no_atendida").length;
    const pendientes = this.colonias.filter(c => c.estado === "pendiente").length;

    this.resumenDia.innerHTML = `
      <div>Total de colonias: <strong>${total}</strong></div>
      <div>Atendidas: <strong>${atendidas}</strong></div>
      <div>No atendidas: <strong>${noAtendidas}</strong></div>
      <div>Pendientes: <strong>${pendientes}</strong></div>
      <div>Chofer: <strong>${this.chofer.nombre}</strong></div>
      <div>Camión: <strong>${this.chofer.camion}</strong></div>
    `;
  }

  mostrarColoniasAdmin() {
    let html = `
      <table border="1" cellpadding="6" cellspacing="0" style="width:100%; background:white; border-collapse:collapse;">
        <thead>
          <tr>
            <th>ID</th>
            <th>Colonia</th>
            <th>Descripción</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
    `;

    this.colonias.forEach(c => {
      html += `
        <tr>
          <td>${c.id}</td>
          <td>${c.nombre}</td>
          <td>${c.descripcion}</td>
          <td>${this.traducirEstado(c.estado)}</td>
        </tr>
      `;
    });

    html += `</tbody></table>`;
    this.tablaColoniasAdmin.innerHTML = html;
  }

  mostrarIncidencias() {
    if (this.incidencias.length === 0) {
      this.listaIncidencias.innerHTML = "<p>No hay incidencias reportadas.</p>";
      return;
    }

    let html = "";
    this.incidencias.forEach(inc => {
      const colonia = this.colonias.find(c => c.id === inc.coloniaId);
      html += `
        <article class="colonia-card">
          <div><strong>Tipo:</strong> ${inc.tipo}</div>
          <div><strong>Ruta:</strong> ${inc.rutaId}</div>
          <div><strong>Colonia:</strong> ${colonia ? colonia.nombre : "N/A"}</div>
          <div><strong>Fecha y hora:</strong> ${new Date(inc.fechaHora).toLocaleString()}</div>
        </article>
      `;
    });

    this.listaIncidencias.innerHTML = html;
  }

  traducirEstado(estado) {
    if (estado === "atendida") return "Atendida";
    if (estado === "no_atendida") return "No atendida";
    return "Pendiente";
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const admin = new AdminApp();
  admin.iniciar();
});

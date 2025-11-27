// js/models.js

export class Chofer {
  constructor(id, nombre, camion, turno) {
    this.id = id;
    this.nombre = nombre;
    this.camion = camion;
    this.turno = turno;
  }
}

export class Colonia {
  constructor(id, nombre, descripcion, estado = "pendiente") {
    this.id = id;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.estado = estado; // 'pendiente' | 'atendida' | 'no_atendida'
  }
}

export class Ruta {
  constructor(id, fecha, chofer, colonias = []) {
    this.id = id;
    this.fecha = fecha;
    this.chofer = chofer;       // instancia de Chofer
    this.colonias = colonias;   // array de Colonia
  }
}

export class Incidencia {
  constructor(id, tipo, descripcion, fechaHora, rutaId, coloniaId = null) {
    this.id = id;
    this.tipo = tipo;
    this.descripcion = descripcion;
    this.fechaHora = fechaHora;
    this.rutaId = rutaId;
    this.coloniaId = coloniaId;
  }
}

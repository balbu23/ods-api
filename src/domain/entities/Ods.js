class Ods {
  constructor({ id, numero, nombre, descripcion, color, createdAt, updatedAt }) {
    this.id = id;
    this.numero = numero;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.color = color;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

module.exports = Ods;

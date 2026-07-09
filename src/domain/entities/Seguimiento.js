class Seguimiento {
  constructor({ id, indicadorId, paisId, anio, valor, fuente, createdAt, updatedAt }) {
    this.id = id;
    this.indicadorId = indicadorId;
    this.paisId = paisId;
    this.anio = anio;
    this.valor = valor;
    this.fuente = fuente;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

module.exports = Seguimiento;

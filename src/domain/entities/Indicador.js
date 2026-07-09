class Indicador {
  constructor({ id, metaId, codigo, descripcion, unidadMedida, createdAt, updatedAt }) {
    this.id = id;
    this.metaId = metaId;
    this.codigo = codigo;
    this.descripcion = descripcion;
    this.unidadMedida = unidadMedida;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

module.exports = Indicador;

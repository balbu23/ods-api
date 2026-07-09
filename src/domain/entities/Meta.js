class Meta {
  constructor({ id, odsId, codigo, descripcion, createdAt, updatedAt }) {
    this.id = id;
    this.odsId = odsId;
    this.codigo = codigo;
    this.descripcion = descripcion;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

module.exports = Meta;

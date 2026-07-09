class SeguimientoService {
  constructor(seguimientoRepository, indicadorRepository, paisRepository) {
    this.seguimientoRepository = seguimientoRepository;
    this.indicadorRepository = indicadorRepository;
    this.paisRepository = paisRepository;
  }

  async getAll(filters) {
    return this.seguimientoRepository.findAll(filters);
  }

  async getById(id) {
    const seguimiento = await this.seguimientoRepository.findById(id);
    if (!seguimiento) throw new Error('Seguimiento no encontrado');
    return seguimiento;
  }

  async create(data) {
    if (!data.indicadorId || !data.paisId || !data.anio || data.valor === undefined) {
      throw new Error('Los campos indicadorId, paisId, anio y valor son obligatorios');
    }
    const indicador = await this.indicadorRepository.findById(data.indicadorId);
    if (!indicador) throw new Error('El indicador indicado (indicadorId) no existe');
    const pais = await this.paisRepository.findById(data.paisId);
    if (!pais) throw new Error('El país indicado (paisId) no existe');
    return this.seguimientoRepository.create(data);
  }

  async update(id, data) {
    await this.getById(id);
    return this.seguimientoRepository.update(id, data);
  }

  async delete(id) {
    await this.getById(id);
    return this.seguimientoRepository.delete(id);
  }
}

module.exports = SeguimientoService;

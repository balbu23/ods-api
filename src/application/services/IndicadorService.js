class IndicadorService {
  constructor(indicadorRepository, metaRepository) {
    this.indicadorRepository = indicadorRepository;
    this.metaRepository = metaRepository;
  }

  async getAll(metaId) {
    return this.indicadorRepository.findAll(metaId);
  }

  async getById(id) {
    const indicador = await this.indicadorRepository.findById(id);
    if (!indicador) throw new Error('Indicador no encontrado');
    return indicador;
  }

  async create(data) {
    if (!data.metaId || !data.codigo || !data.descripcion) {
      throw new Error('Los campos metaId, codigo y descripcion son obligatorios');
    }
    const meta = await this.metaRepository.findById(data.metaId);
    if (!meta) throw new Error('La meta indicada (metaId) no existe');
    return this.indicadorRepository.create(data);
  }

  async update(id, data) {
    await this.getById(id);
    if (data.metaId) {
      const meta = await this.metaRepository.findById(data.metaId);
      if (!meta) throw new Error('La meta indicada (metaId) no existe');
    }
    return this.indicadorRepository.update(id, data);
  }

  async delete(id) {
    await this.getById(id);
    return this.indicadorRepository.delete(id);
  }
}

module.exports = IndicadorService;

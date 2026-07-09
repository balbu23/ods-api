class MetaService {
  constructor(metaRepository, odsRepository) {
    this.metaRepository = metaRepository;
    this.odsRepository = odsRepository;
  }

  async getAll(odsId) {
    return this.metaRepository.findAll(odsId);
  }

  async getById(id) {
    const meta = await this.metaRepository.findById(id);
    if (!meta) throw new Error('Meta no encontrada');
    return meta;
  }

  async create(data) {
    if (!data.odsId || !data.codigo || !data.descripcion) {
      throw new Error('Los campos odsId, codigo y descripcion son obligatorios');
    }
    const ods = await this.odsRepository.findById(data.odsId);
    if (!ods) throw new Error('El ODS indicado (odsId) no existe');
    return this.metaRepository.create(data);
  }

  async update(id, data) {
    await this.getById(id);
    if (data.odsId) {
      const ods = await this.odsRepository.findById(data.odsId);
      if (!ods) throw new Error('El ODS indicado (odsId) no existe');
    }
    return this.metaRepository.update(id, data);
  }

  async delete(id) {
    await this.getById(id);
    return this.metaRepository.delete(id);
  }
}

module.exports = MetaService;

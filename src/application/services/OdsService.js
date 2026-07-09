class OdsService {
  constructor(odsRepository) {
    this.odsRepository = odsRepository;
  }

  async getAll() {
    return this.odsRepository.findAll();
  }

  async getById(id) {
    const ods = await this.odsRepository.findById(id);
    if (!ods) throw new Error('ODS no encontrado');
    return ods;
  }

  async create(data) {
    if (!data.numero || !data.nombre) {
      throw new Error('Los campos numero y nombre son obligatorios');
    }
    return this.odsRepository.create(data);
  }

  async update(id, data) {
    await this.getById(id);
    return this.odsRepository.update(id, data);
  }

  async delete(id) {
    await this.getById(id);
    return this.odsRepository.delete(id);
  }
}

module.exports = OdsService;

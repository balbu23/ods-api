class PaisService {
  constructor(paisRepository) {
    this.paisRepository = paisRepository;
  }

  async getAll() {
    return this.paisRepository.findAll();
  }

  async getById(id) {
    const pais = await this.paisRepository.findById(id);
    if (!pais) throw new Error('País no encontrado');
    return pais;
  }

  async create(data) {
    if (!data.nombre || !data.codigoIso) {
      throw new Error('Los campos nombre y codigoIso son obligatorios');
    }
    return this.paisRepository.create(data);
  }

  async update(id, data) {
    await this.getById(id);
    return this.paisRepository.update(id, data);
  }

  async delete(id) {
    await this.getById(id);
    return this.paisRepository.delete(id);
  }
}

module.exports = PaisService;

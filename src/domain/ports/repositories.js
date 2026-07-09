/**
 * Puertos (interfaces) del dominio.
 * La capa de infraestructura debe implementar estos contratos.
 * Esto es lo que permite la arquitectura hexagonal: el dominio
 * no sabe nada de Postgres, solo conoce estos métodos.
 */

class OdsRepositoryPort {
  async findAll() { throw new Error('Método no implementado: findAll'); }
  async findById(id) { throw new Error('Método no implementado: findById'); }
  async create(data) { throw new Error('Método no implementado: create'); }
  async update(id, data) { throw new Error('Método no implementado: update'); }
  async delete(id) { throw new Error('Método no implementado: delete'); }
}

class MetaRepositoryPort {
  async findAll(odsId) { throw new Error('Método no implementado: findAll'); }
  async findById(id) { throw new Error('Método no implementado: findById'); }
  async create(data) { throw new Error('Método no implementado: create'); }
  async update(id, data) { throw new Error('Método no implementado: update'); }
  async delete(id) { throw new Error('Método no implementado: delete'); }
}

class IndicadorRepositoryPort {
  async findAll(metaId) { throw new Error('Método no implementado: findAll'); }
  async findById(id) { throw new Error('Método no implementado: findById'); }
  async create(data) { throw new Error('Método no implementado: create'); }
  async update(id, data) { throw new Error('Método no implementado: update'); }
  async delete(id) { throw new Error('Método no implementado: delete'); }
}

class PaisRepositoryPort {
  async findAll() { throw new Error('Método no implementado: findAll'); }
  async findById(id) { throw new Error('Método no implementado: findById'); }
  async create(data) { throw new Error('Método no implementado: create'); }
  async update(id, data) { throw new Error('Método no implementado: update'); }
  async delete(id) { throw new Error('Método no implementado: delete'); }
}

class SeguimientoRepositoryPort {
  async findAll(filters) { throw new Error('Método no implementado: findAll'); }
  async findById(id) { throw new Error('Método no implementado: findById'); }
  async create(data) { throw new Error('Método no implementado: create'); }
  async update(id, data) { throw new Error('Método no implementado: update'); }
  async delete(id) { throw new Error('Método no implementado: delete'); }
}

module.exports = {
  OdsRepositoryPort,
  MetaRepositoryPort,
  IndicadorRepositoryPort,
  PaisRepositoryPort,
  SeguimientoRepositoryPort
};

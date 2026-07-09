const { IndicadorRepositoryPort } = require('../../domain/ports/repositories');
const Indicador = require('../../domain/entities/Indicador');

class PostgresIndicadorRepository extends IndicadorRepositoryPort {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  toEntity(row) {
    return new Indicador({
      id: row.id,
      metaId: row.meta_id,
      codigo: row.codigo,
      descripcion: row.descripcion,
      unidadMedida: row.unidad_medida,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    });
  }

  async findAll(metaId) {
    if (metaId) {
      const result = await this.pool.query(
        'SELECT * FROM indicadores WHERE meta_id = $1 ORDER BY codigo ASC',
        [metaId]
      );
      return result.rows.map((row) => this.toEntity(row));
    }
    const result = await this.pool.query('SELECT * FROM indicadores ORDER BY id ASC');
    return result.rows.map((row) => this.toEntity(row));
  }

  async findById(id) {
    const result = await this.pool.query('SELECT * FROM indicadores WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return this.toEntity(result.rows[0]);
  }

  async create({ metaId, codigo, descripcion, unidadMedida }) {
    const result = await this.pool.query(
      `INSERT INTO indicadores (meta_id, codigo, descripcion, unidad_medida)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [metaId, codigo, descripcion, unidadMedida]
    );
    return this.toEntity(result.rows[0]);
  }

  async update(id, { metaId, codigo, descripcion, unidadMedida }) {
    const result = await this.pool.query(
      `UPDATE indicadores SET meta_id = $1, codigo = $2, descripcion = $3, unidad_medida = $4, updated_at = NOW()
       WHERE id = $5 RETURNING *`,
      [metaId, codigo, descripcion, unidadMedida, id]
    );
    if (result.rows.length === 0) return null;
    return this.toEntity(result.rows[0]);
  }

  async delete(id) {
    const result = await this.pool.query('DELETE FROM indicadores WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  }
}

module.exports = PostgresIndicadorRepository;

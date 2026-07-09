const { MetaRepositoryPort } = require('../../domain/ports/repositories');
const Meta = require('../../domain/entities/Meta');

class PostgresMetaRepository extends MetaRepositoryPort {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  toEntity(row) {
    return new Meta({
      id: row.id,
      odsId: row.ods_id,
      codigo: row.codigo,
      descripcion: row.descripcion,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    });
  }

  async findAll(odsId) {
    if (odsId) {
      const result = await this.pool.query(
        'SELECT * FROM metas WHERE ods_id = $1 ORDER BY codigo ASC',
        [odsId]
      );
      return result.rows.map((row) => this.toEntity(row));
    }
    const result = await this.pool.query('SELECT * FROM metas ORDER BY id ASC');
    return result.rows.map((row) => this.toEntity(row));
  }

  async findById(id) {
    const result = await this.pool.query('SELECT * FROM metas WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return this.toEntity(result.rows[0]);
  }

  async create({ odsId, codigo, descripcion }) {
    const result = await this.pool.query(
      `INSERT INTO metas (ods_id, codigo, descripcion) VALUES ($1, $2, $3) RETURNING *`,
      [odsId, codigo, descripcion]
    );
    return this.toEntity(result.rows[0]);
  }

  async update(id, { odsId, codigo, descripcion }) {
    const result = await this.pool.query(
      `UPDATE metas SET ods_id = $1, codigo = $2, descripcion = $3, updated_at = NOW()
       WHERE id = $4 RETURNING *`,
      [odsId, codigo, descripcion, id]
    );
    if (result.rows.length === 0) return null;
    return this.toEntity(result.rows[0]);
  }

  async delete(id) {
    const result = await this.pool.query('DELETE FROM metas WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  }
}

module.exports = PostgresMetaRepository;

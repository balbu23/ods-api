const { PaisRepositoryPort } = require('../../domain/ports/repositories');
const Pais = require('../../domain/entities/Pais');

class PostgresPaisRepository extends PaisRepositoryPort {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  toEntity(row) {
    return new Pais({
      id: row.id,
      nombre: row.nombre,
      codigoIso: row.codigo_iso,
      createdAt: row.created_at
    });
  }

  async findAll() {
    const result = await this.pool.query('SELECT * FROM paises ORDER BY nombre ASC');
    return result.rows.map((row) => this.toEntity(row));
  }

  async findById(id) {
    const result = await this.pool.query('SELECT * FROM paises WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return this.toEntity(result.rows[0]);
  }

  async create({ nombre, codigoIso }) {
    const result = await this.pool.query(
      `INSERT INTO paises (nombre, codigo_iso) VALUES ($1, $2) RETURNING *`,
      [nombre, codigoIso]
    );
    return this.toEntity(result.rows[0]);
  }

  async update(id, { nombre, codigoIso }) {
    const result = await this.pool.query(
      `UPDATE paises SET nombre = $1, codigo_iso = $2 WHERE id = $3 RETURNING *`,
      [nombre, codigoIso, id]
    );
    if (result.rows.length === 0) return null;
    return this.toEntity(result.rows[0]);
  }

  async delete(id) {
    const result = await this.pool.query('DELETE FROM paises WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  }
}

module.exports = PostgresPaisRepository;

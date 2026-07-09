const { OdsRepositoryPort } = require('../../domain/ports/repositories');
const Ods = require('../../domain/entities/Ods');

class PostgresOdsRepository extends OdsRepositoryPort {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  toEntity(row) {
    return new Ods({
      id: row.id,
      numero: row.numero,
      nombre: row.nombre,
      descripcion: row.descripcion,
      color: row.color,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    });
  }

  async findAll() {
    const result = await this.pool.query('SELECT * FROM ods ORDER BY numero ASC');
    return result.rows.map((row) => this.toEntity(row));
  }

  async findById(id) {
    const result = await this.pool.query('SELECT * FROM ods WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return this.toEntity(result.rows[0]);
  }

  async create({ numero, nombre, descripcion, color }) {
    const result = await this.pool.query(
      `INSERT INTO ods (numero, nombre, descripcion, color)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [numero, nombre, descripcion, color]
    );
    return this.toEntity(result.rows[0]);
  }

  async update(id, { numero, nombre, descripcion, color }) {
    const result = await this.pool.query(
      `UPDATE ods SET numero = $1, nombre = $2, descripcion = $3, color = $4, updated_at = NOW()
       WHERE id = $5 RETURNING *`,
      [numero, nombre, descripcion, color, id]
    );
    if (result.rows.length === 0) return null;
    return this.toEntity(result.rows[0]);
  }

  async delete(id) {
    const result = await this.pool.query('DELETE FROM ods WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  }
}

module.exports = PostgresOdsRepository;

const { SeguimientoRepositoryPort } = require('../../domain/ports/repositories');
const Seguimiento = require('../../domain/entities/Seguimiento');

class PostgresSeguimientoRepository extends SeguimientoRepositoryPort {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  toEntity(row) {
    return new Seguimiento({
      id: row.id,
      indicadorId: row.indicador_id,
      paisId: row.pais_id,
      anio: row.anio,
      valor: Number(row.valor),
      fuente: row.fuente,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    });
  }

  async findAll({ indicadorId, paisId } = {}) {
    const condiciones = [];
    const valores = [];

    if (indicadorId) {
      valores.push(indicadorId);
      condiciones.push(`indicador_id = $${valores.length}`);
    }
    if (paisId) {
      valores.push(paisId);
      condiciones.push(`pais_id = $${valores.length}`);
    }

    const where = condiciones.length ? `WHERE ${condiciones.join(' AND ')}` : '';
    const result = await this.pool.query(
      `SELECT * FROM seguimientos ${where} ORDER BY anio DESC`,
      valores
    );
    return result.rows.map((row) => this.toEntity(row));
  }

  async findById(id) {
    const result = await this.pool.query('SELECT * FROM seguimientos WHERE id = $1', [id]);
    if (result.rows.length === 0) return null;
    return this.toEntity(result.rows[0]);
  }

  async create({ indicadorId, paisId, anio, valor, fuente }) {
    const result = await this.pool.query(
      `INSERT INTO seguimientos (indicador_id, pais_id, anio, valor, fuente)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [indicadorId, paisId, anio, valor, fuente]
    );
    return this.toEntity(result.rows[0]);
  }

  async update(id, { indicadorId, paisId, anio, valor, fuente }) {
    const result = await this.pool.query(
      `UPDATE seguimientos SET indicador_id = $1, pais_id = $2, anio = $3, valor = $4, fuente = $5, updated_at = NOW()
       WHERE id = $6 RETURNING *`,
      [indicadorId, paisId, anio, valor, fuente, id]
    );
    if (result.rows.length === 0) return null;
    return this.toEntity(result.rows[0]);
  }

  async delete(id) {
    const result = await this.pool.query('DELETE FROM seguimientos WHERE id = $1 RETURNING id', [id]);
    return result.rows.length > 0;
  }
}

module.exports = PostgresSeguimientoRepository;

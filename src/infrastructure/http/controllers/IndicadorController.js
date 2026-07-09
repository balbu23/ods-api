class IndicadorController {
  constructor(indicadorService) {
    this.indicadorService = indicadorService;
    this.getAll = this.getAll.bind(this);
    this.getById = this.getById.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
  }

  async getAll(req, res) {
    try {
      const indicadores = await this.indicadorService.getAll(req.query.metaId);
      res.json(indicadores);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const indicador = await this.indicadorService.getById(req.params.id);
      res.json(indicador);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async create(req, res) {
    try {
      const indicador = await this.indicadorService.create(req.body);
      res.status(201).json(indicador);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const indicador = await this.indicadorService.update(req.params.id, req.body);
      res.json(indicador);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      await this.indicadorService.delete(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }
}

module.exports = IndicadorController;

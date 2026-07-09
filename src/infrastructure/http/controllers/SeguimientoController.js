class SeguimientoController {
  constructor(seguimientoService) {
    this.seguimientoService = seguimientoService;
    this.getAll = this.getAll.bind(this);
    this.getById = this.getById.bind(this);
    this.create = this.create.bind(this);
    this.update = this.update.bind(this);
    this.delete = this.delete.bind(this);
  }

  async getAll(req, res) {
    try {
      const { indicadorId, paisId } = req.query;
      const seguimientos = await this.seguimientoService.getAll({ indicadorId, paisId });
      res.json(seguimientos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const seguimiento = await this.seguimientoService.getById(req.params.id);
      res.json(seguimiento);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async create(req, res) {
    try {
      const seguimiento = await this.seguimientoService.create(req.body);
      res.status(201).json(seguimiento);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const seguimiento = await this.seguimientoService.update(req.params.id, req.body);
      res.json(seguimiento);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      await this.seguimientoService.delete(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }
}

module.exports = SeguimientoController;

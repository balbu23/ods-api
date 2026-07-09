const express = require('express');

function seguimientoRoutes(seguimientoController) {
  const router = express.Router();

  // Soporta filtros: GET /api/seguimientos?indicadorId=1&paisId=2
  router.get('/', seguimientoController.getAll);
  router.get('/:id', seguimientoController.getById);
  router.post('/', seguimientoController.create);
  router.put('/:id', seguimientoController.update);
  router.delete('/:id', seguimientoController.delete);

  return router;
}

module.exports = seguimientoRoutes;

const express = require('express');

function indicadorRoutes(indicadorController) {
  const router = express.Router();

  // Soporta filtro: GET /api/indicadores?metaId=1
  router.get('/', indicadorController.getAll);
  router.get('/:id', indicadorController.getById);
  router.post('/', indicadorController.create);
  router.put('/:id', indicadorController.update);
  router.delete('/:id', indicadorController.delete);

  return router;
}

module.exports = indicadorRoutes;

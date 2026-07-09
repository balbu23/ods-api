const express = require('express');

function metaRoutes(metaController) {
  const router = express.Router();

  // Soporta filtro: GET /api/metas?odsId=1
  router.get('/', metaController.getAll);
  router.get('/:id', metaController.getById);
  router.post('/', metaController.create);
  router.put('/:id', metaController.update);
  router.delete('/:id', metaController.delete);

  return router;
}

module.exports = metaRoutes;

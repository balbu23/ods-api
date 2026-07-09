const express = require('express');

function odsRoutes(odsController) {
  const router = express.Router();

  router.get('/', odsController.getAll);
  router.get('/:id', odsController.getById);
  router.post('/', odsController.create);
  router.put('/:id', odsController.update);
  router.delete('/:id', odsController.delete);

  return router;
}

module.exports = odsRoutes;

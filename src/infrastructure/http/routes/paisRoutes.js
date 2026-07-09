const express = require('express');

function paisRoutes(paisController) {
  const router = express.Router();

  router.get('/', paisController.getAll);
  router.get('/:id', paisController.getById);
  router.post('/', paisController.create);
  router.put('/:id', paisController.update);
  router.delete('/:id', paisController.delete);

  return router;
}

module.exports = paisRoutes;

const express = require('express');

const odsRoutes = require('./odsRoutes');
const metaRoutes = require('./metaRoutes');
const indicadorRoutes = require('./indicadorRoutes');
const paisRoutes = require('./paisRoutes');
const seguimientoRoutes = require('./seguimientoRoutes');

function createRouter(controllers) {
  const router = express.Router();

  router.use('/ods', odsRoutes(controllers.odsController));
  router.use('/metas', metaRoutes(controllers.metaController));
  router.use('/indicadores', indicadorRoutes(controllers.indicadorController));
  router.use('/paises', paisRoutes(controllers.paisController));
  router.use('/seguimientos', seguimientoRoutes(controllers.seguimientoController));

  return router;
}

module.exports = createRouter;

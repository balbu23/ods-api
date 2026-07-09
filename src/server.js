require('dotenv').config();

const pool = require('./infrastructure/database/pool');
const createApp = require('./infrastructure/http/app');

// --- Repositorios (adaptadores de salida hacia Postgres) ---
const PostgresOdsRepository = require('./infrastructure/repositories/PostgresOdsRepository');
const PostgresMetaRepository = require('./infrastructure/repositories/PostgresMetaRepository');
const PostgresIndicadorRepository = require('./infrastructure/repositories/PostgresIndicadorRepository');
const PostgresPaisRepository = require('./infrastructure/repositories/PostgresPaisRepository');
const PostgresSeguimientoRepository = require('./infrastructure/repositories/PostgresSeguimientoRepository');

// --- Servicios (casos de uso / capa de aplicación) ---
const OdsService = require('./application/services/OdsService');
const MetaService = require('./application/services/MetaService');
const IndicadorService = require('./application/services/IndicadorService');
const PaisService = require('./application/services/PaisService');
const SeguimientoService = require('./application/services/SeguimientoService');

// --- Controladores (adaptadores de entrada HTTP) ---
const OdsController = require('./infrastructure/http/controllers/OdsController');
const MetaController = require('./infrastructure/http/controllers/MetaController');
const IndicadorController = require('./infrastructure/http/controllers/IndicadorController');
const PaisController = require('./infrastructure/http/controllers/PaisController');
const SeguimientoController = require('./infrastructure/http/controllers/SeguimientoController');

// ================== COMPOSITION ROOT ==================
// Aquí se conectan todas las capas del hexágono (inyección de dependencias manual)

const odsRepository = new PostgresOdsRepository(pool);
const metaRepository = new PostgresMetaRepository(pool);
const indicadorRepository = new PostgresIndicadorRepository(pool);
const paisRepository = new PostgresPaisRepository(pool);
const seguimientoRepository = new PostgresSeguimientoRepository(pool);

const odsService = new OdsService(odsRepository);
const metaService = new MetaService(metaRepository, odsRepository);
const indicadorService = new IndicadorService(indicadorRepository, metaRepository);
const paisService = new PaisService(paisRepository);
const seguimientoService = new SeguimientoService(seguimientoRepository, indicadorRepository, paisRepository);

const odsController = new OdsController(odsService);
const metaController = new MetaController(metaService);
const indicadorController = new IndicadorController(indicadorService);
const paisController = new PaisController(paisService);
const seguimientoController = new SeguimientoController(seguimientoService);

const app = createApp({
  odsController,
  metaController,
  indicadorController,
  paisController,
  seguimientoController
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor de la API de ODS corriendo en http://localhost:${PORT}`);
});

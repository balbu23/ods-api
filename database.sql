-- =========================================================
-- Base de datos: ods_db
-- Ejecutar este script en pgAdmin (Query Tool) sobre la BD
-- =========================================================

-- Tabla principal: los 17 ODS
CREATE TABLE IF NOT EXISTS ods (
    id SERIAL PRIMARY KEY,
    numero INTEGER NOT NULL UNIQUE CHECK (numero BETWEEN 1 AND 17),
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    color VARCHAR(20),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Cada ODS tiene varias metas (FK a ods)
CREATE TABLE IF NOT EXISTS metas (
    id SERIAL PRIMARY KEY,
    ods_id INTEGER NOT NULL REFERENCES ods(id) ON DELETE CASCADE ON UPDATE CASCADE,
    codigo VARCHAR(20) NOT NULL,
    descripcion TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE (ods_id, codigo)
);

-- Cada meta tiene varios indicadores (FK a metas)
CREATE TABLE IF NOT EXISTS indicadores (
    id SERIAL PRIMARY KEY,
    meta_id INTEGER NOT NULL REFERENCES metas(id) ON DELETE CASCADE ON UPDATE CASCADE,
    codigo VARCHAR(20) NOT NULL,
    descripcion TEXT NOT NULL,
    unidad_medida VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE (meta_id, codigo)
);

-- Catálogo de países
CREATE TABLE IF NOT EXISTS paises (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    codigo_iso CHAR(3) NOT NULL UNIQUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Seguimiento: valor de un indicador para un país en un año (FK a indicadores y paises)
CREATE TABLE IF NOT EXISTS seguimientos (
    id SERIAL PRIMARY KEY,
    indicador_id INTEGER NOT NULL REFERENCES indicadores(id) ON DELETE CASCADE ON UPDATE CASCADE,
    pais_id INTEGER NOT NULL REFERENCES paises(id) ON DELETE CASCADE ON UPDATE CASCADE,
    anio INTEGER NOT NULL CHECK (anio BETWEEN 1990 AND 2100),
    valor NUMERIC(12,2) NOT NULL,
    fuente VARCHAR(150),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
    UNIQUE (indicador_id, pais_id, anio)
);

-- Índices para optimizar los JOIN por llave foránea
CREATE INDEX IF NOT EXISTS idx_metas_ods_id ON metas(ods_id);
CREATE INDEX IF NOT EXISTS idx_indicadores_meta_id ON indicadores(meta_id);
CREATE INDEX IF NOT EXISTS idx_seguimientos_indicador_id ON seguimientos(indicador_id);
CREATE INDEX IF NOT EXISTS idx_seguimientos_pais_id ON seguimientos(pais_id);

-- Datos de ejemplo (opcional, puedes borrar este bloque)
INSERT INTO ods (numero, nombre, descripcion, color) VALUES
(1, 'Fin de la pobreza', 'Poner fin a la pobreza en todas sus formas en todo el mundo', '#E5233D'),
(2, 'Hambre cero', 'Poner fin al hambre, lograr la seguridad alimentaria y mejorar la nutrición', '#DDA73A'),
(3, 'Salud y bienestar', 'Garantizar una vida sana y promover el bienestar para todos', '#4CA146')
ON CONFLICT DO NOTHING;

INSERT INTO paises (nombre, codigo_iso) VALUES
('México', 'MEX'),
('Colombia', 'COL'),
('Argentina', 'ARG')
ON CONFLICT DO NOTHING;

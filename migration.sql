-- =============================================================================
-- SIGPEN - Sistema de Gestión Penitenciaria Inteligente
-- Esquema de Base de Datos para Supabase (PostgreSQL)
-- Universidad UNIFRANZ - Cochabamba, Bolivia
-- =============================================================================
-- Instrucciones: Copia y pega todo este contenido en el Editor SQL de Supabase
-- (Dashboard > SQL Editor > New Query) y ejecútalo.
-- =============================================================================

-- #############################################################################
-- 1. ENUMERACIONES (Tipos personalizados)
-- #############################################################################

CREATE TYPE rol_usuario AS ENUM (
    'Administrador',
    'Guardia',
    'Interno',
    'Familiar'
);

CREATE TYPE severidad_evento AS ENUM (
    'INFO',
    'MEDIA',
    'ALTA SEVERIDAD',
    'CRÍTICO'
);

CREATE TYPE estado_visita AS ENUM (
    'PENDIENTE',
    'APROBADA',
    'RECHAZADA',
    'FINALIZADA',
    'CANCELADA'
);

CREATE TYPE turno_visita AS ENUM (
    'MAÑANA',
    'TARDE',
    'NOCHE'
);

CREATE TYPE tipo_tag_visita AS ENUM (
    'FAMILIAR',
    'DELIVERY',
    'AUTORIZADO',
    'ESPECIAL'
);

-- #############################################################################
-- 2. FUNCIÓN PARA ACTUALIZAR updated_at AUTOMÁTICAMENTE
-- #############################################################################

CREATE OR REPLACE FUNCTION trigger_set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- #############################################################################
-- 3. TABLAS PRINCIPALES
-- #############################################################################

-- 3.1. Pabellones (pabellones/prisiones)
CREATE TABLE pabellones (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre      VARCHAR(50)  NOT NULL UNIQUE,
    capacidad   INTEGER      NOT NULL CHECK (capacidad > 0),
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_pabellones
    BEFORE UPDATE ON pabellones
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.2. Celdas
CREATE TABLE celdas (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pabellon_id UUID         NOT NULL REFERENCES pabellones(id) ON DELETE CASCADE,
    codigo      VARCHAR(20)  NOT NULL,
    activa      BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    UNIQUE (pabellon_id, codigo)
);

CREATE TRIGGER set_updated_at_celdas
    BEFORE UPDATE ON celdas
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.3. Usuarios (base para todos los roles)
CREATE TABLE usuarios (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre          VARCHAR(150) NOT NULL,
    email           VARCHAR(255) NOT NULL UNIQUE,
    pin_hash        TEXT         NOT NULL,
    rol             rol_usuario  NOT NULL,
    activo          BOOLEAN      NOT NULL DEFAULT TRUE,
    ultimo_acceso   TIMESTAMPTZ,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_usuarios
    BEFORE UPDATE ON usuarios
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.4. Internos (datos específicos de internos)
CREATE TABLE internos (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id          UUID         NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
    codigo_interno      VARCHAR(20)  NOT NULL UNIQUE,
    pabellon_id         UUID         NOT NULL REFERENCES pabellones(id) ON DELETE RESTRICT,
    celda_id            UUID         REFERENCES celdas(id) ON DELETE SET NULL,
    conducta_score      NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (conducta_score BETWEEN 0 AND 100),
    educacion_score     NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (educacion_score BETWEEN 0 AND 100),
    participacion_score NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (participacion_score BETWEEN 0 AND 100),
    fecha_ingreso       DATE         NOT NULL DEFAULT CURRENT_DATE,
    fecha_salida        DATE,
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_internos
    BEFORE UPDATE ON internos
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.5. Relación Internos <-> Familiares
CREATE TABLE familiares_internos (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    familiar_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    interno_id  UUID NOT NULL REFERENCES internos(id) ON DELETE CASCADE,
    parentesco  VARCHAR(50),
    activo      BOOLEAN NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (familiar_id, interno_id)
);

-- 3.6. Visitas
CREATE TABLE visitas (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    visitante_id    UUID           NOT NULL REFERENCES usuarios(id) ON DELETE RESTRICT,
    interno_id      UUID           NOT NULL REFERENCES internos(id) ON DELETE RESTRICT,
    destino         VARCHAR(100),
    tag             tipo_tag_visita NOT NULL DEFAULT 'FAMILIAR',
    estado          estado_visita   NOT NULL DEFAULT 'PENDIENTE',
    turno           turno_visita,
    fecha_visita    DATE           NOT NULL DEFAULT CURRENT_DATE,
    autorizado_por  UUID           REFERENCES usuarios(id) ON DELETE SET NULL,
    codigo_qr       TEXT           UNIQUE,
    created_at      TIMESTAMPTZ    NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ    NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_visitas
    BEFORE UPDATE ON visitas
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.7. Alertas / Incidentes
CREATE TABLE alertas (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    titulo      VARCHAR(200) NOT NULL,
    descripcion TEXT,
    severidad   severidad_evento NOT NULL DEFAULT 'MEDIA',
    ubicacion   VARCHAR(200),
    pabellon_id UUID REFERENCES pabellones(id) ON DELETE SET NULL,
    reportado_por UUID REFERENCES usuarios(id) ON DELETE SET NULL,
    resuelta    BOOLEAN      NOT NULL DEFAULT FALSE,
    resuelta_por UUID REFERENCES usuarios(id) ON DELETE SET NULL,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_alertas
    BEFORE UPDATE ON alertas
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.8. Eventos (campus)
CREATE TABLE eventos (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    titulo      VARCHAR(200) NOT NULL,
    descripcion TEXT,
    severidad   severidad_evento NOT NULL DEFAULT 'INFO',
    ubicacion   VARCHAR(200),
    hora_evento TIME,
    fecha_evento DATE NOT NULL DEFAULT CURRENT_DATE,
    activo      BOOLEAN NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_eventos
    BEFORE UPDATE ON eventos
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.9. Facultades
CREATE TABLE facultades (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre      VARCHAR(150) NOT NULL UNIQUE,
    color       VARCHAR(7)   NOT NULL DEFAULT '#00bcd4',
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_facultades
    BEFORE UPDATE ON facultades
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.10. Cursos
CREATE TABLE cursos (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    facultad_id   UUID         NOT NULL REFERENCES facultades(id) ON DELETE CASCADE,
    nombre        VARCHAR(200) NOT NULL,
    descripcion   TEXT,
    activo        BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
    UNIQUE (facultad_id, nombre)
);

CREATE TRIGGER set_updated_at_cursos
    BEFORE UPDATE ON cursos
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.11. Inscripciones de internos a cursos
CREATE TABLE inscripciones_cursos (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    interno_id  UUID NOT NULL REFERENCES internos(id) ON DELETE CASCADE,
    curso_id    UUID NOT NULL REFERENCES cursos(id) ON DELETE CASCADE,
    fecha_inscripcion DATE NOT NULL DEFAULT CURRENT_DATE,
    completado  BOOLEAN NOT NULL DEFAULT FALSE,
    calificacion NUMERIC(5,2) CHECK (calificacion BETWEEN 0 AND 100),
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (interno_id, curso_id)
);

-- 3.12. Simulaciones de reinserción
CREATE TABLE simulaciones (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    titulo      VARCHAR(200) NOT NULL,
    tipo        VARCHAR(100) NOT NULL,
    descripcion TEXT,
    nivel       INTEGER      NOT NULL DEFAULT 1,
    activo      BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_simulaciones
    BEFORE UPDATE ON simulaciones
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.13. Preguntas de simulaciones
CREATE TABLE preguntas_simulacion (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    simulacion_id   UUID           NOT NULL REFERENCES simulaciones(id) ON DELETE CASCADE,
    enunciado       TEXT           NOT NULL,
    opciones        JSONB          NOT NULL DEFAULT '[]'::jsonb,
    opcion_correcta CHAR(1),
    orden           INTEGER        NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ    NOT NULL DEFAULT now()
);

-- 3.14. Progreso de reinserción por interno
CREATE TABLE progreso_reinsercion (
    id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    interno_id              UUID           NOT NULL UNIQUE REFERENCES internos(id) ON DELETE CASCADE,
    empatia                 NUMERIC(5,2)   NOT NULL DEFAULT 0 CHECK (empatia BETWEEN 0 AND 100),
    responsabilidad         NUMERIC(5,2)   NOT NULL DEFAULT 0 CHECK (responsabilidad BETWEEN 0 AND 100),
    comunicacion            NUMERIC(5,2)   NOT NULL DEFAULT 0 CHECK (comunicacion BETWEEN 0 AND 100),
    resolucion_conflictos   NUMERIC(5,2)   NOT NULL DEFAULT 0 CHECK (resolucion_conflictos BETWEEN 0 AND 100),
    created_at              TIMESTAMPTZ    NOT NULL DEFAULT now(),
    updated_at              TIMESTAMPTZ    NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_progreso
    BEFORE UPDATE ON progreso_reinsercion
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.15. Causas judiciales
CREATE TABLE causas_judiciales (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    interno_id  UUID         NOT NULL REFERENCES internos(id) ON DELETE CASCADE,
    descripcion TEXT         NOT NULL,
    estado      VARCHAR(50)  NOT NULL DEFAULT 'ACTIVA',
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_causas
    BEFORE UPDATE ON causas_judiciales
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.16. Expedientes académicos
CREATE TABLE expedientes_academicos (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    interno_id  UUID         NOT NULL REFERENCES internos(id) ON DELETE CASCADE,
    titulo      VARCHAR(200) NOT NULL,
    descripcion TEXT,
    estado      VARCHAR(50)  NOT NULL DEFAULT 'EN_CURSO',
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_expedientes
    BEFORE UPDATE ON expedientes_academicos
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.17. Certificaciones
CREATE TABLE certificaciones (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    interno_id      UUID         NOT NULL REFERENCES internos(id) ON DELETE CASCADE,
    tipo            VARCHAR(100) NOT NULL,
    requisitos      TEXT,
    fecha_obtencion DATE,
    activo          BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TRIGGER set_updated_at_certificaciones
    BEFORE UPDATE ON certificaciones
    FOR EACH ROW
    EXECUTE FUNCTION trigger_set_updated_at();

-- 3.18. Actividades / Bitácora
CREATE TABLE actividades_recientes (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id  UUID         REFERENCES usuarios(id) ON DELETE SET NULL,
    interno_id  UUID         REFERENCES internos(id) ON DELETE SET NULL,
    accion      VARCHAR(200) NOT NULL,
    descripcion TEXT,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- #############################################################################
-- 4. ÍNDICES (optimización de consultas frecuentes)
-- #############################################################################

CREATE INDEX idx_usuarios_rol      ON usuarios(rol);
CREATE INDEX idx_usuarios_email    ON usuarios(email);
CREATE INDEX idx_usuarios_activo   ON usuarios(activo);

CREATE INDEX idx_internos_codigo   ON internos(codigo_interno);
CREATE INDEX idx_internos_pabellon ON internos(pabellon_id);
CREATE INDEX idx_internos_celda    ON internos(celda_id);

CREATE INDEX idx_visitas_interno   ON visitas(interno_id);
CREATE INDEX idx_visitas_visitante ON visitas(visitante_id);
CREATE INDEX idx_visitas_estado    ON visitas(estado);
CREATE INDEX idx_visitas_fecha     ON visitas(fecha_visita);

CREATE INDEX idx_alertas_pabellon  ON alertas(pabellon_id);
CREATE INDEX idx_alertas_severidad ON alertas(severidad);
CREATE INDEX idx_alertas_resuelta  ON alertas(resuelta);

CREATE INDEX idx_eventos_fecha     ON eventos(fecha_evento);
CREATE INDEX idx_eventos_activo    ON eventos(activo);

CREATE INDEX idx_inscripciones_interno ON inscripciones_cursos(interno_id);
CREATE INDEX idx_inscripciones_curso   ON inscripciones_cursos(curso_id);

CREATE INDEX idx_actividades_usuario   ON actividades_recientes(usuario_id);
CREATE INDEX idx_actividades_interno   ON actividades_recientes(interno_id);
CREATE INDEX idx_actividades_created   ON actividades_recientes(created_at DESC);

-- #############################################################################
-- 5. POLÍTICAS DE SEGURIDAD A NIVEL DE FILA (RLS)
-- #############################################################################
-- NOTA: Descomenta y ajusta según tu modelo de autorización en Supabase.
-- Las siguientes son plantillas recomendadas; reemplaza "auth.uid()" y
-- "auth.jwt() ->> 'rol'" con la lógica que uses en tu proyecto.
-- #############################################################################

-- 5.1. Habilitar RLS en todas las tablas
/*
ALTER TABLE pabellones             ENABLE ROW LEVEL SECURITY;
ALTER TABLE celdas                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE usuarios               ENABLE ROW LEVEL SECURITY;
ALTER TABLE internos               ENABLE ROW LEVEL SECURITY;
ALTER TABLE familiares_internos    ENABLE ROW LEVEL SECURITY;
ALTER TABLE visitas                ENABLE ROW LEVEL SECURITY;
ALTER TABLE alertas                ENABLE ROW LEVEL SECURITY;
ALTER TABLE eventos                ENABLE ROW LEVEL SECURITY;
ALTER TABLE facultades             ENABLE ROW LEVEL SECURITY;
ALTER TABLE cursos                 ENABLE ROW LEVEL SECURITY;
ALTER TABLE inscripciones_cursos   ENABLE ROW LEVEL SECURITY;
ALTER TABLE simulaciones           ENABLE ROW LEVEL SECURITY;
ALTER TABLE preguntas_simulacion   ENABLE ROW LEVEL SECURITY;
ALTER TABLE progreso_reinsercion   ENABLE ROW LEVEL SECURITY;
ALTER TABLE causas_judiciales      ENABLE ROW LEVEL SECURITY;
ALTER TABLE expedientes_academicos ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificaciones        ENABLE ROW LEVEL SECURITY;
ALTER TABLE actividades_recientes  ENABLE ROW LEVEL SECURITY;
*/

-- 5.2. Administradores: acceso total a todas las tablas
/*
CREATE POLICY admin_todo ON pabellones
    FOR ALL
    TO authenticated
    USING ((auth.jwt() ->> 'rol')::text = 'Administrador')
    WITH CHECK ((auth.jwt() ->> 'rol')::text = 'Administrador');

-- Repetir la política admin_todo para cada tabla...
*/

-- 5.3. Guardias: solo lectura en pabellones y celdas;
--    CRUD en alertas, visitas y actividades_recientes
/*
CREATE POLICY guardias_select_pabellones ON pabellones
    FOR SELECT
    TO authenticated
    USING ((auth.jwt() ->> 'rol')::text = 'Guardia');
*/

-- 5.4. Internos: solo ven su propia información
/*
CREATE POLICY internos_self ON internos
    FOR SELECT
    TO authenticated
    USING (
        (auth.jwt() ->> 'rol')::text = 'Interno'
        AND usuario_id = auth.uid()
    );
*/

-- 5.5. Familiares: solo ven la información de los internos vinculados
/*
CREATE POLICY familiares_internos_select ON internos
    FOR SELECT
    TO authenticated
    USING (
        (auth.jwt() ->> 'rol')::text = 'Familiar'
        AND id IN (
            SELECT interno_id FROM familiares_internos
            WHERE familiar_id = auth.uid()
        )
    );
*/

-- #############################################################################
-- 6. DATOS DE EJEMPLO (OPCIONAL)
-- #############################################################################
-- Descomenta las siguientes secciones si deseas poblar la base de datos
-- con datos de prueba para visualizar las interfaces.
-- #############################################################################

/*
-- 6.1. Pabellones
INSERT INTO pabellones (nombre, capacidad) VALUES
    ('Pabellón A', 200),
    ('Pabellón B', 300),
    ('Pabellón C', 250);

-- 6.2. Celdas
INSERT INTO celdas (pabellon_id, codigo)
SELECT p.id, 'Celda ' || n
FROM pabellones p
CROSS JOIN generate_series(1, 10) AS n
WHERE p.nombre = 'Pabellón B';

-- 6.3. Facultades
INSERT INTO facultades (nombre, color) VALUES
    ('Ingeniería',           '#00bcd4'),
    ('Ciencias de la Salud', '#f59e0b'),
    ('Empresariales',        '#ef4444'),
    ('Diseño y Tecnologías', '#a855f7');
*/

-- #############################################################################
-- 7. VISTAS ÚTILES (OPCIONAL)
-- #############################################################################

-- Vista: ocupación por pabellón
CREATE OR REPLACE VIEW v_ocupacion_pabellones AS
SELECT
    p.id,
    p.nombre,
    p.capacidad,
    COUNT(i.id) AS ocupacion_actual,
    ROUND((COUNT(i.id)::NUMERIC / p.capacidad) * 100, 2) AS porcentaje_ocupacion
FROM pabellones p
LEFT JOIN internos i ON i.pabellon_id = p.id
GROUP BY p.id, p.nombre, p.capacidad;

-- Vista: resumen de progreso de reinserción por interno
CREATE OR REPLACE VIEW v_progreso_internos AS
SELECT
    i.id,
    u.nombre AS nombre_interno,
    i.codigo_interno,
    p.nombre AS pabellon,
    COALESCE(pr.empatia, 0)               AS empatia,
    COALESCE(pr.responsabilidad, 0)       AS responsabilidad,
    COALESCE(pr.comunicacion, 0)          AS comunicacion,
    COALESCE(pr.resolucion_conflictos, 0) AS resolucion_conflictos,
    ROUND(
        (COALESCE(pr.empatia, 0)
         + COALESCE(pr.responsabilidad, 0)
         + COALESCE(pr.comunicacion, 0)
         + COALESCE(pr.resolucion_conflictos, 0)) / 4, 2
    ) AS progreso_general
FROM internos i
JOIN usuarios u ON u.id = i.usuario_id
JOIN pabellones p ON p.id = i.pabellon_id
LEFT JOIN progreso_reinsercion pr ON pr.interno_id = i.id;

-- Vista: visitas activas del día
CREATE OR REPLACE VIEW v_visitas_diarias AS
SELECT
    v.id,
    v.fecha_visita,
    v.turno,
    v.tag,
    v.estado,
    visitante.nombre AS visitante_nombre,
    interno.nombre   AS interno_nombre,
    i.codigo_interno,
    p.nombre         AS pabellon_destino
FROM visitas v
JOIN usuarios visitante ON visitante.id = v.visitante_id
JOIN internos i ON i.id = v.interno_id
JOIN usuarios interno ON interno.id = i.usuario_id
LEFT JOIN pabellones p ON p.id = i.pabellon_id
WHERE v.fecha_visita = CURRENT_DATE
ORDER BY v.created_at DESC;

-- #############################################################################
-- FIN DEL ESQUEMA
-- #############################################################################

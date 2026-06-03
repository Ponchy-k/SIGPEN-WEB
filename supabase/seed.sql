-- =============================================================================
-- SIGPEN - Datos de ejemplo (Seed)
-- Sistema de Gestión Penitenciaria Inteligente
-- =============================================================================

-- 1. PABELLONES
INSERT INTO pabellones (nombre, capacidad) VALUES
    ('Pabellón A', 200),
    ('Pabellón B', 300),
    ('Pabellón C', 250),
    ('Pabellón D', 150),
    ('Pabellón E', 180);

-- 2. CELDAS (10 celdas por pabellón)
INSERT INTO celdas (pabellon_id, codigo, activa)
SELECT p.id, 'A-' || LPAD(n::TEXT, 3, '0'), TRUE
FROM pabellones p, LATERAL (SELECT generate_series(1, 10) AS n) AS nums
WHERE p.nombre = 'Pabellón A';

INSERT INTO celdas (pabellon_id, codigo, activa)
SELECT p.id, 'B-' || LPAD(n::TEXT, 3, '0'), TRUE
FROM pabellones p, LATERAL (SELECT generate_series(1, 15) AS n) AS nums
WHERE p.nombre = 'Pabellón B';

INSERT INTO celdas (pabellon_id, codigo, activa)
SELECT p.id, 'C-' || LPAD(n::TEXT, 3, '0'), TRUE
FROM pabellones p, LATERAL (SELECT generate_series(1, 12) AS n) AS nums
WHERE p.nombre = 'Pabellón C';

INSERT INTO celdas (pabellon_id, codigo, activa)
SELECT p.id, 'D-' || LPAD(n::TEXT, 3, '0'), TRUE
FROM pabellones p, LATERAL (SELECT generate_series(1, 8) AS n) AS nums
WHERE p.nombre = 'Pabellón D';

INSERT INTO celdas (pabellon_id, codigo, activa)
SELECT p.id, 'E-' || LPAD(n::TEXT, 3, '0'), TRUE
FROM pabellones p, LATERAL (SELECT generate_series(1, 9) AS n) AS nums
WHERE p.nombre = 'Pabellón E';

-- 3. USUARIOS (base para Internos, Guardias, Administradores, Familiares)
-- PIN para todos: 1234 (bcrypt hasheado)
-- Generated with: bcryptjs.hashSync('1234', salt)
INSERT INTO usuarios (nombre, email, pin_hash, rol, activo) VALUES
    -- Administradores
    ('Carlos Méndez',     'carlos.mendez@sigpen.bo',   '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Administrador', TRUE),
    ('María Rivas',       'maria.rivas@sigpen.bo',     '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Administrador', TRUE),

    -- Guardias
    ('Juan Pérez',        'juan.perez@sigpen.bo',      '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Guardia', TRUE),
    ('Pedro Quispe',      'pedro.quispe@sigpen.bo',    '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Guardia', TRUE),
    ('Lucía Fernández',   'lucia.fernandez@sigpen.bo', '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Guardia', TRUE),
    ('Roberto Sánchez',   'roberto.sanchez@sigpen.bo', '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Guardia', TRUE),
    ('Ana Morales',       'ana.morales@sigpen.bo',     '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Guardia', TRUE),

    -- Internos (10 internos)
    ('Jorge Mamani',      'jorge.mamani@sigpen.bo',    '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Interno', TRUE),
    ('Luis Choque',       'luis.choque@sigpen.bo',     '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Interno', TRUE),
    ('Ángel Quisbert',    'angel.quisbert@sigpen.bo',  '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Interno', TRUE),
    ('Raúl Vargas',       'raul.vargas@sigpen.bo',     '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Interno', TRUE),
    ('David Huanca',      'david.huanca@sigpen.bo',    '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Interno', TRUE),
    ('Miguel Torrez',     'miguel.torrez@sigpen.bo',   '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Interno', TRUE),
    ('Fernando Rojas',    'fernando.rojas@sigpen.bo',  '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Interno', TRUE),
    ('Sergio Calderón',   'sergio.calderon@sigpen.bo', '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Interno', TRUE),
    ('Pablo Gutiérrez',   'pablo.gutierrez@sigpen.bo', '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Interno', TRUE),
    ('Diego Paredes',     'diego.paredes@sigpen.bo',   '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Interno', TRUE),

    -- Familiares
    ('Rosa Mamani',       'rosa.mamani@sigpen.bo',     '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Familiar', TRUE),
    ('Elena Choque',      'elena.choque@sigpen.bo',    '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Familiar', TRUE),
    ('Carmen Quisbert',   'carmen.quisbert@sigpen.bo', '$2b$10$ukVUL3XtE8Ypua9AjHR1jO.dugS0ON3nQHuIUiI2AHb74xzmdkUBm', 'Familiar', TRUE);

-- 4. INTERNOS
-- Asumimos: pabellones tienen IDs por orden de inserción (A=id1, B=id2, C=id3, D=id4, E=id5)
-- celdas: las primeras celdas de cada pabellón
-- usuarios: internos tienen IDs 7-16 (después de 2 admins + 5 guards)
WITH
pabs AS (SELECT id, nombre FROM pabellones),
cel AS (SELECT id, pabellon_id, codigo FROM celdas),
usrs AS (SELECT id, nombre FROM usuarios WHERE rol = 'Interno')
INSERT INTO internos (usuario_id, codigo_interno, pabellon_id, celda_id, conducta_score, educacion_score, participacion_score, fecha_ingreso, fecha_salida)
SELECT
    usrs.id,
    'INT-' || LPAD(ROW_NUMBER() OVER (ORDER BY usrs.nombre)::TEXT, 4, '0'),
    pabs.id,
    cel.id,
    ROUND((random() * 100)::NUMERIC, 2),
    ROUND((random() * 100)::NUMERIC, 2),
    ROUND((random() * 100)::NUMERIC, 2),
    (CURRENT_DATE - INTERVAL '1 year' * (1 + floor(random() * 5)::INT))::DATE,
    CASE WHEN random() < 0.2 THEN (CURRENT_DATE + INTERVAL '6 months' * (1 + floor(random() * 4)::INT))::DATE ELSE NULL END
FROM usrs
CROSS JOIN pabs
CROSS JOIN cel
WHERE
    (usrs.nombre = 'Jorge Mamani'    AND pabs.nombre = 'Pabellón A' AND cel.codigo = 'A-001')
    OR (usrs.nombre = 'Luis Choque'  AND pabs.nombre = 'Pabellón A' AND cel.codigo = 'A-002')
    OR (usrs.nombre = 'Ángel Quisbert' AND pabs.nombre = 'Pabellón B' AND cel.codigo = 'B-001')
    OR (usrs.nombre = 'Raúl Vargas'  AND pabs.nombre = 'Pabellón B' AND cel.codigo = 'B-002')
    OR (usrs.nombre = 'David Huanca' AND pabs.nombre = 'Pabellón C' AND cel.codigo = 'C-001')
    OR (usrs.nombre = 'Miguel Torrez' AND pabs.nombre = 'Pabellón C' AND cel.codigo = 'C-002')
    OR (usrs.nombre = 'Fernando Rojas' AND pabs.nombre = 'Pabellón D' AND cel.codigo = 'D-001')
    OR (usrs.nombre = 'Sergio Calderón' AND pabs.nombre = 'Pabellón D' AND cel.codigo = 'D-002')
    OR (usrs.nombre = 'Pablo Gutiérrez' AND pabs.nombre = 'Pabellón E' AND cel.codigo = 'E-001')
    OR (usrs.nombre = 'Diego Paredes' AND pabs.nombre = 'Pabellón E' AND cel.codigo = 'E-002');

-- 5. FAMILIARES_INTERNOS
INSERT INTO familiares_internos (familiar_id, interno_id, parentesco, activo)
SELECT
    fam.id,
    int.id,
    CASE
        WHEN fam.nombre LIKE 'Rosa%' THEN 'Madre'
        WHEN fam.nombre LIKE 'Elena%' THEN 'Esposa'
        WHEN fam.nombre LIKE 'Carmen%' THEN 'Hermana'
    END,
    TRUE
FROM usuarios fam, internos int, usuarios intu
WHERE intu.id = int.usuario_id
    AND (
        (fam.nombre = 'Rosa Mamani'    AND intu.nombre = 'Jorge Mamani')
        OR (fam.nombre = 'Elena Choque'  AND intu.nombre = 'Luis Choque')
        OR (fam.nombre = 'Carmen Quisbert' AND intu.nombre = 'Ángel Quisbert')
    );

-- 6. PROGRESO_REINSERCION
INSERT INTO progreso_reinsercion (interno_id, empatia, responsabilidad, comunicacion, resolucion_conflictos)
SELECT
    i.id,
    ROUND((random() * 100)::NUMERIC, 2),
    ROUND((random() * 100)::NUMERIC, 2),
    ROUND((random() * 100)::NUMERIC, 2),
    ROUND((random() * 100)::NUMERIC, 2)
FROM internos i;

-- 7. CAUSAS_JUDICIALES
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Robo agravado - Art. 331 Código Penal', 'ACTIVA' FROM internos i WHERE i.codigo_interno = 'INT-0001';
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Tráfico de sustancias controladas - Art. 48 Ley 1008', 'ACTIVA' FROM internos i WHERE i.codigo_interno = 'INT-0002';
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Lesiones graves - Art. 271 Código Penal', 'ACTIVA' FROM internos i WHERE i.codigo_interno = 'INT-0003';
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Estafa - Art. 335 Código Penal', 'ACTIVA' FROM internos i WHERE i.codigo_interno = 'INT-0004';
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Violencia familiar - Art. 251 bis Código Penal', 'ACTIVA' FROM internos i WHERE i.codigo_interno = 'INT-0005';
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Hurto - Art. 326 Código Penal', 'EN_PROCESO' FROM internos i WHERE i.codigo_interno = 'INT-0006';
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Incumplimiento de deberes - Art. 154 Código Penal', 'ACTIVA' FROM internos i WHERE i.codigo_interno = 'INT-0007';
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Conducción peligrosa - Art. 345 Código Penal', 'CERRADA' FROM internos i WHERE i.codigo_interno = 'INT-0008';
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Receptación - Art. 337 Código Penal', 'ACTIVA' FROM internos i WHERE i.codigo_interno = 'INT-0009';
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Allanamiento ilegal - Art. 298 Código Penal', 'EN_PROCESO' FROM internos i WHERE i.codigo_interno = 'INT-0010';
-- Causas adicionales para algunos internos
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Posesión de sustancias - Art. 52 Ley 1008', 'ACTIVA' FROM internos i WHERE i.codigo_interno IN ('INT-0002', 'INT-0005');
INSERT INTO causas_judiciales (interno_id, descripcion, estado)
SELECT i.id, 'Daño calificado - Art. 357 Código Penal', 'CERRADA' FROM internos i WHERE i.codigo_interno = 'INT-0001';

-- 8. FACULTADES
INSERT INTO facultades (nombre, color) VALUES
    ('Ingeniería',           '#00bcd4'),
    ('Ciencias de la Salud', '#f59e0b'),
    ('Empresariales',        '#ef4444'),
    ('Diseño y Tecnologías', '#a855f7');

-- 9. CURSOS
INSERT INTO cursos (facultad_id, nombre, descripcion, activo)
SELECT f.id, 'Programación Básica', 'Fundamentos de programación en Python', TRUE
FROM facultades f WHERE f.nombre = 'Ingeniería';
INSERT INTO cursos (facultad_id, nombre, descripcion, activo)
SELECT f.id, 'Redes de Computadoras', 'Introducción a redes y comunicaciones', TRUE
FROM facultades f WHERE f.nombre = 'Ingeniería';
INSERT INTO cursos (facultad_id, nombre, descripcion, activo)
SELECT f.id, 'Electricidad Básica', 'Principios de electricidad y electrónica', TRUE
FROM facultades f WHERE f.nombre = 'Ingeniería';
INSERT INTO cursos (facultad_id, nombre, descripcion, activo)
SELECT f.id, 'Primeros Auxilios', 'Técnicas básicas de primeros auxilios', TRUE
FROM facultades f WHERE f.nombre = 'Ciencias de la Salud';
INSERT INTO cursos (facultad_id, nombre, descripcion, activo)
SELECT f.id, 'Nutrición Básica', 'Principios de alimentación saludable', TRUE
FROM facultades f WHERE f.nombre = 'Ciencias de la Salud';
INSERT INTO cursos (facultad_id, nombre, descripcion, activo)
SELECT f.id, 'Emprendimiento', 'Desarrollo de proyectos empresariales', TRUE
FROM facultades f WHERE f.nombre = 'Empresariales';
INSERT INTO cursos (facultad_id, nombre, descripcion, activo)
SELECT f.id, 'Contabilidad Básica', 'Fundamentos de contabilidad general', TRUE
FROM facultades f WHERE f.nombre = 'Empresariales';
INSERT INTO cursos (facultad_id, nombre, descripcion, activo)
SELECT f.id, 'Diseño Gráfico', 'Introducción al diseño digital', TRUE
FROM facultades f WHERE f.nombre = 'Diseño y Tecnologías';
INSERT INTO cursos (facultad_id, nombre, descripcion, activo)
SELECT f.id, 'Carpintería', 'Técnicas básicas de carpintería', TRUE
FROM facultades f WHERE f.nombre = 'Diseño y Tecnologías';

-- 10. INSCRIPCIONES_CURSOS
INSERT INTO inscripciones_cursos (interno_id, curso_id, fecha_inscripcion, completado, calificacion)
SELECT i.id, c.id, (CURRENT_DATE - INTERVAL '6 months')::DATE, TRUE, ROUND((random() * 100)::NUMERIC, 2)
FROM internos i, cursos c
WHERE i.codigo_interno = 'INT-0001' AND c.nombre = 'Programación Básica';

INSERT INTO inscripciones_cursos (interno_id, curso_id, fecha_inscripcion, completado, calificacion)
SELECT i.id, c.id, (CURRENT_DATE - INTERVAL '4 months')::DATE, TRUE, ROUND((random() * 100)::NUMERIC, 2)
FROM internos i, cursos c
WHERE i.codigo_interno = 'INT-0001' AND c.nombre = 'Redes de Computadoras';

INSERT INTO inscripciones_cursos (interno_id, curso_id, fecha_inscripcion, completado, calificacion)
SELECT i.id, c.id, (CURRENT_DATE - INTERVAL '2 months')::DATE, FALSE, NULL
FROM internos i, cursos c
WHERE i.codigo_interno = 'INT-0002' AND c.nombre = 'Electricidad Básica';

INSERT INTO inscripciones_cursos (interno_id, curso_id, fecha_inscripcion, completado, calificacion)
SELECT i.id, c.id, (CURRENT_DATE - INTERVAL '3 months')::DATE, TRUE, ROUND((random() * 100)::NUMERIC, 2)
FROM internos i, cursos c
WHERE i.codigo_interno = 'INT-0003' AND c.nombre = 'Primeros Auxilios';

INSERT INTO inscripciones_cursos (interno_id, curso_id, fecha_inscripcion, completado, calificacion)
SELECT i.id, c.id, (CURRENT_DATE - INTERVAL '1 month')::DATE, FALSE, NULL
FROM internos i, cursos c
WHERE i.codigo_interno = 'INT-0004' AND c.nombre = 'Emprendimiento';

INSERT INTO inscripciones_cursos (interno_id, curso_id, fecha_inscripcion, completado, calificacion)
SELECT i.id, c.id, (CURRENT_DATE - INTERVAL '5 months')::DATE, TRUE, ROUND((random() * 100)::NUMERIC, 2)
FROM internos i, cursos c
WHERE i.codigo_interno = 'INT-0005' AND c.nombre = 'Diseño Gráfico';

INSERT INTO inscripciones_cursos (interno_id, curso_id, fecha_inscripcion, completado, calificacion)
SELECT i.id, c.id, (CURRENT_DATE - INTERVAL '2 months')::DATE, FALSE, NULL
FROM internos i, cursos c
WHERE i.codigo_interno = 'INT-0006' AND c.nombre = 'Carpintería';

INSERT INTO inscripciones_cursos (interno_id, curso_id, fecha_inscripcion, completado, calificacion)
SELECT i.id, c.id, (CURRENT_DATE - INTERVAL '3 months')::DATE, TRUE, ROUND((random() * 100)::NUMERIC, 2)
FROM internos i, cursos c
WHERE i.codigo_interno = 'INT-0007' AND c.nombre = 'Contabilidad Básica';

INSERT INTO inscripciones_cursos (interno_id, curso_id, fecha_inscripcion, completado, calificacion)
SELECT i.id, c.id, (CURRENT_DATE - INTERVAL '1 month')::DATE, FALSE, NULL
FROM internos i, cursos c
WHERE i.codigo_interno = 'INT-0008' AND c.nombre = 'Nutrición Básica';

INSERT INTO inscripciones_cursos (interno_id, curso_id, fecha_inscripcion, completado, calificacion)
SELECT i.id, c.id, (CURRENT_DATE - INTERVAL '4 months')::DATE, TRUE, ROUND((random() * 100)::NUMERIC, 2)
FROM internos i, cursos c
WHERE i.codigo_interno = 'INT-0009' AND c.nombre = 'Programación Básica';

-- 11. EXPEDIENTES_ACADEMICOS
INSERT INTO expedientes_academicos (interno_id, titulo, descripcion, estado)
SELECT i.id, 'Certificado de Estudios Primarios', 'Completó educación primaria', 'COMPLETADO'
FROM internos i WHERE i.codigo_interno = 'INT-0001';
INSERT INTO expedientes_academicos (interno_id, titulo, descripcion, estado)
SELECT i.id, 'Diploma de Bachiller', 'Finalizó educación secundaria', 'COMPLETADO'
FROM internos i WHERE i.codigo_interno = 'INT-0002';
INSERT INTO expedientes_academicos (interno_id, titulo, descripcion, estado)
SELECT i.id, 'Curso de Soldadura', 'Capacitación en soldadura industrial', 'COMPLETADO'
FROM internos i WHERE i.codigo_interno = 'INT-0003';
INSERT INTO expedientes_academicos (interno_id, titulo, descripcion, estado)
SELECT i.id, 'Estudios Universitarios (Incompletos)', '3 semestres de Ingeniería de Sistemas', 'EN_CURSO'
FROM internos i WHERE i.codigo_interno = 'INT-0004';
INSERT INTO expedientes_academicos (interno_id, titulo, descripcion, estado)
SELECT i.id, 'Taller de Panadería', 'Capacitación en panadería artesanal', 'COMPLETADO'
FROM internos i WHERE i.codigo_interno = 'INT-0005';
INSERT INTO expedientes_academicos (interno_id, titulo, descripcion, estado)
SELECT i.id, 'Educación Primaria (Incompleta)', 'Cursó hasta 5to de primaria', 'EN_CURSO'
FROM internos i WHERE i.codigo_interno = 'INT-0006';

-- 12. CERTIFICACIONES
INSERT INTO certificaciones (interno_id, tipo, requisitos, fecha_obtencion, activo)
SELECT i.id, 'Certificado de Conducta Exemplar', 'Sin infracciones en 6 meses', (CURRENT_DATE - INTERVAL '2 months')::DATE, TRUE
FROM internos i WHERE i.codigo_interno = 'INT-0001';
INSERT INTO certificaciones (interno_id, tipo, requisitos, fecha_obtencion, activo)
SELECT i.id, 'Certificado de Curso de Programación', 'Aprobación del curso con calificación > 70', (CURRENT_DATE - INTERVAL '1 month')::DATE, TRUE
FROM internos i WHERE i.codigo_interno = 'INT-0001';
INSERT INTO certificaciones (interno_id, tipo, requisitos, fecha_obtencion, activo)
SELECT i.id, 'Certificado de Participación en Talleres', 'Asistencia al 90% de talleres', (CURRENT_DATE - INTERVAL '3 months')::DATE, TRUE
FROM internos i WHERE i.codigo_interno = 'INT-0003';
INSERT INTO certificaciones (interno_id, tipo, requisitos, fecha_obtencion, activo)
SELECT i.id, 'Certificado de Primeros Auxilios', 'Aprobación del curso práctico', (CURRENT_DATE - INTERVAL '15 days')::DATE, TRUE
FROM internos i WHERE i.codigo_interno = 'INT-0003';
INSERT INTO certificaciones (interno_id, tipo, requisitos, fecha_obtencion, activo)
SELECT i.id, 'Certificado de Buena Conducta', 'Sin reportes disciplinarios en 1 año', (CURRENT_DATE - INTERVAL '6 months')::DATE, FALSE
FROM internos i WHERE i.codigo_interno = 'INT-0005';

-- 13. VISITAS
INSERT INTO visitas (visitante_id, interno_id, destino, tag, estado, turno, fecha_visita, codigo_qr)
SELECT
    fam.id,
    fi.interno_id,
    'Pabellón visitas 1',
    'FAMILIAR',
    'APROBADA',
    'MAÑANA',
    CURRENT_DATE,
    'QR-' || gen_random_uuid()::TEXT
FROM familiares_internos fi
JOIN usuarios fam ON fam.id = fi.familiar_id
WHERE fam.nombre LIKE 'Rosa%';

INSERT INTO visitas (visitante_id, interno_id, destino, tag, estado, turno, fecha_visita, codigo_qr)
SELECT
    fam.id,
    fi.interno_id,
    'Pabellón visitas 2',
    'FAMILIAR',
    'PENDIENTE',
    'TARDE',
    (CURRENT_DATE + INTERVAL '7 days')::DATE,
    'QR-' || gen_random_uuid()::TEXT
FROM familiares_internos fi
JOIN usuarios fam ON fam.id = fi.familiar_id
WHERE fam.nombre LIKE 'Elena%';

-- 14. EVENTOS
INSERT INTO eventos (titulo, descripcion, severidad, ubicacion, hora_evento, fecha_evento, activo) VALUES
    ('Taller de Carpintería', 'Taller semanal de carpintería para internos', 'INFO', 'Taller Central', '10:00:00', CURRENT_DATE, TRUE),
    ('Visita Médica General', 'Control médico trimestral para internos del Pabellón A', 'INFO', 'Enfermería', '09:00:00', (CURRENT_DATE + INTERVAL '3 days')::DATE, TRUE),
    ('Inspección de Seguridad', 'Inspección rutinaria de celdas y áreas comunes', 'MEDIA', 'Todos los pabellones', '08:00:00', (CURRENT_DATE + INTERVAL '1 day')::DATE, TRUE),
    ('Taller de Teatro', 'Presentación del grupo de teatro de internos', 'INFO', 'Auditorio', '15:00:00', (CURRENT_DATE + INTERVAL '15 days')::DATE, TRUE);

-- 15. ALERTAS
INSERT INTO alertas (titulo, descripcion, severidad, ubicacion, pabellon_id, reportado_por, resuelta) VALUES
    ('Puerta de acceso dañada', 'La puerta principal del Pabellón B presenta daños en la cerradura', 'MEDIA', 'Pabellón B - Entrada', (SELECT id FROM pabellones WHERE nombre = 'Pabellón B'), (SELECT id FROM usuarios WHERE nombre = 'Juan Pérez'), FALSE),
    ('Riña entre internos', 'Se reportó una discusión entre internos en el comedor del Pabellón A', 'ALTA SEVERIDAD', 'Comedor Pabellón A', (SELECT id FROM pabellones WHERE nombre = 'Pabellón A'), (SELECT id FROM usuarios WHERE nombre = 'Pedro Quispe'), TRUE),
    ('Fuga de agua', 'Tubería rota en el baño del Pabellón C', 'INFO', 'Baños Pabellón C', (SELECT id FROM pabellones WHERE nombre = 'Pabellón C'), (SELECT id FROM usuarios WHERE nombre = 'Lucía Fernández'), FALSE);

-- 16. ACTIVIDADES_RECIENTES
INSERT INTO actividades_recientes (usuario_id, interno_id, accion, descripcion)
SELECT u.id, i.id, 'Ingreso registrado', 'Interno ingresó al sistema penitenciario'
FROM usuarios u, internos i WHERE u.id = i.usuario_id;
INSERT INTO actividades_recientes (usuario_id, accion, descripcion)
SELECT u.id, 'Inicio de sesión', 'El guardia inició sesión en el sistema'
FROM usuarios u WHERE u.nombre = 'Juan Pérez';
INSERT INTO actividades_recientes (usuario_id, accion, descripcion)
SELECT u.id, 'Reporte de alerta', 'Se registró una nueva alerta de seguridad'
FROM usuarios u WHERE u.nombre = 'Pedro Quispe';

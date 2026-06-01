-- ============================================================
-- 02_seed.sql — Datos de prueba realistas (Ferretería La Confianza)
-- Contraseñas generadas con pgcrypto bcrypt
-- ============================================================

-- ── categorias (10) ─────────────────────────────────────────
INSERT INTO categoria (nombre, descripcion) VALUES
('Herramientas Manuales',      'Martillos, destornilladores, alicates y herramientas de mano'),
('Herramientas Eléctricas',    'Taladros, amoladoras, sierras y equipos eléctricos'),
('Plomería y Fontanería',      'Tubos, codos, llaves de paso y accesorios hidráulicos'),
('Material Eléctrico',         'Cables, interruptores, tomacorrientes y breakers'),
('Pintura y Acabados',         'Pintura, rodillos, brochas y disolventes'),
('Materiales de Construcción', 'Cemento, arena, varilla y block'),
('Ferretería General',         'Tornillos, clavos, tuercas y accesorios menores'),
('Jardinería',                 'Mangueras, herramientas de jardín y riego'),
('Seguridad y Cerraduras',     'Candados, cerraduras, bisagras y accesorios'),
('Adhesivos y Selladores',     'Silicón, pegamentos, epóxico y selladores');

-- ── proveedores (25) ────────────────────────────────────────
INSERT INTO proveedor (nombre, telefono, correo, direccion) VALUES
('Distribuidora El Águila',            '2234-5678', 'aguila@ferretera.gt',    '7a Av 15-45 Z1 Guatemala'),
('Importaciones Atlas GT',             '2278-9012', 'atlas@importaciones.gt', 'Calzada Aguilar Batres Z12'),
('Ferretería Central SA',              '2345-6789', 'central@ferrcentral.gt', '12 Calle 5-78 Z1 Guatemala'),
('Distribuciones Herrera',             '7766-5544', 'herrera@dherrera.gt',    '4a Calle 8-34 Quetzaltenango'),
('Materiales del Norte',               '7941-2345', 'norte@matnorte.gt',      '6a Av Huehuetenango'),
('Suministros Pérez y Cía',            '2256-7890', 'sperez@sumin.gt',        'Zona 10 Guatemala'),
('Proveedora Nacional de Herramientas','2289-0123', 'pnh@pnh.gt',             'Zona 11 Guatemala'),
('Stanley Guatemala SA',               '2312-4567', 'stanley@stanleygt.com',  'Zona 9 Guatemala'),
('Distribuidora Bosch GT',             '2267-8901', 'bosch@boschgt.com',      'Zona 9 Guatemala'),
('Plomería y Conexiones SA',           '2245-6789', 'plomcon@conexiones.gt',  'Zona 3 Guatemala'),
('Electro Suministros SA',             '2256-1234', 'elecsum@electro.gt',     'Zona 4 Guatemala'),
('Pinturas Decorativas GT',            '2278-5678', 'pinturas@decorgt.gt',    'Zona 2 Guatemala'),
('Cemex Guatemala',                    '2367-8901', 'cemex@cemexgt.com',      'Carretera al Atlántico'),
('Aceros del Sur SA',                  '7890-1234', 'aceros@acerosgr.gt',     'Escuintla'),
('Ferretería San Marcos',              '7765-4321', 'sanmarcos@ferrsm.gt',    'San Marcos'),
('Suministros Xela',                   '7761-2345', 'xela@suministros.gt',    'Quetzaltenango'),
('Todo Hogar Importaciones',           '2234-0987', 'todohogar@thi.gt',       'Zona 13 Guatemala'),
('Herramientas Profesionales GT',      '2290-5678', 'hprof@herrpro.gt',       'Zona 15 Guatemala'),
('Distribuidora Flores',               '7755-3344', 'flores@distflores.gt',   'Cobán Alta Verapaz'),
('Ferretería y Construcción Pérez',    '2201-3456', 'fconstr@perezgt.gt',     'Zona 6 Guatemala'),
('Importadora Centroamericana',        '2289-7890', 'impcam@impca.gt',        'Zona 7 Guatemala'),
('Adhesivos y Químicos GT',            '2245-9012', 'aquimica@aqui.gt',       'Zona 8 Guatemala'),
('Materiales Construcción Izabal',     '7941-6789', 'izabal@matizabal.gt',    'Puerto Barrios Izabal'),
('Ferretería Las Verapaces',           '7952-3456', 'verapaces@ferrvp.gt',    'Salamá Baja Verapaz'),
('Distribuidora El Progreso',          '7944-5678', 'progreso@disprog.gt',    'Guastatoya El Progreso');

-- ── productos (30) ──────────────────────────────────────────
INSERT INTO producto (nombre, descripcion, precio_venta, stock_actual, stock_minimo, id_categoria) VALUES
-- Herramientas Manuales (cat 1)
('Martillo 16oz mango fibra',      'Martillo de orejas 16 oz mango de fibra',         45.00, 150, 20, 1),
('Destornillador Phillips set 6u', 'Juego 6 destornilladores Phillips boca magnética', 35.00, 200, 30, 1),
('Alicate multiuso 8 pulgadas',    'Alicate de corte y agarre 8 pulgadas acero',       55.00, 100, 15, 1),
-- Herramientas Eléctricas (cat 2)
('Taladro percutor 500W',          'Taladro percutor 500W mandril 13mm 2800RPM',      450.00,  30,  5, 2),
('Amoladora angular 4.5 pulgadas', 'Amoladora angular 720W disco 4.5 pulgadas',       380.00,  25,  5, 2),
('Sierra circular 7.25 pulgadas',  'Sierra circular 1400W hoja 7.25 pulgadas 5000RPM',850.00,  15,  3, 2),
-- Plomería (cat 3)
('Tubo PVC 3/4 pulgada 6m',        'Tubo PVC hidráulico 3/4" presión 315PSI 6m',       25.00, 200, 30, 3),
('Codo PVC 90 grados 1/2 bolsa',   'Bolsa 10 codos PVC 90° 1/2" inyección',            18.00, 150, 20, 3),
('Llave de paso 1/2 pulgada',       'Llave de paso esférica 1/2" bronce cuerpo latón',  45.00,  80, 15, 3),
-- Material Eléctrico (cat 4)
('Cable SPT 2x16 rollo 100m',      'Cable gemelo SPT 2x16 AWG 600V rollo 100m',       180.00,  40,  8, 4),
('Interruptor sencillo blanco',    'Interruptor de pared sencillo 15A 120V blanco',     12.00, 300, 50, 4),
('Tomacorriente doble polarizado', 'Tomacorriente doble 15A 125V polarizado blanco',    18.00, 250, 40, 4),
-- Pintura (cat 5)
('Pintura látex blanca 1 galón',   'Pintura de agua látex blanca interior/exterior',    95.00,  80, 15, 5),
('Rodillo para pintura 9 pulgadas','Rodillo de felpa 3/8" 9 pulgadas con charola',      28.00, 120, 20, 5),
('Thinner corriente litro',        'Thinner corriente para pintura de aceite 1 litro',  22.00, 100, 20, 5),
-- Construcción (cat 6)
('Cemento gris 42.5kg saco',       'Saco cemento gris portland tipo GU 42.5kg',         85.00, 500, 50, 6),
('Arena blanca saco 50kg',         'Arena blanca lavada saco 50kg construcción',         45.00, 300, 30, 6),
('Varilla corrugada 3/8 x 6m',     'Varilla de hierro corrugada 3/8" x 6m 60 grados',  65.00, 200, 30, 6),
-- Ferretería General (cat 7)
('Tornillos madera 2 pulg caja',   'Caja 100 tornillos madera cabeza plana 2" punta seca',15.00, 200, 30, 7),
('Clavos corrugados 2.5 pulg lib', 'Libra clavos corrugados 2.5 pulgadas hierro negro',   8.00, 300, 50, 7),
('Tuercas hex 1/4 bolsa 50u',      'Bolsa 50 tuercas hexagonales 1/4" galvanizadas',      12.00, 150, 25, 7),
-- Jardinería (cat 8)
('Manguera de riego 25m',          'Manguera flexible PVC 5/8" 25m con accesorios',      120.00,  40,  8, 8),
('Pala redonda jardinería',        'Pala tipo corazón mango de madera 50 pulgadas',        85.00,  50, 10, 8),
('Rastrillo metálico 14 puntas',   'Rastrillo acero galvanizado 14 puntas mango 50"',      75.00,  45, 10, 8),
-- Seguridad (cat 9)
('Candado 50mm arco largo dorado', 'Candado latón arco largo 50mm 3 llaves',              65.00,  60, 10, 9),
('Cerradura embutida doble llave', 'Cerradura embutida doble llave niquelada Clase 3',   180.00,  30,  5, 9),
('Bisagras 3.5 pulgadas par',      'Par bisagras cromadas 3.5" tornillos incluidos',       25.00, 100, 20, 9),
-- Adhesivos (cat 10)
('Silicón transparente 300ml',     'Silicón acetítico transparente 300ml sellador',        32.00,  80, 15, 10),
('Pegamento PVC 250ml',            'Pegamento para PVC hidráulico y sanitario 250ml',      28.00, 100, 20, 10),
('Epóxico bicomponente 50g',       'Adhesivo epóxico 2 componentes 50g alta resistencia',  45.00,  60, 10, 10);

-- ── clientes (25) ───────────────────────────────────────────
INSERT INTO cliente (nombres, apellidos, telefono, correo, nit) VALUES
('Carlos Augusto',   'Mazariegos López',    '5512-3456', 'cmazariegos@gmail.com',  '1234567-8'),
('María Elena',      'Cifuentes Morales',   '5623-4567', 'mcifuentes@yahoo.com',   'CF'),
('Juan Pablo',       'Archila Ramírez',     '5734-5678', 'jarchila@hotmail.com',   '9876543-2'),
('Ana Lucía',        'Bautista Ajú',        '5845-6789', 'abautista@gmail.com',    'CF'),
('Roberto Emilio',   'García Solís',        '5956-7890', 'rgarcia@empresa.gt',     '4567890-1'),
('Sandra Patricia',  'Revolorio Tún',       '5067-8901', 'srevolorio@gmail.com',   'CF'),
('Diego Alejandro',  'Herrera Samayoa',     '5178-9012', 'dherrera@correo.gt',     '2345678-9'),
('Claudia Beatriz',  'Jolón Tzoc',          '5289-0123', 'cjolon@gmail.com',       'CF'),
('Marco Antonio',    'Sánchez Tubac',       '5390-1234', 'msanchez@hotmail.com',   '7890123-4'),
('Gabriela Sofía',   'Ajú Xiloj',           '5401-2345', 'gaju@gmail.com',         'CF'),
('Luis Fernando',    'Coj Quiej',           '5512-3456', 'lcoj@empresa.gt',        '3456789-0'),
('Patricia Isabel',  'Mendoza Sajbín',      '5623-4567', 'pmendoza@gmail.com',     'CF'),
('Ricardo Ernesto',  'Leiva Chicojay',      '5734-5678', 'rleiva@correo.gt',       '5678901-2'),
('Verónica Luisa',   'Tzoc Coyoy',          '5845-6789', 'vtzoc@yahoo.com',        'CF'),
('Eduardo Antonio',  'Barrera Pacay',       '5956-7890', 'ebarrera@gmail.com',     '8901234-5'),
('Laura Cristina',   'Xocop Tiu',           '5067-8901', 'lxocop@gmail.com',       'CF'),
('Gustavo Adolfo',   'Lima Pérez',          '5178-9012', 'glima@empresa.gt',       '1234509-6'),
('Fernanda Paola',   'Reyes Sajché',        '5289-0123', 'freyes@gmail.com',       'CF'),
('Alejandro Rafael', 'Chuc Ajú',            '5390-1234', 'achuc@correo.gt',        '6789012-3'),
('Melissa Eugenia',  'Pop Chávez',          '5401-2345', 'mpop@hotmail.com',       'CF'),
('Jorge Eduardo',    'Velásquez Cotzal',    '5512-3456', 'jvelasquez@empresa.gt',  '2109876-5'),
('Carmen Elisa',     'Ixcoy Chex',          '5623-4567', 'cixcoy@gmail.com',       'CF'),
('Pablo Antonio',    'Quiej Alvarado',      '5734-5678', 'pquiej@correo.gt',       '5432109-8'),
('Diana Mercedes',   'Sam Colaj',           '5845-6789', 'dsam@gmail.com',         'CF'),
('Óscar Enrique',    'Toj Mendoza',         '5956-7890', 'otoj@empresa.gt',        '8765432-1');

-- ── empleados (25) ──────────────────────────────────────────
INSERT INTO empleado (nombres, apellidos, puesto, telefono, correo) VALUES
('Pedro Pablo',      'Alvarado Cruz',       'Cajero',          '4401-0001', 'palvarado@ferr.gt'),
('María José',       'Barrios Lepe',        'Cajero',          '4401-0002', 'mbarrios@ferr.gt'),
('José Alfredo',     'Catalán Morales',     'Vendedor',        '4401-0003', 'jcatalan@ferr.gt'),
('Luisa Fernanda',   'Díaz Sazo',           'Cajero',          '4401-0004', 'ldiaz@ferr.gt'),
('Héctor Antonio',   'Estrada Ávila',       'Vendedor',        '4401-0005', 'hestrada@ferr.gt'),
('Gloria Patricia',  'Fuentes Ajú',         'Bodeguero',       '4401-0006', 'gfuentes@ferr.gt'),
('Rolando Augusto',  'Gómez Mazariegos',    'Bodeguero',       '4401-0007', 'rgomez@ferr.gt'),
('Silvia Roxana',    'Hernández Pop',       'Vendedor',        '4401-0008', 'shernandez@ferr.gt'),
('Erick Alexander',  'Juárez Chic',         'Cajero',          '4401-0009', 'ejuarez@ferr.gt'),
('Norma Isabel',     'Lemus Chávez',        'Secretaria',      '4401-0010', 'nlemus@ferr.gt'),
('Rubén Estuardo',   'López Tzoc',          'Gerente Ventas',  '4401-0011', 'rlopez@ferr.gt'),
('Ana Rosa',         'Morales Sajbín',      'Vendedor',        '4401-0012', 'amorales@ferr.gt'),
('Carlos Roberto',   'Navarro Quiej',       'Bodeguero',       '4401-0013', 'cnavarro@ferr.gt'),
('Teresa Edith',     'Ordóñez Xiloj',       'Cajero',          '4401-0014', 'tordoniez@ferr.gt'),
('Augusto René',     'Pérez Soto',          'Gerente General', '4401-0015', 'aperez@ferr.gt'),
('Karina Yesenia',   'Quiroa Tun',          'Vendedor',        '4401-0016', 'kquiroa@ferr.gt'),
('Mario Alfonso',    'Ramírez Pac',         'Bodeguero',       '4401-0017', 'mramirez@ferr.gt'),
('Ingrid Paola',     'Salazar Coj',         'Cajero',          '4401-0018', 'isalazar@ferr.gt'),
('Óscar Arturo',     'Torres Xocop',        'Vendedor',        '4401-0019', 'otorres@ferr.gt'),
('Miriam Elizabeth', 'Ucelo Barrera',       'Secretaria',      '4401-0020', 'mucelo@ferr.gt'),
('Fernando Josué',   'Valenzuela Lima',     'Cajero',          '4401-0021', 'fvalenzuela@ferr.gt'),
('Beatriz Lorena',   'Xocop Ixcoy',         'Vendedor',        '4401-0022', 'bxocop@ferr.gt'),
('Armando Vinicio',  'Yanes Sam',           'Bodeguero',       '4401-0023', 'ayanes@ferr.gt'),
('Luz Marina',       'Zamora Toj',          '  Cajero',        '4401-0024', 'lzamora@ferr.gt'),
('Ernesto David',    'Ajú Velásquez',       'Administrador',   '4401-0025', 'eaju@ferr.gt');

-- ── usuarios (27) — contraseñas con pgcrypto bcrypt ─────────
-- Un usuario de prueba funcional por cada rol del negocio:
--   admin     → admin / admin123
--   gerente   → gerente1 / gerente123
--   cajero    → cajero1 / cajero123
--   bodeguero → bodeguero1 / bodega123
--   reportes  → reportes1 / rep123
INSERT INTO usuario (username, password_hash, rol) VALUES
('admin',      crypt('admin123',   gen_salt('bf',10)), 'admin'),
('gerente1',   crypt('gerente123', gen_salt('bf',10)), 'gerente'),
('cajero1',    crypt('cajero123',  gen_salt('bf',10)), 'cajero'),
('bodeguero1', crypt('bodega123',  gen_salt('bf',10)), 'bodeguero'),
('reportes1',  crypt('rep123',     gen_salt('bf',10)), 'reportes'),
('cajero2',    crypt('cajero123',  gen_salt('bf',10)), 'cajero'),
('cajero3',    crypt('cajero123',  gen_salt('bf',10)), 'cajero'),
('cajero4',    crypt('cajero123',  gen_salt('bf',10)), 'cajero'),
('cajero5',    crypt('cajero123',  gen_salt('bf',10)), 'cajero'),
('cajero6',    crypt('cajero123',  gen_salt('bf',10)), 'cajero'),
('cajero7',    crypt('cajero123',  gen_salt('bf',10)), 'cajero'),
('cajero8',    crypt('cajero123',  gen_salt('bf',10)), 'cajero'),
('cajero9',    crypt('cajero123',  gen_salt('bf',10)), 'cajero'),
('cajero10',   crypt('cajero123',  gen_salt('bf',10)), 'cajero'),
('vendedor1',  crypt('vend123',    gen_salt('bf',10)), 'cajero'),
('vendedor2',  crypt('vend123',    gen_salt('bf',10)), 'cajero'),
('vendedor3',  crypt('vend123',    gen_salt('bf',10)), 'cajero'),
('vendedor4',  crypt('vend123',    gen_salt('bf',10)), 'cajero'),
('vendedor5',  crypt('vend123',    gen_salt('bf',10)), 'cajero'),
('gerente2',   crypt('gerente123', gen_salt('bf',10)), 'gerente'),
('gerente3',   crypt('gerente123', gen_salt('bf',10)), 'gerente'),
('admin2',     crypt('admin123',   gen_salt('bf',10)), 'admin'),
('superuser',  crypt('super123',   gen_salt('bf',10)), 'admin'),
('jefe_bodega',crypt('bodega123',  gen_salt('bf',10)), 'gerente'),
('aux_admin',  crypt('aux123',     gen_salt('bf',10)), 'gerente'),
('reportes',   crypt('rep123',     gen_salt('bf',10)), 'gerente'),
('supervisor', crypt('super123',   gen_salt('bf',10)), 'gerente');

-- ── ventas (30) ─────────────────────────────────────────────
INSERT INTO venta (fecha_hora, total, metodo_pago, id_cliente, id_empleado) VALUES
('2025-01-10 09:30:00', 165.00,  'Efectivo',      1,  1),
('2025-01-12 10:15:00', 506.00,  'Tarjeta',        2,  2),
('2025-01-15 11:00:00', 590.00,  'Efectivo',       3,  1),
('2025-01-18 14:30:00', 480.00,  'Transferencia',  4,  3),
('2025-01-20 08:45:00', 536.00,  'Efectivo',       5,  2),
('2025-01-22 15:20:00', 310.00,  'Efectivo',       6,  4),
('2025-01-25 09:10:00', 205.00,  'Tarjeta',        7,  1),
('2025-01-28 11:30:00', 215.00,  'Efectivo',       8,  5),
('2025-02-02 10:00:00', 850.00,  'Tarjeta',        9,  2),
('2025-02-05 14:00:00', 535.00,  'Efectivo',      10,  3),
('2025-02-08 09:30:00', 440.00,  'Efectivo',      11,  1),
('2025-02-10 16:00:00', 298.00,  'Transferencia', 12,  4),
('2025-02-12 11:15:00', 249.00,  'Efectivo',      13,  2),
('2025-02-15 13:30:00', 435.00,  'Tarjeta',       14,  5),
('2025-02-18 10:45:00', 204.00,  'Efectivo',      15,  3),
('2025-02-20 09:00:00', 160.00,  'Efectivo',      16,  1),
('2025-02-22 15:30:00',1075.00,  'Tarjeta',       17,  4),
('2025-02-25 08:30:00', 143.00,  'Efectivo',      18,  2),
('2025-03-01 11:00:00', 738.00,  'Efectivo',      19,  5),
('2025-03-05 14:15:00', 295.00,  'Transferencia', 20,  3),
('2025-03-08 09:45:00', 520.00,  'Efectivo',      21,  1),
('2025-03-10 10:30:00', 288.00,  'Tarjeta',       22,  2),
('2025-03-12 11:00:00', 475.00,  'Efectivo',      23,  4),
('2025-03-15 13:00:00', 340.00,  'Efectivo',      24,  5),
('2025-03-18 14:30:00', 148.00,  'Tarjeta',       25,  3),
('2025-03-20 09:00:00', 190.00,  'Efectivo',       1,  1),
('2025-03-22 10:15:00', 850.00,  'Efectivo',       3,  2),
('2025-03-25 11:30:00', 390.00,  'Transferencia',  5,  4),
('2025-04-01 08:45:00', 319.00,  'Efectivo',       8,  5),
('2025-04-05 15:00:00', 830.00,  'Tarjeta',       10,  3);

-- ── detalle_venta (65 registros) ────────────────────────────
INSERT INTO detalle_venta (cantidad, precio_unitario, subtotal, id_venta, id_producto) VALUES
-- Venta 1 (total 165)
(2,  45.00,  90.00, 1,  1),
(3,  25.00,  75.00, 1,  7),
-- Venta 2 (total 506)
(1, 450.00, 450.00, 2,  4),
(2,  28.00,  56.00, 2, 14),
-- Venta 3 (total 590)
(5,  85.00, 425.00, 3, 16),
(3,  45.00, 135.00, 3, 17),
(2,  15.00,  30.00, 3, 19),
-- Venta 4 (total 480)
(2, 180.00, 360.00, 4, 10),
(10, 12.00, 120.00, 4, 11),
-- Venta 5 (total 536)
(4,  95.00, 380.00, 5, 13),
(4,  28.00, 112.00, 5, 14),
(2,  22.00,  44.00, 5, 15),
-- Venta 6 (total 310)
(2,  65.00, 130.00, 6, 25),
(1, 180.00, 180.00, 6, 26),
-- Venta 7 (total 205)
(1, 120.00, 120.00, 7, 22),
(1,  85.00,  85.00, 7, 23),
-- Venta 8 (total 215)
(3,  35.00, 105.00, 8,  2),
(2,  55.00, 110.00, 8,  3),
-- Venta 9 (total 850)
(1, 850.00, 850.00, 9,  6),
-- Venta 10 (total 535)
(3,  65.00, 195.00, 10, 18),
(4,  85.00, 340.00, 10, 16),
-- Venta 11 (total 440)
(10, 18.00, 180.00, 11,  8),
(3,  45.00, 135.00, 11,  9),
(5,  25.00, 125.00, 11,  7),
-- Venta 12 (total 298)
(3,  32.00,  96.00, 12, 28),
(4,  28.00, 112.00, 12, 29),
(2,  45.00,  90.00, 12, 30),
-- Venta 13 (total 249)
(5,  45.00, 225.00, 13,  1),
(3,   8.00,  24.00, 13, 20),
-- Venta 14 (total 435)
(1, 380.00, 380.00, 14,  5),
(1,  55.00,  55.00, 14,  3),
-- Venta 15 (total 204)
(8,  18.00, 144.00, 15, 12),
(5,  12.00,  60.00, 15, 11),
-- Venta 16 (total 160)
(1,  75.00,  75.00, 16, 24),
(1,  85.00,  85.00, 16, 23),
-- Venta 17 (total 1075)
(10, 85.00, 850.00, 17, 16),
(5,  45.00, 225.00, 17, 17),
-- Venta 18 (total 143)
(5,  15.00,  75.00, 18, 19),
(4,   8.00,  32.00, 18, 20),
(3,  12.00,  36.00, 18, 21),
-- Venta 19 (total 738)
(6,  95.00, 570.00, 19, 13),
(6,  28.00, 168.00, 19, 14),
-- Venta 20 (total 295)
(4,  25.00, 100.00, 20, 27),
(3,  65.00, 195.00, 20, 25),
-- Venta 21 (total 520)
(1, 450.00, 450.00, 21,  4),
(2,  35.00,  70.00, 21,  2),
-- Venta 22 (total 288)
(1, 180.00, 180.00, 22, 10),
(6,  18.00, 108.00, 22, 12),
-- Venta 23 (total 475)
(2,  65.00, 130.00, 23, 18),
(3,  85.00, 255.00, 23, 16),
(2,  45.00,  90.00, 23, 17),
-- Venta 24 (total 340)
(10, 25.00, 250.00, 24,  7),
(5,  18.00,  90.00, 24,  8),
-- Venta 25 (total 148)
(3,  28.00,  84.00, 25, 29),
(2,  32.00,  64.00, 25, 28),
-- Venta 26 (total 190)
(3,  45.00, 135.00, 26,  1),
(1,  55.00,  55.00, 26,  3),
-- Venta 27 (total 850)
(1, 850.00, 850.00, 27,  6),
-- Venta 28 (total 390)
(2, 120.00, 240.00, 28, 22),
(2,  75.00, 150.00, 28, 24),
-- Venta 29 (total 319)
(3,  45.00, 135.00, 29, 30),
(4,  32.00, 128.00, 29, 28),
(2,  28.00,  56.00, 29, 29),
-- Venta 30 (total 830)
(1, 380.00, 380.00, 30,  5),
(1, 450.00, 450.00, 30,  4);

-- ── producto_proveedor (60 registros) ───────────────────────
INSERT INTO producto_proveedor (precio_compra_referencia, id_producto, id_proveedor) VALUES
(28.00,  1,  7),(30.00,  1,  8),(32.00,  1,  1),
(20.00,  2,  7),(22.00,  2,  8),(18.00,  2,  1),
(33.00,  3,  7),(35.00,  3,  8),
(280.00, 4,  9),(295.00, 4,  8),(310.00, 4, 18),
(240.00, 5,  9),(250.00, 5,  8),
(520.00, 6,  9),(540.00, 6, 18),
(14.00,  7, 10),(15.00,  7,  3),(13.00,  7, 21),
(10.00,  8, 10),(11.00,  8,  3),
(28.00,  9, 10),(30.00,  9,  3),
(110.00,10, 11),(115.00,10,  7),
(6.50,  11, 11),(7.00,  11, 21),
(10.00, 12, 11),(11.00, 12, 21),
(60.00, 13, 12),(62.00, 13,  2),
(17.00, 14, 12),(18.00, 14,  2),
(13.00, 15, 12),(14.00, 15,  2),
(50.00, 16, 13),(52.00, 16, 23),
(28.00, 17, 13),(30.00, 17, 23),
(40.00, 18, 14),(42.00, 18, 23),
(8.00,  19,  1),(9.00,  19,  7),
(4.00,  20,  1),(4.50,  20,  7),
(7.00,  21,  1),(7.50,  21,  7),
(75.00, 22, 17),(80.00, 22,  6),
(50.00, 23,  5),(55.00, 23,  6),
(45.00, 24,  5),(48.00, 24,  6),
(40.00, 25,  1),(42.00, 25, 15),
(110.00,26,  1),(115.00,26, 15),
(14.00, 27,  1),(15.00, 27, 15),
(18.00, 28, 22),(20.00, 28,  2),
(16.00, 29, 10),(17.00, 29, 22),
(28.00, 30, 22),(30.00, 30,  2);

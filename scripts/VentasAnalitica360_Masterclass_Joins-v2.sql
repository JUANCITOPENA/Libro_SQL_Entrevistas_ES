-- ============================================================================
-- MASTERCLASS 360° DE JOINS Y SQL AVANZADO EN SQL SERVER (EDICIÓN ENTERPRISE v2)
-- Base de Datos: VentasAnalitica360 (Modelo Estrella 5 Tablas)
-- Volumen: 20 Vendedores | 2,000 Clientes | 50 Productos | 2024-2026 | 5,200 Ventas
-- Reglas de Negocio:
--   * Dim_Productos: PrecioCompra, PrecioVenta, Stock
--   * Dim_Clientes: TipoCliente, CondicionPago (Contado, Crédito 15/30/60), MetodoPago
--   * Frecuencia Clientes: 90% Recurrentes (1-1800), 5% Esporádicos (1801-1900), 5% Sin Compras (1901-2000)
--   * Fact_Ventas EstatusEntrega: 90% Entregado, 5% Cancelado, 3% Devuelto, 2% Producto Averiado
-- Autor: Ing. Juancito Peña Vizcaíno | Estándar T-SQL Validado
-- ============================================================================

SET NOCOUNT ON;
GO

-- ============================================================================
-- MÓDULO 1: ARQUITECTURA Y CREACIÓN DEL MODELO ESTRELLA (DESDE CERO)
-- ============================================================================
IF DB_ID('VentasAnalitica360') IS NULL
    CREATE DATABASE VentasAnalitica360;
GO

USE VentasAnalitica360;
GO

-- Limpieza segura si se re-ejecuta el script en laboratorio
IF OBJECT_ID('dbo.vw_ReporteImpacto360', 'V') IS NOT NULL DROP VIEW dbo.vw_ReporteImpacto360;
IF OBJECT_ID('dbo.Fact_Ventas', 'U') IS NOT NULL DROP TABLE dbo.Fact_Ventas;
IF OBJECT_ID('dbo.Dim_Clientes', 'U') IS NOT NULL DROP TABLE dbo.Dim_Clientes;
IF OBJECT_ID('dbo.Dim_Productos', 'U') IS NOT NULL DROP TABLE dbo.Dim_Productos;
IF OBJECT_ID('dbo.Dim_Vendedores', 'U') IS NOT NULL DROP TABLE dbo.Dim_Vendedores;
IF OBJECT_ID('dbo.Dim_Tiempo', 'U') IS NOT NULL DROP TABLE dbo.Dim_Tiempo;
GO

-- 1. Dim_Clientes (Incluye TipoCliente, CondicionPago y MetodoPagoHabitual)
CREATE TABLE dbo.Dim_Clientes (
    ClienteID          INT IDENTITY(1,1) PRIMARY KEY,
    Nombre             NVARCHAR(100) NOT NULL,
    TipoCliente        NVARCHAR(40)  NOT NULL, -- Corporativo, Enterprise, PyME, Retail, Gobierno
    CondicionPago      NVARCHAR(30)  NOT NULL, -- Contado, Crédito 15 días, Crédito 30 días, Crédito 60 días
    MetodoPagoHabitual NVARCHAR(30)  NOT NULL, -- Efectivo, Transferencia, Cheque
    Ciudad             NVARCHAR(60)  NOT NULL
);

-- 2. Dim_Productos (Incluye PrecioCompra, PrecioVenta y Stock)
CREATE TABLE dbo.Dim_Productos (
    ProductoID   INT IDENTITY(1,1) PRIMARY KEY,
    Producto     NVARCHAR(100) NOT NULL,
    Categoria    NVARCHAR(50)  NOT NULL,
    PrecioCompra DECIMAL(12,2) NOT NULL,
    PrecioVenta  DECIMAL(12,2) NOT NULL,
    Stock        INT           NOT NULL
);

-- 3. Dim_Vendedores (incluye SupervisorID para SELF JOIN)
CREATE TABLE dbo.Dim_Vendedores (
    VendedorID   INT IDENTITY(1,1) PRIMARY KEY,
    Vendedor     NVARCHAR(100) NOT NULL,
    Zona         NVARCHAR(50)  NOT NULL,
    SupervisorID INT NULL REFERENCES dbo.Dim_Vendedores(VendedorID)
);

-- 4. Dim_Tiempo
CREATE TABLE dbo.Dim_Tiempo (
    FechaID   INT IDENTITY(1,1) PRIMARY KEY,
    Fecha     DATE NOT NULL,
    NumMes    INT NOT NULL,
    Mes       NVARCHAR(20) NOT NULL,
    Trimestre NVARCHAR(10) NOT NULL,
    Anio      INT NOT NULL
);

-- 5. Fact_Ventas (Incluye MetodoPago y EstatusEntrega; ClienteID/ProductoID permiten NULL para auditoría)
CREATE TABLE dbo.Fact_Ventas (
    VentaID        INT IDENTITY(1,1) PRIMARY KEY,
    ClienteID      INT NULL REFERENCES dbo.Dim_Clientes(ClienteID),
    ProductoID     INT NULL REFERENCES dbo.Dim_Productos(ProductoID),
    VendedorID     INT NOT NULL REFERENCES dbo.Dim_Vendedores(VendedorID),
    FechaID        INT NOT NULL REFERENCES dbo.Dim_Tiempo(FechaID),
    Cantidad       INT NOT NULL,
    Descuento      DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    MetodoPago     NVARCHAR(30) NOT NULL, -- Efectivo, Transferencia, Cheque
    EstatusEntrega NVARCHAR(30) NOT NULL  -- Entregado (90%), Cancelado (5%), Devuelto (3%), Producto Averiado (2%)
);
GO

-- ============================================================================
-- CARGA DE DATOS REALES MASIVOS (SET-BASED T-SQL)
-- ============================================================================

-- A. INSERTAR 20 VENDEDORES REALES CON JERARQUÍA MULTINIVEL (IDs 1 al 20)
INSERT INTO dbo.Dim_Vendedores (Vendedor, Zona, SupervisorID) VALUES
('Juancito Peña Vizcaíno', 'Nacional',      NULL), -- ID 1: Director General
('María Fernanda López',   'Metro Norte',   1),    -- ID 2: Gerente Zona
('Carlos Alberto Méndez',  'Cibao Central', 1),    -- ID 3: Gerente Zona
('Luis Eduardo Torres',    'Región Este',   1),    -- ID 4: Gerente Zona
('Elena Patricia Díaz',    'Región Sur',    1),    -- ID 5: Gerente Zona
('Roberto José Santana',   'Metro Norte',   2),    -- ID 6
('Ana Gabriela Morales',   'Metro Norte',   2),    -- ID 7
('Pedro Antonio Castillo', 'Metro Norte',   2),    -- ID 8
('Sofía Isabel Vargas',    'Cibao Central', 3),    -- ID 9
('Miguel Ángel Peralta',   'Cibao Central', 3),    -- ID 10
('Laura Beatriz Guzmán',   'Cibao Central', 3),    -- ID 11
('Javier Alejandro Cruz',  'Cibao Central', 3),    -- ID 12
('Carmen Rosa Tavárez',    'Región Este',   4),    -- ID 13
('Daniela Nicole Reyes',   'Región Este',   4),    -- ID 14
('Fernando Manuel Ortiz',  'Región Este',   4),    -- ID 15
('Patricia Carolina Núñez','Región Sur',    5),    -- ID 16
('Héctor Ramón Bautista',  'Región Sur',    5),    -- ID 17
('Valeria Alejandra Soto', 'Región Sur',    5),    -- ID 18
('Ricardo Andrés Medina',  'Metro Norte',   2),    -- ID 19
('Gabriela Sofía Almonte', 'Región Este',   4);    -- ID 20
GO

-- B. INSERTAR 50 PRODUCTOS REALES CON PRECIO_COMPRA, PRECIO_VENTA Y STOCK (IDs 1 al 50)
-- Productos del 46 al 50 quedarán SIN ventas para demostrar RIGHT JOIN y RIGHT ANTI JOIN
INSERT INTO dbo.Dim_Productos (Producto, Categoria, PrecioCompra, PrecioVenta, Stock) VALUES
('Laptop Dell Latitude 5540',         'Computadoras',    49500.00,  68500.00,  45),
('Laptop Lenovo ThinkPad T14 Gen 4',  'Computadoras',    54200.00,  74900.00,  38),
('MacBook Pro 14 M3 Pro',             'Computadoras',    96000.00, 128000.00,  20),
('Desktop HP EliteDesk 800 G9',       'Computadoras',    40500.00,  56000.00,  52),
('Workstation Dell Precision 3660',   'Computadoras',    85000.00, 115000.00,  15),
('Monitor Dell UltraSharp 27 4K',     'Monitores',       20200.00,  28500.00,  60),
('Monitor LG 34 UltraWide Curvo',     'Monitores',       23000.00,  32000.00,  42),
('Monitor Samsung ViewFinity 24 FHD', 'Monitores',        9400.00,  13500.00, 110),
('Monitor ASUS ProArt 27 OLED',       'Monitores',       36000.00,  49000.00,  18),
('Monitor BenQ PD2705U Diseño',       'Monitores',       19100.00,  26800.00,  34),
('Licencia SQL Server Standard 2022', 'Software',        64000.00,  89000.00, 200),
('Suscripción Power BI Pro Anual',    'Software',        10200.00,  14500.00, 500),
('Licencia Microsoft 365 Business',   'Software',         7900.00,  11200.00, 450),
('Licencia Windows Server 2022 Std',  'Software',        38500.00,  54000.00, 150),
('Suite Adobe Creative Cloud Anual',  'Software',        27500.00,  38500.00, 180),
('Antivirus Kaspersky Endpoint 10u',  'Software',        13500.00,  19500.00, 220),
('Licencia Tableau Creator Anual',    'Software',        34800.00,  48000.00, 120),
('Veeam Backup & Replication Ess.',   'Software',        30000.00,  42000.00,  95),
('Silla Ergonómica Herman Miller',    'Mobiliario',      47000.00,  65000.00,  25),
('Silla Ejecutiva Malla Pro Mesh',    'Mobiliario',      12800.00,  18500.00,  85),
('Escritorio Elevable Standing Desk', 'Mobiliario',      20500.00,  29500.00,  40),
('Mesa de Juntas Ejecutiva 8 Puestos','Mobiliario',      31000.00,  44000.00,  16),
('Archivador Metálico 4 Gavetas',     'Mobiliario',      10200.00,  14800.00,  70),
('Estación Modular Doble Oficina',    'Mobiliario',      25200.00,  36000.00,  30),
('Router Cisco Meraki MX67',          'Redes',           33500.00,  46500.00,  36),
('Switch Ubiquiti UniFi 24 PoE',      'Redes',           19800.00,  27900.00,  55),
('Access Point Ubiquiti U6 Pro',      'Redes',            8900.00,  12800.00, 130),
('Firewall Fortinet FortiGate 60F',   'Redes',           42000.00,  58000.00,  28),
('Cableado Estructurado Cat6 Caja',   'Redes',            6100.00,   8900.00, 160),
('Patch Panel 24 Puertos Cat6A',      'Redes',            3600.00,   5400.00, 140),
('Servidor Dell PowerEdge T350',      'Servidores',     108000.00, 145000.00,  14),
('Servidor HPE ProLiant ML110 Gen11', 'Servidores',     121000.00, 162000.00,  12),
('NAS Synology DS923+ 4 Bahías',      'Servidores',      29500.00,  41000.00,  32),
('Disco Duro Enterprise SAS 4TB',     'Servidores',      11500.00,  16500.00,  90),
('UPS APC Smart-UPS 1500VA LCD',      'Energía',         22400.00,  31500.00,  48),
('UPS Eaton 3000VA Rackmount',        'Energía',         46500.00,  64000.00,  22),
('Impresora Láser HP LaserJet Pro',   'Impresión',       15000.00,  21500.00,  65),
('Multifuncional Epson EcoTank L6490','Impresión',       18900.00,  26900.00,  50),
('Escáner Documental Fujitsu fi-8170','Impresión',       37500.00,  52000.00,  24),
('Teclado Mecánico Logitech MX Keys', 'Periféricos',      5300.00,   7800.00, 150),
('Mouse Ergonómico Logitech MX 3S',   'Periféricos',      4600.00,   6900.00, 175),
('Webcam Logitech Brio 4K Pro',       'Periféricos',      8100.00,  11500.00,  95),
('Diadema Jabra Evolve2 65 Wireless', 'Periféricos',      9900.00,  14200.00,  80),
('Docking Station Dell WD19TBS',      'Periféricos',     11800.00,  16800.00,  72),
('Proyector Epson PowerLite 4K',      'Audiovisual',     42500.00,  59000.00,  19),
-- Productos del 46 al 50: NUNCA VENDIDOS (Para demostrar RIGHT JOIN y RIGHT ANTI JOIN)
('Impresora 3D Industrial Formlabs',  'Innovación',     138000.00, 185000.00,   6),
('Gafas Realidad Mixta HoloLens 2',   'Innovación',     158000.00, 210000.00,   4),
('Plotter HP DesignJet T650 36"',     'Impresión',       98000.00, 135000.00,   8),
('Pizarra Interactiva Samsung Flip',  'Audiovisual',     86000.00, 118000.00,  10),
('Servidor Rack Blade HPE Synergy',   'Servidores',     255000.00, 340000.00,   3);
GO

-- C. INSERTAR 2,000 CLIENTES REALES CON TIPO, CONDICIÓN DE PAGO Y MÉTODO HABITUAL
WITH Nombres AS (
    SELECT v.N, ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS rn
    FROM (VALUES 
        ('Juan'),('José'),('Luis'),('Carlos'),('Jorge'),('Manuel'),('Pedro'),('Francisco'),('Miguel'),('Rafael'),
        ('Ramón'),('Víctor'),('Héctor'),('Daniel'),('Alejandro'),('Fernando'),('Ricardo'),('Eduardo'),('Roberto'),('Andrés'),
        ('María'),('Ana'),('Carmen'),('Laura'),('Sofía'),('Paula'),('Andrea'),('Valeria'),('Gabriela'),('Daniela'),
        ('Patricia'),('Carolina'),('Fernanda'),('Lucía'),('Elena'),('Isabel'),('Beatriz'),('Rosa'),('Claudia'),('Mónica'),
        ('Raúl'),('Óscar'),('Alberto'),('Mario'),('Sergio'),('Guillermo'),('César'),('Julio'),('Arturo'),('Ernesto')
    ) v(N)
),
Apellidos AS (
    SELECT v.A, ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS rn
    FROM (VALUES
        ('Peña'),('Vizcaíno'),('Rodríguez'),('Pérez'),('González'),('García'),('Martínez'),('López'),('Sánchez'),('Ramírez'),
        ('Cruz'),('Gómez'),('Flores'),('Morales'),('Vázquez'),('Jiménez'),('Reyes'),('Díaz'),('Torres'),('Gutiérrez'),
        ('Ruiz'),('Méndez'),('Hernández'),('Ortiz'),('Castillo'),('Moreno'),('Romero'),('Álvarez'),('Rivera'),('Chávez'),
        ('Vargas'),('Ramos'),('Mendoza'),('Almonte'),('Tavárez'),('Santana'),('Bautista'),('Peralta'),('Núñez'),('Guzmán')
    ) v(A)
),
Ciudades AS (
    SELECT * FROM (VALUES 
        (1, 'Santo Domingo',        'Corporativo'),
        (2, 'Santiago',             'Enterprise'),
        (3, 'Punta Cana',           'Corporativo'),
        (4, 'La Vega',              'PyME'),
        (5, 'San Cristóbal',        'Retail'),
        (6, 'San Pedro de Macorís', 'PyME'),
        (7, 'Puerto Plata',         'Retail'),
        (8, 'La Romana',            'Gobierno')
    ) c(ID, Ciudad, TipoCliente)
),
Combinados AS (
    SELECT TOP (2000)
        ROW_NUMBER() OVER (ORDER BY n.rn, a.rn) AS SeqID,
        CONCAT(n.N, ' ', a.A) AS Nombre,
        c.TipoCliente,
        c.Ciudad
    FROM Nombres n
    CROSS JOIN Apellidos a
    INNER JOIN Ciudades c ON ((n.rn + a.rn) % 8) + 1 = c.ID
    ORDER BY n.rn, a.rn
)
INSERT INTO dbo.Dim_Clientes (Nombre, TipoCliente, CondicionPago, MetodoPagoHabitual, Ciudad)
SELECT
    Nombre,
    TipoCliente,
    CASE 
        WHEN TipoCliente = 'Retail' THEN 'Contado'
        WHEN TipoCliente = 'PyME' THEN CASE (SeqID % 2) WHEN 0 THEN 'Contado' ELSE 'Crédito 15 días' END
        WHEN TipoCliente = 'Corporativo' THEN CASE (SeqID % 3) WHEN 0 THEN 'Crédito 15 días' WHEN 1 THEN 'Crédito 30 días' ELSE 'Contado' END
        WHEN TipoCliente IN ('Enterprise', 'Gobierno') THEN CASE (SeqID % 3) WHEN 0 THEN 'Crédito 30 días' WHEN 1 THEN 'Crédito 60 días' ELSE 'Crédito 15 días' END
        ELSE 'Contado'
    END AS CondicionPago,
    CASE (SeqID % 3)
        WHEN 0 THEN 'Transferencia'
        WHEN 1 THEN 'Cheque'
        ELSE 'Efectivo'
    END AS MetodoPagoHabitual,
    Ciudad
FROM Combinados
ORDER BY SeqID;
GO

-- D. INSERTAR DIM_TIEMPO COMPLETA: 01-ENE-2024 AL 21-DIC-2026 (Todos los meses completos)
DECLARE @FechaInicio DATE = '2024-01-01';
DECLARE @FechaFin    DATE = '2026-12-21';

WITH Numeros AS (
    SELECT TOP (DATEDIFF(DAY, @FechaInicio, @FechaFin) + 1)
        ROW_NUMBER() OVER (ORDER BY a.object_id) - 1 AS n
    FROM sys.all_objects a
    CROSS JOIN sys.all_objects b
),
Fechas AS (
    SELECT DATEADD(DAY, n, @FechaInicio) AS Fecha
    FROM Numeros
)
INSERT INTO dbo.Dim_Tiempo (Fecha, NumMes, Mes, Trimestre, Anio)
SELECT
    Fecha,
    MONTH(Fecha) AS NumMes,
    CASE MONTH(Fecha)
        WHEN 1  THEN 'Enero'      WHEN 2  THEN 'Febrero'
        WHEN 3  THEN 'Marzo'      WHEN 4  THEN 'Abril'
        WHEN 5  THEN 'Mayo'       WHEN 6  THEN 'Junio'
        WHEN 7  THEN 'Julio'      WHEN 8  THEN 'Agosto'
        WHEN 9  THEN 'Septiembre' WHEN 10 THEN 'Octubre'
        WHEN 11 THEN 'Noviembre'  WHEN 12 THEN 'Diciembre'
    END AS Mes,
    CONCAT('Q', DATEPART(QUARTER, Fecha)) AS Trimestre,
    YEAR(Fecha) AS Anio
FROM Fechas
ORDER BY Fecha;
GO

-- E. INSERTAR 5,200 VENTAS REALES CON DISTRIBUCIÓN EXACTA DE CLIENTES Y ESTATUS DE ENTREGA
-- Reglas aplicadas:
--   1. Clientes 1 al 1800 (90% = 1,800 clientes): Compran SIEMPRE (5,075 transacciones)
--   2. Clientes 1801 al 1900 (5% = 100 clientes): Compran ALGUNAS VECES (100 transacciones = 1 compra c/u)
--   3. Clientes 1901 al 2000 (5% = 100 clientes): NO COMPRAN NUNCA (0 transacciones -> LEFT ANTI JOIN)
--   4. Estatus de Entrega sobre 5,200 ventas:
--      * 90% Entregado (4,680 registros)
--      * 5%  Cancelado (260 registros)
--      * 3%  Devuelto (156 registros)
--      * 2%  Producto Averiado (104 registros)

DECLARE @TotalDias INT = (SELECT COUNT(*) FROM dbo.Dim_Tiempo);

WITH GeneradorVentas AS (
    SELECT TOP (5200)
        ROW_NUMBER() OVER (ORDER BY a.object_id, b.object_id) AS n
    FROM sys.all_objects a
    CROSS JOIN sys.all_objects b
),
ClientesPorTipo AS (
    SELECT
        ClienteID,
        TipoCliente,
        ROW_NUMBER() OVER (PARTITION BY TipoCliente ORDER BY ClienteID) AS rn,
        COUNT(*) OVER (PARTITION BY TipoCliente) AS cnt
    FROM dbo.Dim_Clientes
    WHERE ClienteID <= 1800
),
VentasConCliente AS (
    SELECT
        g.n,
        CASE
            -- 1..1800: 1 compra base garantizada para los 1,800 clientes recurrentes
            WHEN g.n <= 1800 THEN g.n
            -- 1801..2925 (1,125 ventas): Enterprise -> ~6.0 pedidos/cliente (Campeones/VIP)
            WHEN g.n <= 2925 THEN (SELECT TOP 1 ClienteID FROM ClientesPorTipo WHERE TipoCliente = 'Enterprise'  AND rn = ((g.n * 17) % cnt) + 1)
            -- 2926..4025 (1,100 ventas): Corporativo -> ~3.4 pedidos/cliente
            WHEN g.n <= 4025 THEN (SELECT TOP 1 ClienteID FROM ClientesPorTipo WHERE TipoCliente = 'Corporativo' AND rn = ((g.n * 19) % cnt) + 1)
            -- 4026..4825 (800 ventas): Retail -> ~2.8 pedidos/cliente (Frecuente / Ticket bajo)
            WHEN g.n <= 4825 THEN (SELECT TOP 1 ClienteID FROM ClientesPorTipo WHERE TipoCliente = 'Retail'      AND rn = ((g.n * 23) % cnt) + 1)
            -- 4826..5025 (200 ventas): PyME -> ~1.4 pedidos/cliente
            WHEN g.n <= 5025 THEN (SELECT TOP 1 ClienteID FROM ClientesPorTipo WHERE TipoCliente = 'PyME'        AND rn = ((g.n * 29) % cnt) + 1)
            -- 5026..5075 (50 ventas): Gobierno -> ~1.2 pedidos/cliente (Licitaciones puntuales)
            WHEN g.n <= 5075 THEN (SELECT TOP 1 ClienteID FROM ClientesPorTipo WHERE TipoCliente = 'Gobierno'    AND rn = ((g.n * 31) % cnt) + 1)
            -- 5076..5175 (100 ventas): Clientes esporádicos (IDs 1801..1900, 1 compra c/u)
            WHEN g.n <= 5175 THEN 1800 + (g.n - 5075)
            -- 5176..5200 (25 ventas): Ventas huérfanas para FULL ANTI JOIN
            ELSE NULL
        END AS ClienteID,
        ((g.n * 13) % 45) + 1         AS ProductoID,           -- Productos 1..45 (46..50 quedan sin ventas)
        ((g.n * 7)  % 20) + 1         AS VendedorID,           -- Los 20 vendedores
        ((g.n - 1)  % @TotalDias) + 1 AS FechaID,              -- Todos los días/meses 2024 a 21-Dic-2026
        CASE (g.n % 5)
            WHEN 0 THEN 0.00
            WHEN 1 THEN 0.05
            WHEN 2 THEN 0.10
            WHEN 3 THEN 0.00
            ELSE 0.15
        END AS Descuento,
        -- Distribución exacta de Estatus de Entrega usando módulo 100 (90% / 5% / 3% / 2%)
        CASE 
            WHEN ((g.n - 1) % 100) < 90 THEN 'Entregado'       -- 0..89  = 90%
            WHEN ((g.n - 1) % 100) < 95 THEN 'Cancelado'       -- 90..94 = 5%
            WHEN ((g.n - 1) % 100) < 98 THEN 'Devuelto'        -- 95..97 = 3%
            ELSE 'Producto Averiado'                           -- 98..99 = 2%
        END AS EstatusEntrega
    FROM GeneradorVentas g
)
INSERT INTO dbo.Fact_Ventas (ClienteID, ProductoID, VendedorID, FechaID, Cantidad, Descuento, MetodoPago, EstatusEntrega)
SELECT
    vp.ClienteID,
    vp.ProductoID,
    vp.VendedorID,
    vp.FechaID,
    -- Cantidad realista diferenciada por segmento (TipoCliente)
    CASE c.TipoCliente
        WHEN 'Gobierno'    THEN ((vp.n * 3) % 9) + 12          -- 12..20 uds (licitaciones grandes)
        WHEN 'Enterprise'  THEN ((vp.n * 3) % 7) + 6           -- 6..12 uds  (pedidos corporativos altos)
        WHEN 'Corporativo' THEN ((vp.n * 3) % 5) + 5           -- 5..9 uds   (pedidos medianos-altos)
        WHEN 'PyME'        THEN ((vp.n * 3) % 4) + 3           -- 3..6 uds   (pedidos medianos)
        WHEN 'Retail'      THEN ((vp.n * 3) % 3) + 1           -- 1..3 uds   (compras pequeñas frecuentes)
        ELSE ((vp.n * 3) % 5) + 1
    END AS Cantidad,
    vp.Descuento,
    COALESCE(c.MetodoPagoHabitual, 'Efectivo') AS MetodoPago,
    vp.EstatusEntrega
FROM VentasConCliente vp
LEFT JOIN dbo.Dim_Clientes c ON vp.ClienteID = c.ClienteID
ORDER BY vp.n;
GO

-- ============================================================================
-- VALIDACIÓN DE REGLAS DE NEGOCIO, VOLUMEN Y PORCENTAJES
-- ============================================================================

-- 1. Conteo general de tablas
SELECT 'Dim_Vendedores' AS Tabla, COUNT(*) AS Registros FROM dbo.Dim_Vendedores
UNION ALL SELECT 'Dim_Clientes',  COUNT(*) FROM dbo.Dim_Clientes
UNION ALL SELECT 'Dim_Productos', COUNT(*) FROM dbo.Dim_Productos
UNION ALL SELECT 'Dim_Tiempo',    COUNT(*) FROM dbo.Dim_Tiempo
UNION ALL SELECT 'Fact_Ventas',   COUNT(*) FROM dbo.Fact_Ventas;

-- 2. Auditoría exacta de Estatus de Entrega (90% / 5% / 3% / 2%)
SELECT 
    EstatusEntrega,
    COUNT(*) AS CantidadVentas,
    CAST(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER () AS DECIMAL(5,2)) AS PorcentajeReal
FROM dbo.Fact_Ventas
GROUP BY EstatusEntrega
ORDER BY CantidadVentas DESC;

-- 3. Auditoría exacta de Comportamiento de Clientes (90% Siempre / 5% Algunas veces / 5% Nunca)
WITH FrecuenciaClientes AS (
    SELECT 
        c.ClienteID,
        COUNT(f.VentaID) AS TotalCompras,
        CASE 
            WHEN COUNT(f.VentaID) = 0 THEN '5% - No compran nunca'
            WHEN COUNT(f.VentaID) = 1 THEN '5% - Compran algunas veces'
            ELSE '90% - Compran siempre'
        END AS PerfilCompra
    FROM dbo.Dim_Clientes c
    LEFT JOIN dbo.Fact_Ventas f ON c.ClienteID = f.ClienteID
    GROUP BY c.ClienteID
)
SELECT 
    PerfilCompra,
    COUNT(*) AS CantidadClientes,
    CAST(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER () AS DECIMAL(5,2)) AS PorcentajeClientes
FROM FrecuenciaClientes
GROUP BY PerfilCompra
ORDER BY CantidadClientes DESC;

-- 4. Verificación de cobertura mensual completa (2024 - Dic 2026)
SELECT t.Anio, t.NumMes, t.Mes, COUNT(f.VentaID) AS TotalTransacciones
FROM dbo.Dim_Tiempo t
LEFT JOIN dbo.Fact_Ventas f ON t.FechaID = f.FechaID
GROUP BY t.Anio, t.NumMes, t.Mes
ORDER BY t.Anio, t.NumMes;
GO

-- ============================================================================
-- MÓDULO 2: DOMINIO TOTAL DE LOS JOINS (TEORÍA DE CONJUNTOS + PRÁCTICA)
-- ============================================================================

-- 1. INNER JOIN (Intersección A ∩ B: Ventas válidas con cálculo de Margen y Utilidad)
SELECT TOP (20)
    f.VentaID, t.Fecha, c.Nombre AS Cliente, c.CondicionPago, f.MetodoPago,
    p.Producto, f.Cantidad, f.EstatusEntrega,
    CAST(f.Cantidad * p.PrecioVenta * (1 - f.Descuento) AS DECIMAL(12,2)) AS VentaNeta,
    CAST(f.Cantidad * (p.PrecioVenta * (1 - f.Descuento) - p.PrecioCompra) AS DECIMAL(12,2)) AS UtilidadNeta
FROM dbo.Dim_Clientes AS c
INNER JOIN dbo.Fact_Ventas AS f ON c.ClienteID = f.ClienteID
INNER JOIN dbo.Dim_Productos AS p ON f.ProductoID = p.ProductoID
INNER JOIN dbo.Dim_Tiempo AS t ON f.FechaID = t.FechaID
ORDER BY f.VentaID;

-- 2. LEFT JOIN (Conjunto A completo + coincidencias de B)
SELECT TOP (20)
    c.ClienteID, c.Nombre, c.TipoCliente, c.CondicionPago, COUNT(f.VentaID) AS ComprasRealizadas
FROM dbo.Dim_Clientes AS c
LEFT JOIN dbo.Fact_Ventas AS f ON c.ClienteID = f.ClienteID
GROUP BY c.ClienteID, c.Nombre, c.TipoCliente, c.CondicionPago
ORDER BY c.ClienteID DESC;

-- 3. LEFT ANTI JOIN (Diferencia A - B: Los 100 Clientes [5%] que NUNCA han comprado)
SELECT c.ClienteID, c.Nombre, c.TipoCliente, c.CondicionPago, c.Ciudad
FROM dbo.Dim_Clientes AS c
LEFT JOIN dbo.Fact_Ventas AS f ON c.ClienteID = f.ClienteID
WHERE f.ClienteID IS NULL
ORDER BY c.ClienteID;

-- 4. RIGHT JOIN (Conjunto B completo: Productos, Stock y veces vendido)
SELECT p.ProductoID, p.Producto, p.Categoria, p.Stock, p.PrecioCompra, p.PrecioVenta,
       COUNT(f.VentaID) AS VecesVendido
FROM dbo.Fact_Ventas AS f
RIGHT JOIN dbo.Dim_Productos AS p ON f.ProductoID = p.ProductoID
GROUP BY p.ProductoID, p.Producto, p.Categoria, p.Stock, p.PrecioCompra, p.PrecioVenta
ORDER BY VecesVendido ASC, p.ProductoID;

-- 5. RIGHT ANTI JOIN (Diferencia B - A: Los 5 Productos en inventario SIN ventas)
SELECT p.ProductoID, p.Producto, p.Categoria, p.Stock, p.PrecioCompra, p.PrecioVenta
FROM dbo.Fact_Ventas AS f
RIGHT JOIN dbo.Dim_Productos AS p ON f.ProductoID = p.ProductoID
WHERE f.ProductoID IS NULL
ORDER BY p.ProductoID;

-- 6. FULL OUTER JOIN (Unión A ∪ B)
SELECT TOP (25)
    COALESCE(c.Nombre, 'SIN CLIENTE ASIGNADO') AS Cliente,
    f.VentaID,
    f.EstatusEntrega,
    f.Cantidad
FROM dbo.Dim_Clientes AS c
FULL OUTER JOIN dbo.Fact_Ventas AS f ON c.ClienteID = f.ClienteID
ORDER BY f.VentaID DESC;

-- 7. FULL ANTI JOIN (Diferencia Simétrica A △ B: 100 Clientes sin compra + 25 Ventas huérfanas = 125 anomalías)
SELECT c.ClienteID, c.Nombre AS ClienteSinCompra, f.VentaID AS VentaHuerfana, f.EstatusEntrega
FROM dbo.Dim_Clientes AS c
FULL OUTER JOIN dbo.Fact_Ventas AS f ON c.ClienteID = f.ClienteID
WHERE c.ClienteID IS NULL OR f.ClienteID IS NULL
ORDER BY f.VentaID DESC, c.ClienteID;

-- 8. CROSS JOIN (Producto Cartesiano A × B: Matriz TipoCliente x CondicionPago x Categoria)
SELECT DISTINCT c.TipoCliente, c.CondicionPago, p.Categoria
FROM dbo.Dim_Clientes AS c
CROSS JOIN dbo.Dim_Productos AS p
ORDER BY c.TipoCliente, c.CondicionPago, p.Categoria;

-- 9. SELF JOIN (Jerarquía de los 20 Vendedores y sus Supervisores)
SELECT v.VendedorID, v.Vendedor AS Ejecutivo, v.Zona,
       COALESCE(s.Vendedor, 'Dirección General') AS Supervisor
FROM dbo.Dim_Vendedores AS v
LEFT JOIN dbo.Dim_Vendedores AS s ON v.SupervisorID = s.VendedorID
ORDER BY v.VendedorID;
GO

-- ============================================================================
-- MÓDULO 4: SQL AVANZADO (CTEs, WINDOW FUNCTIONS, PIVOT CON TOTALES Y VISTA MAESTRA)
-- ============================================================================

-- 1. CTE + WINDOW FUNCTIONS (Solo ventas 'Entregado' para ingresos reales efectivos)
WITH VentasMensuales AS (
    SELECT t.Anio, t.NumMes, t.Mes, p.Categoria,
           SUM(CAST(f.Cantidad * p.PrecioVenta * (1 - f.Descuento) AS DECIMAL(14,2))) AS TotalMonto
    FROM dbo.Fact_Ventas AS f
    INNER JOIN dbo.Dim_Productos AS p ON f.ProductoID = p.ProductoID
    INNER JOIN dbo.Dim_Tiempo AS t ON f.FechaID = t.FechaID
    WHERE f.EstatusEntrega = 'Entregado'
    GROUP BY t.Anio, t.NumMes, t.Mes, p.Categoria
)
SELECT Anio, Mes, Categoria, TotalMonto,
       ROW_NUMBER() OVER (PARTITION BY Anio ORDER BY TotalMonto DESC) AS FilaAnual,
       RANK()       OVER (PARTITION BY Anio ORDER BY TotalMonto DESC) AS RankingAnual,
       SUM(TotalMonto) OVER (PARTITION BY Anio ORDER BY NumMes ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS AcumuladoAnual
FROM VentasMensuales
ORDER BY Anio, NumMes, Categoria;

-- 2. PIVOT: Reporte Ejecutivo de los 12 Meses por Categoría con TOTALES HORIZONTALES y VERTICALES
SELECT 
    CASE WHEN GROUPING(Categoria) = 1 THEN 'TOTAL VERTICAL' ELSE Categoria END AS Categoria,
    SUM(COALESCE([Enero], 0))      AS Enero,
    SUM(COALESCE([Febrero], 0))    AS Febrero,
    SUM(COALESCE([Marzo], 0))      AS Marzo,
    SUM(COALESCE([Abril], 0))      AS Abril,
    SUM(COALESCE([Mayo], 0))       AS Mayo,
    SUM(COALESCE([Junio], 0))      AS Junio,
    SUM(COALESCE([Julio], 0))      AS Julio,
    SUM(COALESCE([Agosto], 0))     AS Agosto,
    SUM(COALESCE([Septiembre], 0)) AS Sept,
    SUM(COALESCE([Octubre], 0))    AS Octubre,
    SUM(COALESCE([Noviembre], 0))  AS Nov,
    SUM(COALESCE([Diciembre], 0))  AS Diciembre,
    -- Columna final con todos los totales horizontales (suma de Enero a Diciembre por fila)
    SUM(
        COALESCE([Enero], 0) + COALESCE([Febrero], 0) + COALESCE([Marzo], 0) +
        COALESCE([Abril], 0) + COALESCE([Mayo], 0)    + COALESCE([Junio], 0) +
        COALESCE([Julio], 0) + COALESCE([Agosto], 0)  + COALESCE([Septiembre], 0) +
        COALESCE([Octubre], 0) + COALESCE([Noviembre], 0) + COALESCE([Diciembre], 0)
    ) AS TotalHorizontal
FROM (
    SELECT 
        p.Categoria, 
        t.Mes,
        CAST(f.Cantidad * p.PrecioVenta * (1 - f.Descuento) AS DECIMAL(14,2)) AS Monto
    FROM dbo.Fact_Ventas AS f
    INNER JOIN dbo.Dim_Productos AS p ON f.ProductoID = p.ProductoID
    INNER JOIN dbo.Dim_Tiempo AS t    ON f.FechaID = t.FechaID
    WHERE f.EstatusEntrega = 'Entregado'
) AS Fuente
PIVOT (
    SUM(Monto) FOR Mes IN (
        [Enero], [Febrero], [Marzo], [Abril], [Mayo], [Junio],
        [Julio], [Agosto], [Septiembre], [Octubre], [Noviembre], [Diciembre]
    )
) AS TablaDinamica
GROUP BY ROLLUP(Categoria)
ORDER BY GROUPING(Categoria), Categoria;
GO

-- 3. VISTA MAESTRA DE PRODUCCIÓN (vw_ReporteImpacto360 con Margen, Crédito y Estatus)
CREATE VIEW dbo.vw_ReporteImpacto360 AS
SELECT
    f.VentaID,
    t.Fecha,
    t.NumMes,
    t.Mes,
    t.Trimestre,
    t.Anio,
    COALESCE(c.Nombre, 'Cliente Pendiente')           AS Cliente,
    COALESCE(c.TipoCliente, 'Sin Asignar')            AS TipoCliente,
    COALESCE(c.CondicionPago, 'Contado')              AS CondicionPago,
    f.MetodoPago,
    COALESCE(c.Ciudad, 'No Definida')                 AS Ciudad,
    p.Producto,
    p.Categoria,
    p.Stock                                           AS StockActual,
    v.Vendedor,
    v.Zona,
    COALESCE(s.Vendedor, 'Dirección General')         AS Supervisor,
    f.EstatusEntrega,
    f.Cantidad,
    p.PrecioCompra,
    p.PrecioVenta,
    f.Descuento,
    CAST(f.Cantidad * p.PrecioCompra AS DECIMAL(14,2)) AS CostoTotal,
    CAST(f.Cantidad * p.PrecioVenta * (1 - f.Descuento) AS DECIMAL(14,2)) AS VentaNeta,
    CAST(f.Cantidad * (p.PrecioVenta * (1 - f.Descuento) - p.PrecioCompra) AS DECIMAL(14,2)) AS UtilidadNeta
FROM dbo.Fact_Ventas AS f
LEFT JOIN dbo.Dim_Clientes AS c    ON f.ClienteID = c.ClienteID
INNER JOIN dbo.Dim_Productos AS p  ON f.ProductoID = p.ProductoID
INNER JOIN dbo.Dim_Vendedores AS v ON f.VendedorID = v.VendedorID
LEFT JOIN dbo.Dim_Vendedores AS s  ON v.SupervisorID = s.VendedorID
INNER JOIN dbo.Dim_Tiempo AS t     ON f.FechaID = t.FechaID;
GO

-- Consulta de prueba sobre la Vista Maestra
SELECT TOP (100) * FROM dbo.vw_ReporteImpacto360 ORDER BY Fecha DESC, VentaID DESC;
GO

--1. Segmentación RFM (Recencia, Frecuencia y Valor Monetario)

WITH MetricasRFM AS (
    SELECT 
        c.ClienteID,
        c.Nombre,
        c.TipoCliente,
        c.Ciudad,
        MAX(t.Fecha) AS UltimaCompra,
        DATEDIFF(DAY, MAX(t.Fecha), '2026-12-21') AS DiasDesdeUltimaCompra,
        COUNT(f.VentaID) AS FrecuenciaCompras,
        SUM(CAST(f.Cantidad * p.PrecioVenta * (1 - f.Descuento) AS DECIMAL(14,2))) AS TotalComprado
    FROM dbo.Dim_Clientes AS c
    INNER JOIN dbo.Fact_Ventas AS f ON c.ClienteID = f.ClienteID
    INNER JOIN dbo.Dim_Productos AS p ON f.ProductoID = p.ProductoID
    INNER JOIN dbo.Dim_Tiempo AS t ON f.FechaID = t.FechaID
    WHERE f.EstatusEntrega = 'Entregado'
    GROUP BY c.ClienteID, c.Nombre, c.TipoCliente, c.Ciudad
)
SELECT TOP (30)
    ClienteID,
    Nombre,
    TipoCliente,
    Ciudad,
    UltimaCompra,
    DiasDesdeUltimaCompra,
    FrecuenciaCompras,
    TotalComprado,
    CASE 
        WHEN DiasDesdeUltimaCompra <= 60 AND FrecuenciaCompras >= 3 THEN 'Cliente Campeón (VIP)'
        WHEN DiasDesdeUltimaCompra <= 120 THEN 'Cliente Activo Leal'
        WHEN DiasDesdeUltimaCompra BETWEEN 121 AND 240 THEN 'En Riesgo de Abandono'
        ELSE 'Cliente Dormido / Recuperable'
    END AS ClasificacionRFM
FROM MetricasRFM
ORDER BY TotalComprado DESC;
GO

--2. Top 15 Clientes Más Rentables (Ventas Netas vs. Utilidad Real)

SELECT TOP (15)
    c.ClienteID,
    c.Nombre,
    c.TipoCliente,
    c.CondicionPago,
    COUNT(f.VentaID) AS PedidosEntregados,
    SUM(f.Cantidad) AS UnidadesCompradas,
    SUM(CAST(f.Cantidad * p.PrecioVenta * (1 - f.Descuento) AS DECIMAL(14,2))) AS VentaNeta,
    SUM(CAST(f.Cantidad * (p.PrecioVenta * (1 - f.Descuento) - p.PrecioCompra) AS DECIMAL(14,2))) AS UtilidadNeta,
    CAST(
        SUM(f.Cantidad * (p.PrecioVenta * (1 - f.Descuento) - p.PrecioCompra)) * 100.0 /
        NULLIF(SUM(f.Cantidad * p.PrecioVenta * (1 - f.Descuento)), 0)
    AS DECIMAL(5,2)) AS MargenPorcentaje
FROM dbo.Dim_Clientes AS c
INNER JOIN dbo.Fact_Ventas AS f ON c.ClienteID = f.ClienteID
INNER JOIN dbo.Dim_Productos AS p ON f.ProductoID = p.ProductoID
WHERE f.EstatusEntrega = 'Entregado'
GROUP BY c.ClienteID, c.Nombre, c.TipoCliente, c.CondicionPago
ORDER BY UtilidadNeta DESC;
GO


--3. Análisis de Cartera por Tipo de Cliente y Condición de Pago

SELECT 
    c.TipoCliente,
    c.CondicionPago,
    COUNT(DISTINCT c.ClienteID) AS ClientesActivos,
    COUNT(f.VentaID) AS TotalFacturas,
    SUM(CAST(f.Cantidad * p.PrecioVenta * (1 - f.Descuento) AS DECIMAL(14,2))) AS MontoFacturado,
    CAST(
        SUM(f.Cantidad * p.PrecioVenta * (1 - f.Descuento)) * 100.0 /
        SUM(SUM(f.Cantidad * p.PrecioVenta * (1 - f.Descuento))) OVER ()
    AS DECIMAL(5,2)) AS ParticipacionPorcentaje
FROM dbo.Dim_Clientes AS c
INNER JOIN dbo.Fact_Ventas AS f ON c.ClienteID = f.ClienteID
INNER JOIN dbo.Dim_Productos AS p ON f.ProductoID = p.ProductoID
WHERE f.EstatusEntrega = 'Entregado'
GROUP BY c.TipoCliente, c.CondicionPago
ORDER BY c.TipoCliente, MontoFacturado DESC;
GO


--4. Clientes con Mayor Tasa de Incidencias (Cancelaciones, Devoluciones y Averías)

SELECT TOP (20)
    c.ClienteID,
    c.Nombre,
    c.TipoCliente,
    c.Ciudad,
    COUNT(f.VentaID) AS TotalPedidos,
    SUM(CASE WHEN f.EstatusEntrega = 'Entregado' THEN 1 ELSE 0 END) AS Entregados,
    SUM(CASE WHEN f.EstatusEntrega <> 'Entregado' THEN 1 ELSE 0 END) AS PedidosConIncidencia,
    CAST(
        SUM(CASE WHEN f.EstatusEntrega <> 'Entregado' THEN 1 ELSE 0 END) * 100.0 / COUNT(f.VentaID)
    AS DECIMAL(5,2)) AS TasaIncidenciaPct,
    SUM(CASE WHEN f.EstatusEntrega <> 'Entregado' 
             THEN CAST(f.Cantidad * p.PrecioVenta * (1 - f.Descuento) AS DECIMAL(14,2)) 
             ELSE 0 END) AS MontoNoConcretado
FROM dbo.Dim_Clientes AS c
INNER JOIN dbo.Fact_Ventas AS f ON c.ClienteID = f.ClienteID
INNER JOIN dbo.Dim_Productos AS p ON f.ProductoID = p.ProductoID
GROUP BY c.ClienteID, c.Nombre, c.TipoCliente, c.Ciudad
HAVING SUM(CASE WHEN f.EstatusEntrega <> 'Entregado' THEN 1 ELSE 0 END) > 0
ORDER BY PedidosConIncidencia DESC, MontoNoConcretado DESC;
GO


--5. Ticket Promedio y Preferencia de Método de Pago por Ciudad

SELECT 
    c.Ciudad,
    f.MetodoPago,
    COUNT(DISTINCT c.ClienteID) AS ClientesUnicos,
    COUNT(f.VentaID) AS Transacciones,
    CAST(AVG(f.Cantidad * p.PrecioVenta * (1 - f.Descuento)) AS DECIMAL(12,2)) AS TicketPromedio,
    SUM(CAST(f.Cantidad * p.PrecioVenta * (1 - f.Descuento) AS DECIMAL(14,2))) AS VentaTotal
FROM dbo.Dim_Clientes AS c
INNER JOIN dbo.Fact_Ventas AS f ON c.ClienteID = f.ClienteID
INNER JOIN dbo.Dim_Productos AS p ON f.ProductoID = p.ProductoID
WHERE f.EstatusEntrega = 'Entregado'
GROUP BY c.Ciudad, f.MetodoPago
ORDER BY c.Ciudad, VentaTotal DESC;
GO


-- 6. Lista Accionable de Prospección (Clientes Esporádicos y Sin Compras)

SELECT 
    c.ClienteID,
    c.Nombre,
    c.TipoCliente,
    c.CondicionPago,
    c.MetodoPagoHabitual,
    c.Ciudad,
    COUNT(f.VentaID) AS CantidadCompras,
    COALESCE(MAX(t.Fecha), '1900-01-01') AS UltimaFechaCompra,
    CASE 
        WHEN COUNT(f.VentaID) = 0 THEN 'Campaña Bienvenida (Nunca compró)'
        WHEN COUNT(f.VentaID) = 1 THEN 'Campaña Segunda Compra (Esporádico)'
    END AS AccionComercialSugerida
FROM dbo.Dim_Clientes AS c
LEFT JOIN dbo.Fact_Ventas AS f ON c.ClienteID = f.ClienteID
LEFT JOIN dbo.Dim_Tiempo AS t ON f.FechaID = t.FechaID
GROUP BY c.ClienteID, c.Nombre, c.TipoCliente, c.CondicionPago, c.MetodoPagoHabitual, c.Ciudad
HAVING COUNT(f.VentaID) <= 1
ORDER BY CantidadCompras ASC, c.ClienteID;
GO


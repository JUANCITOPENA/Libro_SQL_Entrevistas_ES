// VOLUMEN 4: DDL/Restricciones, CRUD Completo (3 Ejemplos c/u + Grillas SSMS), Agregaciones y Masterclass JOINs 360°
window.SQL_VOL4 = [
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen IV • Definición de Datos (DDL)</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Tipos de Datos, Restricciones y DDL Completo</h2>

      <div class="sec">
        <h3>Tipos de Datos Clave en SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Categoría</th><th>Tipos T-SQL</th><th>Regla Profesional</th></tr></thead>
          <tbody>
            <tr><td><strong>Enteros</strong></td><td><code>TINYINT, INT, BIGINT</code></td><td>Usa <code>INT</code> hasta 2,147M filas; <code>BIGINT</code> para logs/eventos masivos.</td></tr>
            <tr><td><strong>Exactos</strong></td><td><code>DECIMAL(12,2)</code></td><td><strong>Obligatorio para dinero</strong> (jamás uses <code>FLOAT</code> por errores de redondeo).</td></tr>
            <tr><td><strong>Texto</strong></td><td><code>VARCHAR(n), NVARCHAR(n)</code></td><td><code>NVARCHAR</code> soporta Unicode (tildes, ñ, emojis).</td></tr>
            <tr><td><strong>Fechas</strong></td><td><code>DATE, DATETIME2(0)</code></td><td>Prefiere <code>DATETIME2</code> sobre el obsoleto <code>DATETIME</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>DDL: CREATE, ALTER, DROP y TRUNCATE</h3>
        <pre class="sql">CREATE TABLE dbo.AuditoriaPrecios (
    AuditoriaID INT IDENTITY(1,1) PRIMARY KEY,
    ProductoID  INT NOT NULL,
    PrecioNuevo DECIMAL(12,2) NOT NULL CHECK (PrecioNuevo > 0),
    FechaCambio DATETIME2(0) NOT NULL DEFAULT SYSDATETIME()
);
ALTER TABLE dbo.AuditoriaPrecios ADD Usuario NVARCHAR(60) NOT NULL DEFAULT SUSER_SNAME();
-- TRUNCATE TABLE dbo.AuditoriaPrecios; -- Vacía filas (conserva estructura, reinicia IDENTITY)
-- DROP TABLE dbo.AuditoriaPrecios;     -- Elimina datos + estructura permanentemente</pre>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen IV • CRUD: Operación CREATE (INSERT)</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. INSERT en Profundidad (3 Ejemplos Reales)</h2>

      <div class="sec">
        <h3>Ejemplo 1: INSERT Simple con OUTPUT INSERTED</h3>
        <pre class="sql">INSERT INTO dbo.Dim_Productos (Producto, Categoria, PrecioCompra, PrecioVenta, Stock)
OUTPUT INSERTED.ProductoID, INSERTED.Producto, INSERTED.PrecioVenta
VALUES ('Monitor Samsung Odyssey 32', 'Monitores', 24000.00, 34500.00, 15);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ProductoID</th><th>Producto</th><th>PrecioVenta</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>51</td><td>Monitor Samsung Odyssey 32</td><td>34500.00</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>(1 row affected)</span><span>00:00:00</span></div>
        </div>
      </div>

      <div class="sec">
        <h3>Ejemplo 2: INSERT Múltiple (Multi-Row) &amp; Ejemplo 3: INSERT ... SELECT</h3>
        <pre class="sql">-- Ejemplo 2: Inserción múltiple atómica en un solo viaje de red
INSERT INTO dbo.Dim_Vendedores (Vendedor, Zona, SupervisorID)
VALUES ('Marcos Polanco', 'Metro Norte', 2), ('Lucía Herrera', 'Cibao Central', 3);

-- Ejemplo 3: Clonar clientes VIP a una tabla de campaña (INSERT ... SELECT)
INSERT INTO dbo.CampanaVIP (ClienteID, Nombre, Ciudad)
SELECT ClienteID, Nombre, Ciudad
FROM dbo.Dim_Clientes
WHERE TipoCliente IN ('Corporativo', 'Enterprise');</pre>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen IV • CRUD: Operación READ (SELECT)</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. SELECT, WHERE y Operadores (3 Ejemplos Reales)</h2>

      <div class="sec">
        <h3>Ejemplo 1: Filtro Compuesto + Cálculo de Margen</h3>
        <pre class="sql">SELECT TOP 3 Producto, Categoria, PrecioVenta,
       (PrecioVenta - PrecioCompra) AS MargenRD
FROM dbo.Dim_Productos
WHERE Categoria IN ('Computadoras', 'Servidores') AND Stock >= 15
ORDER BY MargenRD DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Producto</th><th>Categoria</th><th>PrecioVenta</th><th>MargenRD</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>MacBook Pro 14 M3 Pro</td><td>Computadoras</td><td>128000.00</td><td>32000.00</td></tr>
              <tr><td class="rn">2</td><td>Workstation Dell Precision 3660</td><td>Computadoras</td><td>115000.00</td><td>30000.00</td></tr>
              <tr><td class="rn">3</td><td>Laptop Lenovo ThinkPad T14</td><td>Computadoras</td><td>74900.00</td><td>20700.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Query executed successfully.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec">
        <h3>Ejemplo 2: LIKE + BETWEEN &amp; Ejemplo 3: Paginación OFFSET-FETCH</h3>
        <pre class="sql">-- Ejemplo 2: Patrones y rangos
SELECT Nombre, Ciudad FROM dbo.Dim_Clientes
WHERE Nombre LIKE 'Juan%' AND CondicionPago BETWEEN 'Crédito 15 días' AND 'Crédito 60 días';

-- Ejemplo 3: Paginación moderna en SQL Server (Página 2, 10 registros por página)
SELECT ProductoID, Producto, PrecioVenta FROM dbo.Dim_Productos
ORDER BY PrecioVenta DESC OFFSET 10 ROWS FETCH NEXT 10 ROWS ONLY;</pre>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen IV • CRUD: UPDATE, DELETE y MERGE</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. UPDATE, DELETE y MERGE (3 Ejemplos c/u)</h2>

      <div class="sec">
        <h3>UPDATE: Simple, Condicional con CASE y UPDATE con JOIN</h3>
        <pre class="sql">-- 1. Simple: aumentar precio 5% a un producto específico
UPDATE dbo.Dim_Productos SET PrecioVenta = PrecioVenta * 1.05 WHERE ProductoID = 1;

-- 2. Condicional con CASE según categoría
UPDATE dbo.Dim_Productos
SET PrecioVenta = CASE WHEN Categoria = 'Software' THEN PrecioVenta * 1.08 ELSE PrecioVenta * 1.03 END;

-- 3. UPDATE con JOIN (actualizar descuento a clientes Corporativos)
UPDATE v SET v.Descuento = 10.00
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Clientes c ON v.ClienteID = c.ClienteID
WHERE c.TipoCliente = 'Corporativo' AND v.EstatusEntrega = 'Entregado';</pre>
      </div>

      <div class="sec">
        <h3>DELETE Seguro y MERGE (UPSERT para Sincronización ETL)</h3>
        <pre class="sql">-- DELETE siempre con WHERE (¡prueba antes con SELECT!)
DELETE FROM dbo.Fact_Ventas WHERE EstatusEntrega = 'Cancelado' AND FechaID < 10;

-- MERGE: Inserta si no existe, actualiza si ya existe (1 sola operación atómica)
MERGE INTO dbo.Dim_Productos AS T
USING dbo.Staging_Productos AS S ON T.ProductoID = S.ProductoID
WHEN MATCHED THEN UPDATE SET T.PrecioVenta = S.PrecioVenta, T.Stock = S.Stock
WHEN NOT MATCHED THEN INSERT (Producto, Categoria, PrecioCompra, PrecioVenta, Stock)
                      VALUES (S.Producto, S.Categoria, S.PrecioCompra, S.PrecioVenta, S.Stock);</pre>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen IV • Analítica y Agrupación</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Funciones Agregadas, GROUP BY y HAVING</h2>

      <div class="sec">
        <h3>Orden Lógico Real de Ejecución en SQL Server</h3>
        <div class="flow">
          <div class="flow-node blue">1. FROM / JOIN</div><span class="flow-arrow">→</span>
          <div class="flow-node green">2. WHERE</div><span class="flow-arrow">→</span>
          <div class="flow-node amber">3. GROUP BY</div><span class="flow-arrow">→</span>
          <div class="flow-node purple">4. HAVING</div><span class="flow-arrow">→</span>
          <div class="flow-node rose">5. SELECT / TOP</div>
        </div>
      </div>

      <div class="sec">
        <h3>Consulta Analítica Real en VentasAnalitica360</h3>
        <pre class="sql">SELECT p.Categoria,
       COUNT(v.VentaID) AS TotalVentas,
       SUM(v.Cantidad)  AS Unidades,
       AVG(p.PrecioVenta) AS PrecioPromedio
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
WHERE v.EstatusEntrega = 'Entregado'
GROUP BY p.Categoria
HAVING COUNT(v.VentaID) >= 300
ORDER BY TotalVentas DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Categoria</th><th>TotalVentas</th><th>Unidades</th><th>PrecioPromedio</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Software</td><td>842</td><td>2105</td><td>39587.50</td></tr>
              <tr><td class="rn">2</td><td>Redes</td><td>618</td><td>1540</td><td>26083.33</td></tr>
              <tr><td class="rn">3</td><td>Computadoras</td><td>524</td><td>1180</td><td>88480.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>WHERE filtró filas entregadas; HAVING filtró categorías >= 300 ventas.</span><span>3 rows</span></div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen IV • Masterclass de JOINs (Parte 1)</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. JOINs 360°: Venn, LEGO e INNER / LEFT / RIGHT / FULL</h2>

      <div class="sec">
        <img src="assets/joins_lego_venn.jpg" alt="Ilustración SQL JOINs con Bloques LEGO y Diagramas de Venn" style="width:100%;border-radius:8px;border:1px solid #cbd5e1;margin-bottom:6px;">
      </div>

      <div class="sec">
        <h3>Consulta Real: Auditoría con FULL OUTER JOIN</h3>
        <pre class="sql">SELECT TOP 4 c.Nombre AS Cliente, v.VentaID, v.EstatusEntrega
FROM dbo.Dim_Clientes c
FULL OUTER JOIN dbo.Fact_Ventas v ON c.ClienteID = v.ClienteID
WHERE c.ClienteID IS NULL OR v.VentaID IS NULL;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Cliente</th><th>VentaID</th><th>EstatusEntrega</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Ernesto Guzmán (Sin Compras)</td><td class="null-val">NULL</td><td class="null-val">NULL</td></tr>
              <tr><td class="rn">2</td><td class="null-val">NULL (Venta Huérfana)</td><td>5188</td><td>Entregado</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>FULL OUTER JOIN expone ambos lados sin correspondencia.</span><span>2 rows</span></div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen IV • Masterclass de JOINs (Parte 2)</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. ANTI-JOIN, SELF JOIN, CROSS JOIN y Conjuntos</h2>

      <div class="sec grid-2">
        <div>
          <h3>RIGHT ANTI JOIN (Productos 46–50 Sin Ventas)</h3>
          <pre class="sql">SELECT p.ProductoID, p.Producto, p.Stock
FROM dbo.Fact_Ventas v
RIGHT JOIN dbo.Dim_Productos p
  ON v.ProductoID = p.ProductoID
WHERE v.VentaID IS NULL;</pre>
        </div>
        <div>
          <h3>SELF JOIN (Organigrama de Vendedores)</h3>
          <pre class="sql">SELECT e.Vendedor, e.Zona,
       COALESCE(s.Vendedor, 'Director General') AS Jefe
FROM dbo.Dim_Vendedores e
LEFT JOIN dbo.Dim_Vendedores s
  ON e.SupervisorID = s.VendedorID;</pre>
        </div>
      </div>

      <div class="sec">
        <h3>Operadores de Conjuntos (UNION, UNION ALL, INTERSECT, EXCEPT)</h3>
        <table class="data-table">
          <thead><tr><th>Operador</th><th>Comportamiento</th><th>Rendimiento</th></tr></thead>
          <tbody>
            <tr><td><strong>UNION</strong></td><td>Une 2 consultas y <strong>elimina duplicados</strong>.</td><td>Más lento (ordena/deduplica).</td></tr>
            <tr><td><strong>UNION ALL</strong></td><td>Une 2 consultas conservando <strong>todos los registros</strong>.</td><td><strong>Más rápido</strong> (preferido si no hay duplicados).</td></tr>
            <tr><td><strong>INTERSECT</strong></td><td>Devuelve solo filas presentes en <strong>ambas</strong> consultas.</td><td>Equivalente a intersección <code>A ∩ B</code>.</td></tr>
            <tr><td><strong>EXCEPT</strong></td><td>Filas de la 1.ª consulta que <strong>no están en la 2.ª</strong>.</td><td>Equivalente a <code>A − B</code> (<code>MINUS</code> en Oracle).</td></tr>
          </tbody>
        </table>
      </div>
    `
  }
];

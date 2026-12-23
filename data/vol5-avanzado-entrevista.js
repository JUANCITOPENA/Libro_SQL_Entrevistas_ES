// VOLUMEN 5: Subconsultas, EXISTS vs IN, CTEs Recursivas, Ventanas, Vistas Indexadas, SP, Funciones, Triggers y Entrevista Final
window.SQL_VOL5 = [
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen V • Consultas Anidadas</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Subconsultas y EXISTS vs IN en Profundidad</h2>

      <div class="sec">
        <h3>Los 4 Tipos de Subconsultas</h3>
        <table class="data-table">
          <thead><tr><th>Tipo</th><th>Qué Devuelve</th><th>Ejemplo en VentasAnalitica360</th></tr></thead>
          <tbody>
            <tr><td><strong>Escalar</strong></td><td>1 valor único (1×1)</td><td>Productos más caros que el <code>AVG(PrecioVenta)</code>.</td></tr>
            <tr><td><strong>Multivalor</strong></td><td>Lista de valores (1×N)</td><td>Clientes en ciudades con <code>IN (...)</code>.</td></tr>
            <tr><td><strong>Tabla Derivada</strong></td><td>Tabla temporal en <code>FROM</code></td><td>Agrupar totales mensuales y luego promediarlos.</td></tr>
            <tr><td><strong>Correlacionada</strong></td><td>Depende de cada fila externa</td><td><code>EXISTS</code> verificando si un cliente tiene ventas.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec grid-2">
        <div>
          <h3>Consulta con EXISTS (Semi-Join Óptimo)</h3>
          <pre class="sql">SELECT c.ClienteID, c.Nombre
FROM dbo.Dim_Clientes c
WHERE EXISTS (
    SELECT 1 FROM dbo.Fact_Ventas v
    WHERE v.ClienteID = c.ClienteID
      AND v.EstatusEntrega = 'Entregado'
);</pre>
        </div>
        <div>
          <h3>¿Por qué EXISTS vence a IN en Tablas Grandes?</h3>
          <ul>
            <li><strong>Cortocircuito:</strong> <code>EXISTS</code> se detiene en cuanto encuentra la <strong>primera coincidencia</strong>.</li>
            <li><strong>Seguridad ante NULL:</strong> <code>NOT IN</code> falla (devuelve 0 filas) si la subconsulta contiene un solo <code>NULL</code>; <code>NOT EXISTS</code> jamás sufre esa trampa.</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen V • Expresiones Comunes de Tabla</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. CTEs: Simples, Múltiples y Recursivas</h2>

      <div class="sec">
        <h3>CTE Recursiva Real: Organigrama de VentasAnalitica360</h3>
        <p>Una <strong>CTE Recursiva</strong> tiene 2 partes unidas por <code>UNION ALL</code>: el <strong>Miembro Ancla</strong> (raíz: Director General) y el <strong>Miembro Recursivo</strong> (subordinados nivel por nivel).</p>
        <pre class="sql">WITH Jerarquia AS (
    -- Miembro Ancla (Nivel 0: Director General)
    SELECT VendedorID, Vendedor, SupervisorID, 0 AS Nivel
    FROM dbo.Dim_Vendedores WHERE SupervisorID IS NULL
    UNION ALL
    -- Miembro Recursivo (Subordinados)
    SELECT v.VendedorID, v.Vendedor, v.SupervisorID, j.Nivel + 1
    FROM dbo.Dim_Vendedores v
    INNER JOIN Jerarquia j ON v.SupervisorID = j.VendedorID
)
SELECT TOP 4 Vendedor, Nivel FROM Jerarquia ORDER BY Nivel, Vendedor;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Vendedor</th><th>Nivel</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Juancito Peña Vizcaíno</td><td>0</td></tr>
              <tr><td class="rn">2</td><td>Carlos Alberto Méndez</td><td>1</td></tr>
              <tr><td class="rn">3</td><td>María Fernanda López</td><td>1</td></tr>
              <tr><td class="rn">4</td><td>Ana Gabriela Morales</td><td>2</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>CTE Recursiva resolvió 3 niveles jerárquicos sin bucles WHILE.</span><span>4 rows</span></div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen V • Analítica Avanzada</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Funciones de Ventana (OVER, PARTITION BY, LAG/LEAD)</h2>

      <div class="sec">
        <h3>Ranking sin Colapsar Filas: ROW_NUMBER vs RANK vs DENSE_RANK</h3>
        <pre class="sql">SELECT TOP 4 Producto, Categoria, PrecioVenta,
       ROW_NUMBER() OVER (PARTITION BY Categoria ORDER BY PrecioVenta DESC) AS RowNum,
       DENSE_RANK() OVER (ORDER BY PrecioVenta DESC) AS RankGlobal,
       LAG(PrecioVenta) OVER (PARTITION BY Categoria ORDER BY PrecioVenta DESC) AS PrecioAnterior
FROM dbo.Dim_Productos;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Producto</th><th>Categoria</th><th>PrecioVenta</th><th>RowNum</th><th>RankGlobal</th><th>PrecioAnterior</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>MacBook Pro 14 M3 Pro</td><td>Computadoras</td><td>128000.00</td><td>1</td><td>5</td><td class="null-val">NULL</td></tr>
              <tr><td class="rn">2</td><td>Workstation Dell Precision</td><td>Computadoras</td><td>115000.00</td><td>2</td><td>8</td><td>128000.00</td></tr>
              <tr><td class="rn">3</td><td>Laptop Lenovo ThinkPad</td><td>Computadoras</td><td>74900.00</td><td>3</td><td>12</td><td>115000.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>LAG() permite comparar ventas mes actual vs mes anterior sin SELF JOIN.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="takeaways">
        <h4>Regla Clave de Entrevista</h4>
        <ul>
          <li><code>ROW_NUMBER()</code>: siempre único (1,2,3,4). <code>RANK()</code>: empates con saltos (1,1,3). <code>DENSE_RANK()</code>: empates sin saltos (1,1,2).</li>
        </ul>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen V • Abstracción y Seguridad</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Vistas en Profundidad: SCHEMABINDING e Indexadas</h2>

      <div class="sec">
        <h3>Tipos de Vistas en SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Tipo de Vista</th><th>Características</th><th>Caso de Uso Real</th></tr></thead>
          <tbody>
            <tr><td><strong>Vista Simple</strong></td><td>1 sola tabla, sin agregados ni <code>DISTINCT</code>; admite DML.</td><td>Ocultar columnas sensibles (salarios, costos).</td></tr>
            <tr><td><strong>Vista Compleja</strong></td><td>Múltiples <code>JOINs</code>, <code>GROUP BY</code> y cálculos (ej. <code>vw_ReporteImpacto360</code>).</td><td>Capa semántica lista para conectar Power BI.</td></tr>
            <tr><td><strong>WITH SCHEMABINDING</strong></td><td>Bloquea cambios destructivos en tablas base que romperían la vista.</td><td>Garantizar estabilidad en producción.</td></tr>
            <tr><td><strong>Vista Indexada (Materializada)</strong></td><td>Lleva un <code>UNIQUE CLUSTERED INDEX</code>: <strong>persiste físicamente en disco</strong>.</td><td>Pre-calcular sumas sobre 100 millones de filas.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>Ejemplo: Vista Indexada (Materializada) en SQL Server</h3>
        <pre class="sql">CREATE VIEW dbo.vw_ResumenVentasCategoria
WITH SCHEMABINDING AS
SELECT p.Categoria, COUNT_BIG(*) AS NumVentas, SUM(v.Cantidad) AS TotalUnidades
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
GROUP BY p.Categoria;
GO
CREATE UNIQUE CLUSTERED INDEX IX_vw_ResumenCat ON dbo.vw_ResumenVentasCategoria (Categoria);</pre>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen V • Programabilidad T-SQL</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Stored Procedures y Funciones (Escalar vs Inline TVF)</h2>

      <div class="sec grid-2">
        <div>
          <h3>Stored Procedure con OUT y TRY/CATCH</h3>
          <pre class="sql">CREATE OR ALTER PROCEDURE dbo.sp_RegistrarVenta
    @ClienteID INT, @ProductoID INT, @Cant INT,
    @NuevaVentaID INT OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRY
        INSERT INTO dbo.Fact_Ventas (ClienteID, ProductoID, VendedorID, FechaID, Cantidad, MetodoPago, EstatusEntrega)
        VALUES (@ClienteID, @ProductoID, 1, 1, @Cant, 'Transferencia', 'Entregado');
        SET @NuevaVentaID = SCOPE_IDENTITY();
    END TRY
    BEGIN CATCH THROW; END CATCH
END;</pre>
        </div>
        <div>
          <h3>Inline Table-Valued Function (Alto Rendimiento)</h3>
          <pre class="sql">-- Inline TVF: el optimizador la integra al plan (mucho más rápida que una Escalar)
CREATE FUNCTION dbo.fn_ProductosPorCategoria (@Cat NVARCHAR(50))
RETURNS TABLE AS RETURN (
    SELECT ProductoID, Producto, PrecioVenta, Stock
    FROM dbo.Dim_Productos
    WHERE Categoria = @Cat AND Stock > 0
);
-- Uso directo en SELECT / CROSS APPLY:
SELECT * FROM dbo.fn_ProductosPorCategoria('Software');</pre>
        </div>
      </div>

      <div class="interview-box">
        <h4>🎯 Diferencia Crítica Senior: Escalar vs Inline TVF</h4>
        <p>Las funciones escalares tradicionales se ejecutan <strong>fila por fila</strong> (RBAR) y frenan consultas grandes. Una <strong>Inline TVF</strong> actúa como una vista parametrizada y el optimizador la fusiona en el plan de ejecución.</p>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen V • Automatización y Auditoría</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Triggers (AFTER / INSTEAD OF) e INSERTED / DELETED</h2>

      <div class="sec">
        <h3>Las 2 Tablas Virtuales Mágicas en Memoria</h3>
        <table class="data-table">
          <thead><tr><th>Evento DML</th><th>Tabla <code>INSERTED</code></th><th>Tabla <code>DELETED</code></th></tr></thead>
          <tbody>
            <tr><td><strong>INSERT</strong></td><td>Contiene las filas <strong>nuevas</strong> insertadas.</td><td>Vacía.</td></tr>
            <tr><td><strong>DELETE</strong></td><td>Vacía.</td><td>Contiene las filas <strong>eliminadas</strong>.</td></tr>
            <tr><td><strong>UPDATE</strong></td><td>Contiene los valores <strong>nuevos</strong> (después).</td><td>Contiene los valores <strong>anteriores</strong> (antes).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>Trigger AFTER UPDATE Set-Based (Auditoría de Precios)</h3>
        <pre class="sql">CREATE OR ALTER TRIGGER dbo.trg_AuditarCambioPrecio
ON dbo.Dim_Productos AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    -- Siempre Set-Based (soporta múltiples filas actualizadas a la vez)
    INSERT INTO dbo.AuditoriaPrecios (ProductoID, PrecioNuevo)
    SELECT i.ProductoID, i.PrecioVenta
    FROM INSERTED i
    INNER JOIN DELETED d ON i.ProductoID = d.ProductoID
    WHERE i.PrecioVenta <> d.PrecioVenta;
END;</pre>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen V • Preparación Final de Entrevista</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Top 12 Preguntas de Entrevista + Retos Reales</h2>

      <div class="sec">
        <table class="data-table">
          <thead><tr><th>#</th><th>Pregunta Clave</th><th>Respuesta Modelo (Directa al Grano)</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>WHERE vs HAVING</td><td><code>WHERE</code> filtra filas antes de agrupar; <code>HAVING</code> filtra grupos después de <code>GROUP BY</code>.</td></tr>
            <tr><td>2</td><td>DELETE vs TRUNCATE vs DROP</td><td><code>DELETE</code> (DML, usa WHERE, log por fila); <code>TRUNCATE</code> (DDL, vacía todo, reinicia IDENTITY); <code>DROP</code> borra tabla + estructura.</td></tr>
            <tr><td>3</td><td>UNION vs UNION ALL</td><td><code>UNION</code> elimina duplicados; <code>UNION ALL</code> conserva todo y es más rápido.</td></tr>
            <tr><td>4</td><td>EXISTS vs IN</td><td><code>EXISTS</code> usa cortocircuito y es inmune a <code>NULL</code> en <code>NOT EXISTS</code>.</td></tr>
            <tr><td>5</td><td>Clustered vs Non-Clustered</td><td>Clustered ordena físicamente la tabla (1 por tabla); Non-Clustered apunta a filas (hasta 999).</td></tr>
            <tr><td>6</td><td>¿Qué es un Covering Index?</td><td>Índice Non-Clustered con <code>INCLUDE</code> que satisface la consulta sin <em>Key Lookup</em>.</td></tr>
            <tr><td>7</td><td>ROW_NUMBER vs RANK vs DENSE_RANK</td><td>Secuencial único (1,2,3) vs empates con salto (1,1,3) vs empates sin salto (1,1,2).</td></tr>
            <tr><td>8</td><td>¿Qué es ACID?</td><td>Atomicidad, Consistencia, Aislamiento y Durabilidad (garantizada por WAL).</td></tr>
            <tr><td>9</td><td>¿Cómo evitar Deadlocks?</td><td>Acceder a tablas en el mismo orden, transacciones cortas, buenos índices y RCSI.</td></tr>
            <tr><td>10</td><td>TDE vs Always Encrypted</td><td>TDE cifra archivos en disco; Always Encrypted cifra en el cliente (ni el DBA ve el dato).</td></tr>
            <tr><td>11</td><td>Estrella vs Copo de Nieve</td><td>Estrella = dimensiones desnormalizadas (más rápido en BI); Copo = dimensiones normalizadas.</td></tr>
            <tr><td>12</td><td>¿Por qué evitar MAX(id)+1?</td><td>Causa condiciones de carrera en concurrencia; usar <code>IDENTITY(1,1)</code> o <code>UUIDv7</code>.</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    isBackCover: true,
    label: "Contraportada",
    html: `
      <div class="cover-page">
        <div class="cover-frame"></div>
        <div class="cover-top">
          <div class="cover-kicker">Fin del Tratado • SQL Server 360°</div>
          <h1 class="cover-title">De los Fundamentos a <span>Arquitecto SQL</span></h1>
          <p class="cover-sub">
            Has completado los 5 Volúmenes: Inducción e Historia, Normalización 1FN–5FN y Modelado Dimensional, ACID/Seguridad/Algoritmos/DBA, CRUD + JOINs 360° y SQL Avanzado sobre <strong>VentasAnalitica360</strong>.
          </p>
        </div>
        <div class="cover-middle">
          <div class="cover-pills">
            <div>✔ Ejecuta VentasAnalitica360 en SSMS</div>
            <div>✔ Analiza los Planes de Ejecución (Ctrl+M)</div>
            <div>✔ Practica los 3 ejemplos de cada CRUD</div>
            <div>✔ Domina JOINs, CTEs, Ventanas y Triggers</div>
          </div>
        </div>
        <div class="cover-footer">
          <span>🚀 Aprende → Practica → Domina la Entrevista</span>
          <span>Fin del Libro</span>
        </div>
      </div>
    `
  }
];

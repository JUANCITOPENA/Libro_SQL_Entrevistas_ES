// VOLUMEN 8: VISTAS, STORED PROCEDURES, TEMPDB, UDFs, APPLY Y TRIGGERS (Páginas 71 a 80 de 100)
window.SQL_VOL08 = [
  // PÁGINA 71
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 8 • Programación T-SQL • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Vistas en SQL Server: Simples, Complejas y WITH CHECK OPTION</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/04_SQL_Avanzado/imagen_21_vista_maestra.webp" alt="Vista Maestra de Producción — dbo.vw_ReporteImpacto360" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 21 • Vista Maestra de Producción (dbo.vw_ReporteImpacto360): Capa virtual que integra las 5 tablas del modelo estrella para BI.</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Consultas Almacenadas y Capa Semántica</h3>
        <p>Una <strong>Vista (View)</strong> es una tabla virtual cuya definición es una consulta <code>SELECT</code> guardada en el catálogo del sistema (no almacena datos propios). Sirve para encapsular joins complejos (como <code>vw_ReporteImpacto360</code> para Power BI), restringir acceso a columnas sensibles y ofrecer compatibilidad tras refactorizar tablas. Una vista simple sobre 1 tabla sin agregados suele ser <strong>actualizable</strong> (admite <code>INSERT/UPDATE</code>).</p>
      </div>

      <div class="sec">
        <h3>📊 Tipos de Vistas y Reglas de Modificación</h3>
        <table class="data-table">
          <thead><tr><th>Tipo / Cláusula</th><th>Características</th><th>¿Permite DML (INSERT/UPDATE)?</th></tr></thead>
          <tbody>
            <tr><td><strong>Vista Simple</strong></td><td>1 sola tabla base, sin <code>DISTINCT</code>, <code>GROUP BY</code> ni expresiones.</td><td><strong>Sí</strong> (afecta directo a la tabla base).</td></tr>
            <tr><td><strong>Vista Compleja</strong></td><td>Múltiples <code>JOIN</code>s, agregaciones, <code>CASE</code> o <code>UNION</code>.</td><td><strong>No</strong> directamente (requiere <code>INSTEAD OF</code> Trigger).</td></tr>
            <tr><td><strong><code>WITH CHECK OPTION</code></strong></td><td>Impide insertar/actualizar filas que salgan del <code>WHERE</code> de la vista.</td><td><strong>Sí</strong>, pero valida que el cambio siga visible en la vista.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Vista Analítica 360° y Vista Operativa Protegida</h3>
        <pre class="sql">CREATE OR ALTER VIEW dbo.vw_ReporteImpacto360 AS
SELECT v.VentaID, t.Anio, t.Mes, c.Nombre AS Cliente, p.Categoria,
       CAST(v.Cantidad * p.PrecioVenta * (1 - v.Descuento/100.0) AS DECIMAL(12,2)) AS Neto
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Tiempo t ON v.FechaID = t.FechaID
INNER JOIN dbo.Dim_Clientes c ON v.ClienteID = c.ClienteID
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID;
GO
CREATE OR ALTER VIEW dbo.vw_ProductosRedes AS
SELECT ProductoID, Producto, Categoria, PrecioVenta FROM dbo.Dim_Productos
WHERE Categoria = 'Redes' WITH CHECK OPTION;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (vw_ReporteImpacto360)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VentaID</th><th>Anio</th><th>Mes</th><th>Cliente</th><th>Categoria</th><th>Neto</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>104</td><td>2025</td><td>Marzo</td><td>Grupo Ramos Tech SRL</td><td>Software</td><td>128500.00</td></tr>
              <tr><td class="rn">2</td><td>105</td><td>2025</td><td>Marzo</td><td>Claro Dominicana Corp</td><td>Redes</td><td>74200.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Si intentas cambiar Categoria='Software' vía vw_ProductosRedes, WITH CHECK OPTION lanza Error 550.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Prohibido SELECT * en Vistas)</div>
          <p>Nunca uses <code>SELECT *</code> dentro de una vista: si agregas columnas a la tabla base luego, los metadatos de la vista quedan desfasados hasta ejecutar <code>sp_refreshview</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Crea <code>vw_ProductosRedes</code> con <code>WITH CHECK OPTION</code>, intenta hacer un <code>UPDATE</code> cambiando <code>Categoria = 'Audio'</code> y comprueba el Error 550 en SSMS.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Para qué sirve <code>WITH CHECK OPTION</code> al crear una vista y qué riesgo evita?</strong><br>
        <strong>R:</strong> Obliga a que cualquier <code>INSERT</code> o <code>UPDATE</code> ejecutado a través de la vista cumpla las condiciones de su cláusula <code>WHERE</code>, evitando el fenómeno de "filas desaparecidas" donde un usuario modifica un registro y deja de verlo en la vista que lo filtraba.</p>
      </div>
    `
  },
  // PÁGINA 72
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 8 • Programación T-SQL • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Vistas Indexadas / Materializadas: SCHEMABINDING y NOEXPAND</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Agregados Precalculados en Disco</h3>
        <p>A diferencia de una vista normal, una <strong>Vista Indexada</strong> (equivalente a las <em>Materialized Views</em> de Oracle/PostgreSQL) persiste físicamente sus resultados en disco mediante un <strong>Unique Clustered Index</strong>. SQL Server mantiene la vista sincronizada automáticamente ante cada <code>INSERT/UPDATE/DELETE</code> en las tablas base, acelerando consultas analíticas pesadas de segundos a <strong>0–2 ms</strong>.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Requisitos Obligatorios y el Hint NOEXPAND</h3>
        <div class="flow">
          <div class="flow-node blue">1. WITH SCHEMABINDING<br><small>Bloquea DDL en tablas base</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">2. COUNT_BIG(*)<br><small>Obligatorio con GROUP BY</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">3. UNIQUE CLUSTERED<br><small>Materializa páginas 8 KB</small></div>
        </div>
        <table class="data-table">
          <thead><tr><th>Regla Crítica</th><th>Detalle Técnico en SQL Server</th></tr></thead>
          <tbody>
            <tr><td><strong><code>WITH SCHEMABINDING</code> + 2 partes</strong></td><td>Todas las tablas deben llevar esquema (<code>dbo.Fact_Ventas</code>); prohibido <code>SELECT *</code>, <code>AVG</code> o subconsultas.</td></tr>
            <tr><td><strong><code>COUNT_BIG(*)</code> obligatorio</strong></td><td>Si hay <code>GROUP BY</code>, SQL Server exige <code>COUNT_BIG(*)</code> para saber cuándo borrar la fila agregada si el conteo llega a 0.</td></tr>
            <tr><td><strong><code>WITH (NOEXPAND)</code></strong></td><td>En SQL Server Standard/Express, es <strong>obligatorio</strong> en la consulta para leer el índice materializado sin expandir las tablas base.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Vista Indexada de Resumen por Producto y Fecha</h3>
        <pre class="sql">CREATE OR ALTER VIEW dbo.vw_ResumenProductos_Idx WITH SCHEMABINDING AS
SELECT v.ProductoID, COUNT_BIG(*) AS TotalTransacciones, SUM(ISNULL(v.Cantidad, 0)) AS TotalUnidades
FROM dbo.Fact_Ventas v WHERE v.ProductoID IS NOT NULL GROUP BY v.ProductoID;
GO
CREATE UNIQUE CLUSTERED INDEX IX_vw_ResumenProductos ON dbo.vw_ResumenProductos_Idx (ProductoID);
GO
-- Consultar leyendo directamente las páginas precalculadas (1-2 logical reads):
SELECT TOP 3 ProductoID, TotalTransacciones, TotalUnidades
FROM dbo.vw_ResumenProductos_Idx WITH (NOEXPAND) ORDER BY TotalUnidades DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ProductoID</th><th>TotalTransacciones</th><th>TotalUnidades</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>12</td><td>134</td><td>412</td></tr>
              <tr><td class="rn">2</td><td>7</td><td>129</td><td>398</td></tr>
              <tr><td class="rn">3</td><td>24</td><td>125</td><td>389</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Table 'vw_ResumenProductos_Idx'. logical reads 2 (en lugar de escanear 5,200 filas).</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Costo en Escrituras)</div>
          <p>En tablas OLTP con altísima concurrencia de escrituras, demasiadas vistas indexadas añaden bloqueos y overhead en cada <code>INSERT/UPDATE</code> porque SQL Server las actualiza síncronamente.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Crea <code>vw_ResumenProductos_Idx</code>, mide las <code>logical reads</code> con <code>WITH (NOEXPAND)</code> vs. sin el hint en SQL Express/Developer y compara los planes de ejecución.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué SQL Server exige incluir <code>COUNT_BIG(*)</code> al crear una vista indexada con <code>GROUP BY</code>?</strong><br>
        <strong>R:</strong> Porque SQL Server mantiene la vista de forma incremental ante cada <code>DELETE</code> o <code>UPDATE</code> en la tabla base; necesita el contador exacto de filas por grupo para eliminar la fila agregada de la vista cuando el contador cae a 0.</p>
      </div>
    `
  },
  // LÁMINA 4 — PÁGINA 1: PIPELINE DE PRODUCCIÓN Y VISTA MAESTRA AL 100% (vw_ReporteImpacto360)
  {
    isFullPlate: true,
    volMeta: "Vol. 8 • Vista Maestra de Producción • Lámina Visual",
    html: `
      <div class="full-plate-page">
        <img
          src="assets/lamina_pipeline_vw_reporteimpacto360.jpg"
          alt="Pipeline de Producción y Vista Maestra: vw_ReporteImpacto360 — Integración Dimensional, Saneamiento con COALESCE y Consumo BI"
          class="full-plate-img"
        >
      </div>
    `
  },
  // LÁMINA 4 — PÁGINA 2: LECTURA GUIADA, TEORÍA Y ANÁLISIS TÉCNICO
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 8 • Vista Maestra de Producción • Lectura Guiada • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Análisis Visual y Arquitectónico: De Modelo Estrella a Vista Semántica de Producción</h2>

      <div class="sec">
        <h3>🔭 Vista General de la Lámina</h3>
        <p>La infografía anterior —<em>"PIPELINE DE PRODUCCIÓN Y VISTA MAESTRA: vw_ReporteImpacto360"</em>— ilustra un flujo de arquitectura de datos de <strong>4 etapas verticales descendentes</strong> que transforma las 5 tablas normalizadas del modelo estrella <code>VentasAnalitica360</code> en una capa semántica desnormalizada, limpia y lista para consumo analítico empresarial.</p>
      </div>

      <div class="sec">
        <h3>1️⃣ Etapa 1 — Capa de Origen: Modelo Estrella (5 Tablas)</h3>
        <ul class="clean-list">
          <li><strong>Lo que se observa:</strong> <code>Fact_Ventas</code> (<code>5,200 filas • Base</code>) actúa como tabla conductora conectada hacia <code>Dim_Clientes</code>, <code>Dim_Productos</code>, <code>Dim_Vendedores</code> (con enlace recursivo de <code>Supervisor</code>) y <code>Dim_Tiempo</code>.</li>
          <li><strong>Fundamento Técnico:</strong> Se usa <code>LEFT JOIN</code> hacia <code>Dim_Clientes</code> y el alias <code>s</code> (<code>Supervisor</code>) para <strong>preservar las 5,200 transacciones</strong> sin perder las 25 ventas huérfanas ni al Director General; y <code>INNER JOIN</code> hacia <code>Dim_Productos</code>, <code>Dim_Vendedores</code> y <code>Dim_Tiempo</code> por ser llaves <code>NOT NULL</code> con integridad garantizada.</li>
        </ul>
      </div>

      <div class="sec">
        <h3>2️⃣ Etapa 2 — Motor de Transformación y Saneamiento T-SQL</h3>
        <ul class="clean-list">
          <li><strong>Eliminación de Nulos Semánticos (<code>COALESCE</code>):</strong> En Power BI o Excel los <code>NULL</code> generan etiquetas en blanco. Con <code>COALESCE(c.Nombre, 'Cliente Pendiente')</code>, <code>COALESCE(c.Segmento, 'Sin Asignar')</code>, <code>COALESCE(c.Ciudad, 'No Definida')</code> y <code>COALESCE(s.Vendedor, 'Dirección General')</code> estandarizamos excepciones sin alterar las tablas físicas.</li>
          <li><strong>Precisión Monetaria (<code>CAST</code>):</strong> <code>CAST(f.Cantidad * p.PrecioUnitario * (1 - f.Descuento) AS DECIMAL(14,2)) AS MontoNeto</code> evita errores de punto flotante y garantiza exactitud contable a 2 decimales.</li>
        </ul>
      </div>

      <div class="sec">
        <h3>3️⃣ Etapa 3 — Objeto de Producción: <code>dbo.vw_ReporteImpacto360</code></h3>
        <ul class="clean-list">
          <li><strong>Estructura (<code>5,200 filas • 18 columnas</code>):</strong> Agrupada en <em>Temporalidad</em> (6: <code>VentaID</code>, <code>Fecha</code>, <code>NumMes</code>, <code>Mes</code>, <code>Trimestre</code>, <code>Anio</code>), <em>Cliente y Geografía</em> (3: <code>Cliente</code>, <code>Segmento</code>, <code>Ciudad</code>), <em>Producto y Fuerza Comercial</em> (5: <code>Producto</code>, <code>Categoria</code>, <code>Vendedor</code>, <code>Zona</code>, <code>Supervisor</code>) y <em>Métricas Financieras</em> (4: <code>Cantidad</code>, <code>PrecioUnitario</code>, <code>Descuento</code>, <code>MontoNeto</code>).</li>
          <li><strong>Fundamento Técnico:</strong> Una <code>VIEW</code> no duplica disco; encapsula <code>JOINs</code> y reglas de negocio en un contrato virtual que desacopla el esquema interno de los consumidores.</li>
        </ul>
      </div>

      <div class="sec">
        <h3>4️⃣ Etapa 4 — Capa de Consumo Empresarial (BI y Aplicaciones)</h3>
        <ul class="clean-list">
          <li><strong>Power BI Desktop / Service:</strong> Dashboards 360°, modelado rápido y medidas DAX.</li>
          <li><strong>Consultas Ad-Hoc y Reportes Ejecutivos:</strong> Ejecución directa en SSMS o conexión nativa desde Excel.</li>
          <li><strong>APIs y Aplicaciones Corporativas:</strong> Consumo estandarizado con contrato de datos estable.</li>
        </ul>
      </div>

      <div class="takeaways">
        <h4>🎯 Ejercicio Práctico en SSMS</h4>
        <p>Ejecuta <code>SELECT TOP (50) * FROM dbo.vw_ReporteImpacto360 ORDER BY Fecha DESC, VentaID DESC;</code> y filtra por <code>Cliente = 'Cliente Pendiente'</code> para comprobar cómo las 25 ventas huérfanas quedaron auditables y limpias dentro de la vista.</p>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista Senior</h4>
        <p><strong>P: ¿Por qué exponer una vista como <code>vw_ReporteImpacto360</code> hacia Power BI en lugar de conectar las tablas crudas directamente?</strong><br>
        <strong>R:</strong> Porque centraliza la lógica de <code>COALESCE()</code>, protege el esquema ante cambios futuros y asegura que todos los reportes de la empresa calculen <code>MontoNeto</code> con exactamente la misma regla de negocio.</p>
      </div>
    `
  },
  // PÁGINA 73
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 8 • Programación T-SQL • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Stored Procedures Parte 1: Parámetros IN/OUT, RETURN y SET NOCOUNT ON</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Subrutinas Compiladas en el Servidor</h3>
        <p>Un <strong>Procedimiento Almacenado (Stored Procedure)</strong> es un módulo de código T-SQL compilado y cacheado en el servidor que encapsula lógica de negocio, reduce el tráfico de red (envías 1 llamada RPC en vez de 20 sentencias SQL), previene <strong>SQL Injection</strong> al parametrizar entradas y permite otorgar permisos de ejecución sin exponer las tablas subyacentes.</p>
      </div>

      <div class="sec">
        <h3>📊 Anatomía de Entrada, Salida y Mejores Prácticas</h3>
        <table class="data-table">
          <thead><tr><th>Componente</th><th>Propósito Técnico</th><th>Convención Profesional</th></tr></thead>
          <tbody>
            <tr><td><strong><code>SET NOCOUNT ON</code></strong></td><td>Suprime mensajes <code>(N row(s) affected)</code> (<code>DONE_IN_PROC</code>).</td><td>Obligatorio al inicio: evita errores en ADO.NET/ORMs y reduce red.</td></tr>
            <tr><td><strong>Parámetro <code>INPUT</code></strong></td><td>Recibe filtros/datos (admite valor por defecto <code>= NULL</code>).</td><td>Usar tipos exactos a la columna destino para evitar conversiones.</td></tr>
            <tr><td><strong>Parámetro <code>OUTPUT</code></strong></td><td>Devuelve escalares (ej. nuevo ID o monto total) al invocador.</td><td>Especificar <code>OUTPUT</code> tanto en el <code>CREATE</code> como en el <code>EXEC</code>.</td></tr>
            <tr><td><strong><code>RETURN (int)</code></strong></td><td>Devuelve únicamente un código entero de estado (0 = Éxito).</td><td>No usar <code>RETURN</code> para devolver datos de negocio; usar <code>OUTPUT</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: SP con Parámetro de Entrada, Salida OUTPUT y Código RETURN</h3>
        <pre class="sql">CREATE OR ALTER PROCEDURE dbo.usp_ResumenVentasCliente
    @ClienteID INT, @TotalFacturado DECIMAL(14,2) OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    IF NOT EXISTS (SELECT 1 FROM dbo.Dim_Clientes WHERE ClienteID = @ClienteID) RETURN -1;
    SELECT @TotalFacturado = ISNULL(SUM(v.Cantidad * p.PrecioVenta), 0)
    FROM dbo.Fact_Ventas v INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
    WHERE v.ClienteID = @ClienteID AND v.EstatusEntrega = 'Entregado';
    RETURN 0;
END;
GO
DECLARE @Total DECIMAL(14,2), @Estado INT;
EXEC @Estado = dbo.usp_ResumenVentasCliente @ClienteID = 142, @TotalFacturado = @Total OUTPUT;
SELECT @Estado AS CodigoEstado, @Total AS TotalCliente;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>CodigoEstado</th><th>TotalCliente</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>0</td><td>1428500.00</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Con SET NOCOUNT ON el cliente recibe exactamente 1 resultset limpio sin mensajes intermedios.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Prohibido Prefijo sp_)</div>
          <p>Nunca nombres tus procedimientos con <code>sp_</code>: SQL Server busca primero cualquier <code>sp_*</code> en la base del sistema <code>master</code>, añadiendo un lookup extra y riesgo de colisión. Usa <code>usp_</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Agrega al SP un parámetro opcional <code>@Anio INT = NULL</code> para que filtre por año solo cuando el usuario envíe un valor distinto de <code>NULL</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué es tan importante incluir <code>SET NOCOUNT ON</code> en todos los Stored Procedures?</strong><br>
        <strong>R:</strong> Porque sin él, SQL Server envía paquetes de red <code>DONE_IN_PROC</code> por cada sentencia DML o asignación dentro del SP, desperdiciando ancho de banda y confundiendo a drivers antiguos que interpretan esos mensajes como múltiples conjuntos de resultados.</p>
      </div>
    `
  },
  // PÁGINA 74
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 8 • Programación T-SQL • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Stored Procedures Parte 2: THROW, Transacciones y Plan Reuse</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Manejo Moderno de Errores y Caché de Planes</h3>
        <p>Un Stored Procedure de nivel producción debe ser <strong>transaccionalmente seguro</strong> (<code>SET XACT_ABORT ON</code> + <code>TRY...CATCH</code>) y propagar excepciones con <strong><code>THROW</code></strong> (introducido en SQL 2012 para reemplazar al obsoleto <code>RAISERROR</code>). Además, SQL Server almacena el plan compilado del SP en el <em>Plan Cache</em> para reutilizarlo en miles de invocaciones sin pagar el costo de compilación CPU.</p>
      </div>

      <div class="sec">
        <h3>📊 THROW vs. RAISERROR y Estrategias de Reuso de Planes</h3>
        <table class="data-table">
          <thead><tr><th>Aspecto</th><th><code>THROW</code> (Estándar Moderno)</th><th><code>RAISERROR</code> (Legado)</th></tr></thead>
          <tbody>
            <tr><td><strong>Re-lanzar error en CATCH</strong></td><td><code>THROW;</code> (sin argumentos, conserva línea y número real).</td><td>Reescribe el error con otro número (mín. 50000).</td></tr>
            <tr><td><strong>Interacción con XACT_ABORT</strong></td><td>Respeta <code>XACT_ABORT ON</code> y aborta el lote de inmediato.</td><td>No honra <code>XACT_ABORT ON</code> en todos los casos.</td></tr>
            <tr><td><strong>Número de error válido</strong></td><td><code>50000</code> a <code>2147483647</code> (sin necesidad de <code>sys.messages</code>).</td><td>Requiere registrar en <code>sys.messages</code> si &lt;&gt; 50000.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Plantilla Transaccional de Venta Segura con THROW</h3>
        <pre class="sql">CREATE OR ALTER PROCEDURE dbo.usp_RegistrarVentaSegura
    @ClienteID INT, @ProductoID INT, @VendedorID INT, @FechaID INT, @Cantidad INT
AS
BEGIN
    SET NOCOUNT ON; SET XACT_ABORT ON;
    BEGIN TRY
        BEGIN TRANSACTION;
            IF @Cantidad <= 0 THROW 50001, 'La cantidad debe ser mayor a cero.', 1;
            UPDATE dbo.Dim_Productos SET Stock = Stock - @Cantidad
            WHERE ProductoID = @ProductoID AND Stock >= @Cantidad;
            IF @@ROWCOUNT = 0 THROW 50002, 'Stock insuficiente o producto inexistente.', 1;
            INSERT INTO dbo.Fact_Ventas (ClienteID, ProductoID, VendedorID, FechaID, Cantidad, MetodoPago, EstatusEntrega)
            VALUES (@ClienteID, @ProductoID, @VendedorID, @FechaID, @Cantidad, 'Transferencia', 'Entregado');
        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span>Results</span><span class="ssms-tab-active">Messages (Prueba con Cantidad = 9999)</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Mensaje de Excepción Propagado</th></tr></thead>
            <tbody><tr><td class="rn">!</td><td style="color:#b91c1c;">Msg 50002, Level 16, State 1: Stock insuficiente o producto inexistente.</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Transacción revertida limpiamente; cero stock negativo ni locks colgados.</span><span>Error 50002</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (;THROW Defensivo)</div>
          <p>Al igual que <code>WITH</code>, la sentencia anterior a <code>THROW</code> debe terminar en punto y coma (<code>;</code>) o escribir <code>;THROW</code> para evitar errores de sintaxis en T-SQL.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta <code>usp_RegistrarVentaSegura</code> con <code>@Cantidad = 0</code> y luego con <code>@Cantidad = 1</code>, verificando que en el primer caso <code>@@TRANCOUNT</code> vuelva a <code>0</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué ventajas ofrece <code>THROW</code> sobre <code>RAISERROR</code> dentro de un bloque <code>CATCH</code>?</strong><br>
        <strong>R:</strong> Permite re-lanzar la excepción original intacta (conservando el número de error real y número de línea) simplemente escribiendo <code>THROW;</code>, respeta <code>SET XACT_ABORT ON</code> y no exige registrar mensajes previos en <code>sys.messages</code>.</p>
      </div>
    `
  },
  // PÁGINA 75
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 8 • Programación T-SQL • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Almacenamiento Temporal: #Temp, ##Temp, @Tabla vs. CTE</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Materialización en tempdb vs. Expansión Inline</h3>
        <p>Cuando divides una consulta compleja en etapas intermedias debes elegir el contenedor adecuado. Tanto las <strong>tablas temporales (<code>#Local</code> y <code>##Global</code>)</strong> como las <strong>variables tipo tabla (<code>@Tabla</code>)</strong> residen físicamente en <code>tempdb</code> (con páginas cacheadas en RAM), mientras que una <strong>CTE</strong> no se materializa. La diferencia decisiva está en las <strong>estadísticas de distribución</strong> y el soporte de índices.</p>
      </div>

      <div class="sec">
        <h3>📊 Matriz de Decisión Arquitectónica</h3>
        <table class="data-table">
          <thead><tr><th>Objeto</th><th>Ubicación / Ámbito</th><th>Estadísticas</th><th>Índices / Transacciones</th><th>Cuándo Usarlo</th></tr></thead>
          <tbody>
            <tr><td><strong><code>#TablaTemp</code></strong></td><td><code>tempdb</code> · Sesión actual</td><td><strong>Sí (precisas)</strong></td><td>PK, Non-Clustered, Rollback ✔</td><td><strong>&gt; 100 filas</strong>, múltiples joins o reuso repetido.</td></tr>
            <tr><td><strong><code>##TablaGlobal</code></strong></td><td><code>tempdb</code> · Todas las sesiones</td><td>Sí</td><td>PK, Non-Clustered</td><td>Casi nunca (evitar colisiones concurrentes).</td></tr>
            <tr><td><strong><code>@VarTabla</code></strong></td><td><code>tempdb</code> · Lote actual</td><td><strong>No</strong> (estima 1 fila*)</td><td>Solo PK/UQ inline, <strong>sin Rollback</strong></td><td>Pocas filas (&lt; 100) o auditoría dentro de Rollback.</td></tr>
            <tr><td><strong><code>CTE (WITH)</code></strong></td><td>Solo en memoria lógica</td><td>Usa las de tabla base</td><td>N/A</td><td>Consulta única de 1 solo uso legible.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: #Temp Indexada para Acelerar Reporte Multi-Paso</h3>
        <pre class="sql">DROP TABLE IF EXISTS #TopClientes;
SELECT v.ClienteID, COUNT(*) AS Ordenes, SUM(v.Cantidad * p.PrecioVenta) AS Total
INTO #TopClientes
FROM dbo.Fact_Ventas v INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
WHERE v.ClienteID IS NOT NULL GROUP BY v.ClienteID;

CREATE CLUSTERED INDEX IX_TopClientes_ID ON #TopClientes (ClienteID);
SELECT TOP 3 c.Nombre, t.Ordenes, t.Total
FROM #TopClientes t INNER JOIN dbo.Dim_Clientes c ON t.ClienteID = c.ClienteID
ORDER BY t.Total DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Nombre</th><th>Ordenes</th><th>Total</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Banco Popular Operaciones</td><td>8</td><td>1495000.00</td></tr>
              <tr><td class="rn">2</td><td>Grupo Ramos Tech SRL</td><td>9</td><td>1360200.00</td></tr>
              <tr><td class="rn">3</td><td>Claro Dominicana Corp</td><td>8</td><td>1245800.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>*Nota: SQL 2019+ agregó Deferred Compilation a @Tabla (estima cardinalidad inicial, aún sin histogramas).</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Auditar tras ROLLBACK)</div>
          <p>Las variables tipo tabla (<code>@LogErrores</code>) <strong>no participan en transacciones</strong>: si haces <code>ROLLBACK</code> en el <code>CATCH</code>, lo que insertaste en <code>@LogErrores</code> sobrevive para guardarlo luego en tu tabla de auditoría.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Carga las 5,200 filas de <code>Fact_Ventas</code> en una <code>@VarTabla</code> vs. una <code>#Temp</code> y mira en el plan de ejecución real (Ctrl+M) la diferencia entre <em>Estimated</em> vs <em>Actual Rows</em>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Es cierto que las variables tipo tabla (<code>@Tabla</code>) viven solo en RAM y nunca tocan <code>tempdb</code>?</strong><br>
        <strong>R:</strong> Falso (mito clásico de entrevista). Tanto <code>#Temp</code> como <code>@Tabla</code> se crean en <code>tempdb</code>. La diferencia real es que <code>#Temp</code> posee estadísticas por columna, soporta índices adicionales y participa en <code>ROLLBACK</code>, mientras que <code>@Tabla</code> carece de histogramas de estadísticas.</p>
      </div>
    `
  },
  // PÁGINA 76
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 8 • Programación T-SQL • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Funciones UDF Escalares: El Peligro RBAR y Scalar UDF Inlining</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Por Qué las UDF Escalares Destruyen el Rendimiento</h3>
        <p>Una <strong>Scalar UDF</strong> (<em>User-Defined Function</em>) recibe parámetros y retorna un único valor escalar. Aunque parece limpia para reutilizar fórmulas de negocio, históricamente ha sido el <strong>enemigo #1 del rendimiento en SQL Server</strong>: ejecuta código fila por fila (<strong>RBAR</strong>), oculta su costo real en el plan (marca 0% aunque tarde 10 segundos) y <strong>bloquea el paralelismo</strong> de toda la consulta que la invoque.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Modo Legado RBAR vs. SQL 2019+ Scalar UDF Inlining (Froid)</h3>
        <div class="flow">
          <div class="flow-node rose">UDF Tradicional (RBAR)<br><small>5,200 llamadas + Sin Paralelismo</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node amber">SQL 2019+ (Froid Inlining)<br><small>Convierte UDF a subconsulta inline</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">Mejor Práctica Universal<br><small>Inline TVF / Expresión Nativa</small></div>
        </div>
        <p>En <strong>SQL Server 2019+</strong> (Nivel de Compatibilidad 150+), el motor incorpora <em>Scalar UDF Inlining</em>, que transforma UDFs simples en subconsultas relacionales. Sin embargo, tiene decenas de restricciones (no usar <code>GETDATE()</code>, <code>TRY/CATCH</code>, variables tabla ni bucles) que silenciosamente desactivan el inlining (<code>is_inlineable = 0</code>).</p>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: UDF Escalar vs. Verificación de Inlining en Catálogo</h3>
        <pre class="sql">CREATE OR ALTER FUNCTION dbo.ufn_CalcularNeto (@Cant INT, @Precio DECIMAL(12,2), @Desc DECIMAL(5,2))
RETURNS DECIMAL(12,2) WITH SCHEMABINDING AS
BEGIN
    RETURN CAST(@Cant * @Precio * (1 - @Desc / 100.0) AS DECIMAL(12,2));
END;
GO
-- Auditar si SQL Server 2019+ logró activar Inlining automático:
SELECT OBJECT_NAME(object_id) AS Funcion, is_inlineable
FROM sys.sql_modules WHERE object_id = OBJECT_ID('dbo.ufn_CalcularNeto');</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Funcion</th><th>is_inlineable</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>ufn_CalcularNeto</td><td>1</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Si is_inlineable = 0 (o en SQL &lt; 2019), la UDF forzará ejecución serial RBAR sobre 5,200 filas.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (SARGability y UDFs)</div>
          <p>Nunca uses una UDF escalar en el <code>WHERE</code> sobre una columna indexada (ej. <code>WHERE dbo.ufn_Anio(Fecha) = 2025</code>): rompe la SARGability e impide usar un <em>Index Seek</em>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Mide con <code>SET STATISTICS TIME ON</code> una consulta sobre <code>Fact_Ventas</code> llamando a <code>ufn_CalcularNeto</code> con <code>OPTION (USE HINT('DISABLE_TSQL_SCALAR_UDF_INLINING'))</code> vs. con Inlining activo.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué una función escalar definida por el usuario suele volver lentísimas las consultas y cómo lo solucionas?</strong><br>
        <strong>R:</strong> Porque ejecuta contexto T-SQL fila por fila (RBAR), impide que el optimizador paralelice la consulta y oculta sus lecturas reales. Se soluciona reemplazándola por una <strong>Inline Table-Valued Function (iTVF)</strong>, una expresión inline o asegurando <em>Scalar UDF Inlining</em> en SQL 2019+.</p>
      </div>
    `
  },
  // PÁGINA 77
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 8 • Programación T-SQL • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Table-Valued Functions: Inline TVF vs. Multi-Statement TVF</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Vistas Parametrizadas de Alto Rendimiento</h3>
        <p>Las <strong>Funciones con Valores de Tabla (TVF)</strong> devuelven un conjunto de filas reutilizable en el <code>FROM</code> o con <code>APPLY</code>. Existen dos sabores radicalmente opuestos en arquitectura: la <strong>Inline TVF (iTVF)</strong> (un solo <code>RETURN (SELECT ...)</code> sin <code>BEGIN...END</code>, tratada como una vista parametrizada inline) y la <strong>Multi-Statement TVF (mTVF)</strong> (declara una variable <code>@Tabla</code> y usa <code>BEGIN...END</code>).</p>
      </div>

      <div class="sec">
        <h3>📊 Comparativa Interna: iTVF (Héroe) vs. mTVF (Antipatrón)</h3>
        <table class="data-table">
          <thead><tr><th>Característica</th><th>Inline TVF (iTVF)</th><th>Multi-Statement TVF (mTVF)</th></tr></thead>
          <tbody>
            <tr><td><strong>Sintaxis</strong></td><td><code>RETURNS TABLE AS RETURN (SELECT ...)</code></td><td><code>RETURNS @T TABLE(...) AS BEGIN ... RETURN; END</code></td></tr>
            <tr><td><strong>Expansión del Optimizer</strong></td><td><strong>100% Inline</strong> (fusiona sus filtros e índices).</td><td>Caja negra: materializa todo en <code>tempdb</code> primero.</td></tr>
            <tr><td><strong>Estimación de Filas</strong></td><td>Estadísticas exactas de las tablas base.</td><td>Fija: <strong>1 fila</strong> (&lt;2014) o <strong>100 filas</strong> (2014+) aunque devuelva 1M.</td></tr>
            <tr><td><strong>Paralelismo</strong></td><td><strong>Permitido</strong> en todo el plan.</td><td>Bloqueado en la parte que construye la mTVF.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Inline TVF Parametrizada para Ventas por Categoría</h3>
        <pre class="sql">CREATE OR ALTER FUNCTION dbo.itvf_VentasPorCategoria (@Categoria NVARCHAR(60))
RETURNS TABLE AS
RETURN (
    SELECT v.VentaID, p.Producto, v.Cantidad,
           CAST(v.Cantidad * p.PrecioVenta AS DECIMAL(12,2)) AS Monto
    FROM dbo.Fact_Ventas v
    INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
    WHERE p.Categoria = @Categoria
);
GO
SELECT TOP 3 VentaID, Producto, Cantidad, Monto
FROM dbo.itvf_VentasPorCategoria('Servidores') ORDER BY Monto DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VentaID</th><th>Producto</th><th>Cantidad</th><th>Monto</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1842</td><td>Servidor Rack Blade HPE Synergy</td><td>5</td><td>1700000.00</td></tr>
              <tr><td class="rn">2</td><td>725</td><td>Servidor Rack Blade HPE Synergy</td><td>3</td><td>1020000.00</td></tr>
              <tr><td class="rn">3</td><td>2914</td><td>Servidor Dell PowerEdge R750</td><td>4</td><td>780000.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>En el plan de ejecución, SQL Server ni siquiera muestra la iTVF: usa índices directos sobre Fact_Ventas.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (iTVF en vez de Scalar UDF)</div>
          <p>Para reutilizar fórmulas complejas en todas las versiones de SQL Server sin miedo a RBAR, conviértelas en <strong>iTVF de 1 sola fila</strong> e invócalas con <code>CROSS APPLY</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Reescribe <code>ufn_CalcularNeto</code> de la página anterior como <code>itvf_CalcularNeto</code> (<code>RETURNS TABLE AS RETURN (SELECT ...)</code>) y verifica que el plan de ejecución se simplifica al máximo.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué una Inline TVF suele ser órdenes de magnitud más rápida que una Multi-Statement TVF?</strong><br>
        <strong>R:</strong> Porque la Inline TVF es expandida por el optimizador igual que una vista: aprovecha estadísticas reales, empuja predicados (<em>predicate pushdown</em>) hacia los índices y soporta paralelismo. La mTVF materializa en una variable tabla en <code>tempdb</code> con estimación fija (100 filas), provocando malos planes.</p>
      </div>
    `
  },
  // PÁGINA 78
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 8 • Programación T-SQL • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. CROSS APPLY y OUTER APPLY: Top N por Grupo y JSON</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Invocación Correlacionada de Conjuntos de Tablas</h3>
        <p>El operador <strong><code>APPLY</code></strong> permite unir una tabla izquierda con una expresión tabular derecha (subconsulta o TVF) que <strong>puede hacer referencia a columnas de la fila izquierda</strong> (algo imposible en un <code>JOIN</code> tradicional). <strong><code>CROSS APPLY</code></strong> actúa como un <code>INNER JOIN</code> (descarta filas izquierdas si la derecha no devuelve registros), mientras que <strong><code>OUTER APPLY</code></strong> actúa como un <code>LEFT JOIN</code> (conserva la fila izquierda rellenando con <code>NULL</code>).</p>
      </div>

      <div class="sec">
        <h3>📊 Equivalencias y Usos Maestros en SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Operador</th><th>Equivalente Conceptual</th><th>Escenario Estrella</th></tr></thead>
          <tbody>
            <tr><td><strong><code>CROSS APPLY</code></strong></td><td><code>INNER JOIN</code> correlacionado</td><td>Top 3 compras por cliente, descomponer arreglos con <code>OPENJSON</code> / <code>STRING_SPLIT</code>.</td></tr>
            <tr><td><strong><code>OUTER APPLY</code></strong></td><td><code>LEFT JOIN</code> correlacionado</td><td>Traer la última factura de cada cliente <strong>incluyendo los que tienen 0 compras</strong>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Últimas 2 Compras por Cliente y Descomposición JSON</h3>
        <pre class="sql">-- 1) OUTER APPLY: clientes y sus últimas 2 compras (conserva clientes IDs 1901-2000 sin ventas)
SELECT TOP 3 c.ClienteID, c.Nombre, ult.VentaID, ult.Cantidad
FROM dbo.Dim_Clientes c
OUTER APPLY (
    SELECT TOP 2 v.VentaID, v.Cantidad FROM dbo.Fact_Ventas v
    WHERE v.ClienteID = c.ClienteID ORDER BY v.FechaID DESC, v.VentaID DESC
) ult WHERE c.ClienteID IN (142, 1901) ORDER BY c.ClienteID;

-- 2) CROSS APPLY + OPENJSON: explotar etiquetas JSON por producto
SELECT p.Producto, j.[value] AS Etiqueta
FROM (SELECT 'Laptop Dell' AS Producto, '["B2B","SSD","Garantia3A"]' AS Tags) p
CROSS APPLY OPENJSON(p.Tags) j;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (OUTER APPLY)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteID</th><th>Nombre</th><th>VentaID</th><th>Cantidad</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>142</td><td>Grupo Ramos Tech SRL</td><td>5104</td><td>4</td></tr>
              <tr><td class="rn">2</td><td>142</td><td>Grupo Ramos Tech SRL</td><td>4890</td><td>2</td></tr>
              <tr><td class="rn">3</td><td>1901</td><td>Comercial Caribe Norte</td><td class="null-val">NULL</td><td class="null-val">NULL</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Con CROSS APPLY, el cliente 1901 habría desaparecido; OUTER APPLY lo conserva con NULL.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (APPLY vs ROW_NUMBER)</div>
          <p>Para buscar el <strong>Top 1–3 por grupo</strong> sobre pocos clientes con un índice compuesto en <code>(ClienteID, FechaID DESC)</code>, <code>CROSS APPLY (SELECT TOP 3 ...)</code> evita ordenar toda la tabla <code>Fact_Ventas</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Usa <code>CROSS APPLY</code> sobre <code>Dim_Productos</code> con la función <code>STRING_SPLIT(Producto, ' ')</code> para tokenizar cada palabra del nombre del producto.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué no puedes usar un <code>INNER JOIN</code> normal con una tabla derivada para pasar una columna externa al <code>TOP N</code> o a <code>OPENJSON()</code>?</strong><br>
        <strong>R:</strong> Porque en un <code>JOIN</code> estándar ambos lados se evalúan de forma independiente sin correlación lateral. <code>CROSS/OUTER APPLY</code> introduce evaluación lateral fila por fila, permitiendo correlacionar subconsultas <code>TOP N</code> o funciones TVF/JSON con columnas de la tabla izquierda.</p>
      </div>
    `
  },
  // PÁGINA 79
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 8 • Programación T-SQL • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Triggers DML: AFTER vs. INSTEAD OF y Tablas INSERTED/DELETED</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Respuesta Automática ante Eventos DML</h3>
        <p>Un <strong>Trigger DML</strong> es un procedimiento especial que SQL Server dispara automáticamente (en la misma transacción del evento) cuando ocurre un <code>INSERT</code>, <code>UPDATE</code> o <code>DELETE</code>. Dentro del trigger existen dos tablas virtuales en memoria (respaldadas por el Transaction Log): <strong><code>INSERTED</code></strong> (filas nuevas) y <strong><code>DELETED</code></strong> (filas anteriores antes de borrar/modificar).</p>
      </div>

      <div class="sec">
        <h3>📊 Contenido de INSERTED / DELETED y Tipos de Triggers</h3>
        <table class="data-table">
          <thead><tr><th>Evento DML</th><th>Tabla <code>INSERTED</code></th><th>Tabla <code>DELETED</code></th><th>Modo <code>AFTER</code> vs <code>INSTEAD OF</code></th></tr></thead>
          <tbody>
            <tr><td><strong><code>INSERT</code></strong></td><td>Filas recién insertadas</td><td>Vacía (0 filas)</td><td rowspan="3" style="vertical-align:middle;"><strong><code>AFTER</code>:</strong> corre <em>después</em> de aplicar cambios y constraints.<br><br><strong><code>INSTEAD OF</code>:</strong> reemplaza la acción original (ideal para hacer actualizable una Vista Compleja).</td></tr>
            <tr><td><strong><code>DELETE</code></strong></td><td>Vacía (0 filas)</td><td>Filas eliminadas</td></tr>
            <tr><td><strong><code>UPDATE</code></strong></td><td>Valores nuevos</td><td>Valores viejos</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Trigger AFTER para Impedir Borrado de Productos con Stock</h3>
        <pre class="sql">CREATE OR ALTER TRIGGER dbo.trg_DimProductos_ProtegerBorrado
ON dbo.Dim_Productos AFTER DELETE
AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (SELECT 1 FROM deleted WHERE Stock > 0)
    BEGIN
        THROW 50010, 'Prohibido eliminar productos que aún tienen Stock positivo.', 1;
    END
END;
GO
-- Al intentar borrar un producto con Stock > 0, el Trigger revierte el DELETE automáticamente:
DELETE FROM dbo.Dim_Productos WHERE ProductoID = 1;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span>Results</span><span class="ssms-tab-active">Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Mensaje del Motor SQL Server</th></tr></thead>
            <tbody><tr><td class="rn">!</td><td style="color:#b91c1c;">Msg 50010, Level 16, State 1: Prohibido eliminar productos que aún tienen Stock positivo.</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Como el Trigger corre dentro de la misma transacción, THROW aborta y revierte el DELETE.</span><span>Error 50010</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Cero Triggers Lentos)</div>
          <p>Nunca envíes correos, llames APIs HTTP ni hagas esperas largas dentro de un Trigger: mantendrás bloqueada (<em>Lock X</em>) la tabla entera hasta que el trigger termine.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Crea un trigger <code>INSTEAD OF DELETE</code> sobre <code>Dim_Productos</code> que en lugar de borrar la fila físicamente actualice su <code>Stock = 0</code> (borrado lógico seguro).</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué contienen las tablas virtuales <code>INSERTED</code> y <code>DELETED</code> durante un <code>UPDATE</code>?</strong><br>
        <strong>R:</strong> En SQL Server un <code>UPDATE</code> se modela internamente como un borrado seguido de una inserción: <code>DELETED</code> contiene el estado anterior de todas las filas modificadas e <code>INSERTED</code> contiene su estado nuevo.</p>
      </div>
    `
  },
  // PÁGINA 80
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 8 • Programación T-SQL • Arquitecto • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Diseño Set-Based de Triggers: Auditoría Masiva Segura</h2>

      <div class="sec">
        <h3>📘 Definición Formal: El Error Mortal de Asumir 1 Fila por Disparo</h3>
        <p>El error más frecuente en desarrolladores Junior/Mid es escribir <code>SELECT @Precio = PrecioVenta FROM inserted;</code> dentro de un trigger. En SQL Server, un trigger <strong>NO se dispara una vez por fila, sino una vez por sentencia DML</strong>. Si un <code>UPDATE</code> masivo actualiza los 50 productos de <code>Dim_Productos</code> a la vez, la variable escalar solo capturará 1 producto al azar y perderá los otros 49.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Patrón Set-Based (INSERTED JOIN DELETED)</h3>
        <div class="flow">
          <div class="flow-node rose">Antipatrón: @Var = col<br><small>Solo audita 1 de 50 filas</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node blue">IF @@ROWCOUNT = 0 RETURN<br><small>Salida rápida sin I/O</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">INSERT ... SELECT i JOIN d<br><small>Audita 1 o 100,000 filas</small></div>
        </div>
        <p>Además, valida al inicio con <code>IF @@ROWCOUNT = 0 RETURN;</code> y usa <code>UPDATE(PrecioVenta)</code> junto con comparación real <code>i.PrecioVenta &lt;&gt; d.PrecioVenta</code> para no llenar la auditoría si alguien reescribió el mismo precio.</p>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Auditoría Masiva Set-Based de Cambios de Precio</h3>
        <pre class="sql">CREATE TABLE dbo.AuditoriaPrecios (
    AuditID INT IDENTITY(1,1) PRIMARY KEY, ProductoID INT,
    PrecioAnterior DECIMAL(12,2), PrecioNuevo DECIMAL(12,2), FechaCambio DATETIME2 DEFAULT SYSDATETIME()
);
GO
CREATE OR ALTER TRIGGER dbo.trg_DimProductos_AuditPrecio ON dbo.Dim_Productos AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF @@ROWCOUNT = 0 OR NOT UPDATE(PrecioVenta) RETURN;
    INSERT INTO dbo.AuditoriaPrecios (ProductoID, PrecioAnterior, PrecioNuevo)
    SELECT i.ProductoID, d.PrecioVenta, i.PrecioVenta
    FROM inserted i INNER JOIN deleted d ON i.ProductoID = d.ProductoID
    WHERE i.PrecioVenta <> d.PrecioVenta; -- Solo si el valor cambió realmente
END;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (Tras UPDATE masivo de +5% a Redes)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>AuditID</th><th>ProductoID</th><th>PrecioAnterior</th><th>PrecioNuevo</th><th>FechaCambio</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1</td><td>15</td><td>12500.00</td><td>13125.00</td><td>2026-12-22 15:40:12</td></tr>
              <tr><td class="rn">2</td><td>2</td><td>16</td><td>28400.00</td><td>29820.00</td><td>2026-12-22 15:40:12</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Un solo INSERT masivo audita todas las filas modificadas en milisegundos sin cursores.</span><span>8 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Manejo de NULL con IS DISTINCT FROM)</div>
          <p>En SQL Server 2022+, usa <code>WHERE i.Col IS DISTINCT FROM d.Col</code> para detectar cambios incluso cuando pasa de <code>NULL</code> a un valor (o viceversa). En versiones previas usa <code>EXISTS (SELECT i.Col EXCEPT SELECT d.Col)</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Aplica <code>UPDATE dbo.Dim_Productos SET PrecioVenta = PrecioVenta * 1.05 WHERE Categoria = 'Redes';</code> en una transacción de prueba, consulta <code>AuditoriaPrecios</code> y luego haz <code>ROLLBACK</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué bug grave comete un desarrollador cuando asigna <code>SELECT @id = ProductoID FROM inserted</code> dentro de un Trigger?</strong><br>
        <strong>R:</strong> Asumir que el trigger corre una vez por fila. En SQL Server corre una vez por sentencia: ante un <code>UPDATE</code> o <code>INSERT</code> multi-fila, la variable escalar solo toma un registro e ignora todos los demás. Todo trigger debe diseñarse 100% <strong>Set-Based</strong> uniendo <code>inserted</code> y <code>deleted</code>.</p>
      </div>
    `
  }
];

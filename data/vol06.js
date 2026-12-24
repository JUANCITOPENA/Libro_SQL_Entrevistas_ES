// VOLUMEN 6: AGREGACIONES ANALÍTICAS, MASTERCLASS JOINS 360° Y TEORÍA DE CONJUNTOS (Páginas 51 a 60 de 100)
window.SQL_VOL06 = [
  // PÁGINA 51
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 6 • Analítica y Agregaciones • Básico • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Funciones de Agregación: COUNT, SUM, AVG, MIN, MAX, STRING_AGG y NULLs</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Colapsar Múltiples Filas en Un Solo Escalar</h3>
        <p>Las <strong>funciones de agregación</strong> resumen conjuntos de filas en un único valor estadístico o de negocio. La regla fundamental del estándar ANSI SQL: <strong>todas las funciones agregadas ignoran los valores <code>NULL</code>, excepto <code>COUNT(*)</code></strong>, que cuenta la fila completa incluso si todas sus columnas son <code>NULL</code>.</p>
      </div>

      <div class="sec">
        <h3>📊 Comportamiento de Cada Función Frente a NULL y Tipos</h3>
        <table class="data-table">
          <thead><tr><th>Función</th><th>¿Ignora <code>NULL</code>?</th><th>Comportamiento Especial / Trampa</th></tr></thead>
          <tbody>
            <tr><td><code>COUNT(*)</code> / <code>COUNT_BIG(*)</code></td><td><strong>No</strong> (cuenta filas)</td><td><code>COUNT_BIG</code> devuelve <code>BIGINT</code> (obligatorio en vistas indexadas).</td></tr>
            <tr><td><code>COUNT(col)</code></td><td><strong>Sí</strong></td><td>Cuenta solo valores no nulos. Ideal para auditar columnas faltantes.</td></tr>
            <tr><td><code>COUNT(DISTINCT col)</code></td><td><strong>Sí</strong></td><td>Cuenta valores únicos. En tablas masivas usa <code>APPROX_COUNT_DISTINCT</code>.</td></tr>
            <tr><td><code>SUM(col)</code> / <code>AVG(col)</code></td><td><strong>Sí</strong></td><td><code>AVG</code> divide entre filas <strong>no nulas</strong> (¡no incluye NULLs como 0!).</td></tr>
            <tr><td><code>MIN</code> / <code>MAX</code> / <code>STRING_AGG</code></td><td><strong>Sí</strong></td><td><code>STRING_AGG(col, ', ')</code> (2017+) concatena textos; si supera 8000 B usa <code>CAST(col AS NVARCHAR(MAX))</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Auditoría de Nulos y Agregación Real en Fact_Ventas</h3>
        <pre class="sql">SELECT COUNT(*) AS TotalFilas,
       COUNT(ClienteID) AS VentasConCliente,
       COUNT(*) - COUNT(ClienteID) AS VentasHuerfanasNULL,
       COUNT(DISTINCT ClienteID) AS ClientesUnicosActivos,
       SUM(Cantidad) AS UnidadesTotales,
       CAST(AVG(Descuento * 1.0) AS DECIMAL(5,2)) AS PromedioDescPct
FROM dbo.Fact_Ventas;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>TotalFilas</th><th>VentasConCliente</th><th>VentasHuerfanasNULL</th><th>ClientesUnicosActivos</th><th>UnidadesTotales</th><th>PromedioDescPct</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>5200</td><td>5185</td><td>15</td><td>1900</td><td>14320</td><td>3.45</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Warning: Null value is eliminated by an aggregate or other SET operation.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (La Trampa del Promedio)</div>
          <p><code>AVG(Descuento)</code> ignora filas con <code>NULL</code>. Si un <code>NULL</code> significa 0% descuento, calcula <code>AVG(COALESCE(Descuento, 0))</code> para no inflar artificialmente el promedio.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Usa <code>STRING_AGG(Producto, ' | ') WITHIN GROUP (ORDER BY PrecioVenta DESC)</code> agrupado por <code>Categoria</code> en <code>Dim_Productos</code> para listar todos los productos por categoría en una línea.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué diferencia hay entre <code>COUNT(*)</code>, <code>COUNT(1)</code> y <code>COUNT(ClienteID)</code> en SQL Server?</strong><br>
        <strong>R:</strong> <code>COUNT(*)</code> y <code>COUNT(1)</code> generan exactamente el mismo plan de ejecución y cuentan todas las filas incluyendo <code>NULL</code>. <code>COUNT(ClienteID)</code> inspecciona la columna y <strong>omite los <code>NULL</code></strong>.</p>
      </div>
    `
  },
  // PÁGINA 52
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 6 • Agrupación Lógica • Básico • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. GROUP BY vs HAVING vs WHERE y Errores Comunes</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Filtrar Filas Crudas vs. Filtrar Grupos Agregados</h3>
        <p>La cláusula <strong>GROUP BY</strong> agrupa filas que comparten valores idénticos en cubetas (<em>buckets</em>) para aplicar agregaciones por cada grupo. Confundir <code>WHERE</code> con <code>HAVING</code> es uno de los errores más penalizados en entrevistas: <strong>WHERE filtra filas individuales antes de agrupar</strong>, mientras que <strong>HAVING filtra grupos ya agregados después del GROUP BY</strong>.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Orden Lógico del Motor de Agregación</h3>
        <div class="flow">
          <div class="flow-node blue">1. FROM / JOIN<br><small>Cruza tablas</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">2. WHERE<br><small>Descarta filas (usa índices)</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">3. GROUP BY<br><small>Crea cubetas</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">4. HAVING<br><small>Filtra cubetas (SUM/COUNT)</small></div><span class="flow-arrow">→</span>
          <div class="flow-node rose">5. SELECT / ORDER BY<br><small>Proyecta y ordena</small></div>
        </div>
        <table class="data-table">
          <thead><tr><th>Error Clásico en SQL Server</th><th>Causa Raíz</th><th>Solución Correcta</th></tr></thead>
          <tbody>
            <tr><td><em>Msg 8120: Column not in GROUP BY</em></td><td>Poner una columna en <code>SELECT</code> sin agruparla ni agregarla.</td><td>Agrégala al <code>GROUP BY</code> o envuélvela en <code>MIN/MAX/SUM</code>.</td></tr>
            <tr><td>Poner filtro normal en <code>HAVING</code></td><td>Ej. <code>HAVING EstatusEntrega = 'Entregado'</code> obliga a agrupar basura primero.</td><td>Mueve todo filtro no-agregado a <code>WHERE</code> para usar índices.</td></tr>
            <tr><td>Usar alias de <code>SELECT</code> en <code>WHERE/GROUP BY</code></td><td><code>SELECT</code> se evalúa después que <code>WHERE</code> y <code>GROUP BY</code>.</td><td>Repite la expresión o usa un <code>CTE</code> / subconsulta.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Categorías Top con Ventas Entregadas</h3>
        <pre class="sql">SELECT p.Categoria,
       COUNT(v.VentaID) AS TotalOrdenes,
       SUM(v.Cantidad * p.PrecioVenta) AS IngresoBrutoRD
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
WHERE v.EstatusEntrega = 'Entregado'        -- 1. Filtra filas ANTES de agrupar
GROUP BY p.Categoria                        -- 2. Agrupa por categoría
HAVING SUM(v.Cantidad * p.PrecioVenta) &gt; 20000000 -- 3. Filtra grupos DESPUÉS
ORDER BY IngresoBrutoRD DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Categoria</th><th>TotalOrdenes</th><th>IngresoBrutoRD</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Computadoras</td><td>940</td><td>184520000.00</td></tr>
              <tr><td class="rn">2</td><td>Servidores</td><td>412</td><td>96400000.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>WHERE redujo el volumen temprano; HAVING filtró por monto agregado.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (NULLs en GROUP BY)</div>
          <p>Aunque en <code>WHERE</code> se cumple que <code>NULL = NULL</code> es desconocido, en <code>GROUP BY</code> SQL Server trata todos los <code>NULL</code> como equivalentes y los consolida en <strong>un único grupo <code>NULL</code></strong>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Encuentra las ciudades de <code>Dim_Clientes</code> que tengan <strong>más de 150 clientes Corporativos o Enterprise</strong> ordenadas de mayor a menor.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Puedes usar <code>WHERE</code> y <code>HAVING</code> juntos en la misma consulta y cuál es más rápido si ambos pueden expresar una condición?</strong><br>
        <strong>R:</strong> Sí, trabajan en fases distintas. Si la condición evalúa una columna sin función agregada (ej. <code>Anio = 2025</code>), siempre es mucho más rápido ponerla en <code>WHERE</code> porque descarta filas antes de agrupar y habilita <em>Index Seeks</em>.</p>
      </div>
    `
  },
  // PÁGINA 53
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 6 • BI y Reportes Ejecutivos • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Agregaciones Multidimensionales: ROLLUP, CUBE, GROUPING SETS y GROUPING()</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/04_SQL_Avanzado/imagen_20_rollup.webp" alt="GROUP BY ROLLUP — Subtotales Horizontales y Total General Vertical" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 20 • GROUP BY ROLLUP: jerarquía visual de subtotales por categoría, totales horizontales y total general.</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Subtotales y Totales Generales en Una Sola Pasada</h3>
        <p>En lugar de unir múltiples consultas <code>GROUP BY</code> con <code>UNION ALL</code> (escaneando <code>Fact_Ventas</code> varias veces), T-SQL ofrece extensiones analíticas para generar jerarquías de subtotales y cubos OLAP en <strong>un único escaneo de tabla</strong>, usando la función <code>GROUPING()</code> para distinguir un subtotal real de un valor <code>NULL</code> de origen.</p>
      </div>

      <div class="sec">
        <h3>📊 Comparativa de Extensiones GROUP BY</h3>
        <table class="data-table">
          <thead><tr><th>Extensión</th><th>Combinaciones para <code>(A, B)</code></th><th>Uso Ideal en Reportes</th></tr></thead>
          <tbody>
            <tr><td><code>ROLLUP (A, B)</code></td><td><code>(A, B)</code>, <code>(A)</code>, <code>()</code> — <em>N+1 niveles</em></td><td>Jerarquías ordenadas: <code>Año → Trimestre → Total General</code>.</td></tr>
            <tr><td><code>CUBE (A, B)</code></td><td><code>(A, B)</code>, <code>(A)</code>, <code>(B)</code>, <code>()</code> — <em>2ⁿ combinaciones</em></td><td>Matrices cruzadas completas (todas las combinaciones posibles).</td></tr>
            <tr><td><code>GROUPING SETS ((A), (B))</code></td><td>Solo los grupos exactos que declares.</td><td>Reportes personalizados evitando combinaciones innecesarias.</td></tr>
            <tr><td><code>GROUPING(col)</code></td><td>Devuelve <code>1</code> si es fila agregada (subtotal), <code>0</code> si es dato real.</td><td>Evita confundir un subtotal con un <code>NULL</code> legítimo del dato.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Reporte Jerárquico Año → Estatus con ROLLUP</h3>
        <pre class="sql">SELECT CASE WHEN GROUPING(t.Anio) = 1 THEN 'TOTAL GENERAL' ELSE CAST(t.Anio AS VARCHAR(10)) END AS Anio,
       CASE WHEN GROUPING(v.EstatusEntrega) = 1 THEN 'Subtotal Año' ELSE v.EstatusEntrega END AS Estatus,
       COUNT(*) AS Ordenes,
       SUM(v.Cantidad) AS Unidades
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Tiempo t ON v.FechaID = t.FechaID
GROUP BY ROLLUP (t.Anio, v.EstatusEntrega);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (ROLLUP)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Anio</th><th>Estatus</th><th>Ordenes</th><th>Unidades</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>2025</td><td>Entregado</td><td>1620</td><td>4480</td></tr>
              <tr><td class="rn">2</td><td>2025</td><td><strong>Subtotal Año</strong></td><td><strong>1800</strong></td><td><strong>4960</strong></td></tr>
              <tr><td class="rn">3</td><td><strong>TOTAL GENERAL</strong></td><td><strong>Subtotal Año</strong></td><td><strong>5200</strong></td><td><strong>14320</strong></td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>1 solo escaneo de Fact_Ventas generó detalle, subtotales y gran total.</span><span>16 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (GROUPING_ID)</div>
          <p>Cuando tengas 3 o más columnas en un <code>CUBE</code>, usa <code>GROUPING_ID(col1, col2, col3)</code>: devuelve un entero binario único por cada nivel de agregación para ordenar o filtrar fácilmente en Power BI/SSRS.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Cambia <code>ROLLUP</code> por <code>CUBE (p.Categoria, v.MetodoPago)</code> sobre <code>Fact_Ventas</code> y filtra con <code>HAVING GROUPING_ID(p.Categoria, v.MetodoPago) IN (0, 3)</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Para qué sirve la función <code>GROUPING(columna)</code> al trabajar con <code>ROLLUP</code> o <code>CUBE</code>?</strong><br>
        <strong>R:</strong> Porque <code>ROLLUP/CUBE</code> representan los subtotales con <code>NULL</code>. <code>GROUPING()</code> devuelve <code>1</code> cuando ese <code>NULL</code> proviene de una agregación del motor y <code>0</code> cuando proviene de un dato nulo real de la tabla.</p>
      </div>
    `
  },
  // PÁGINA 54
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 6 • Masterclass JOINs 360° • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. INNER JOIN (A ∩ B): Estándar ANSI-92 y Márgenes Netos</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/03_JOINS/imagen_07_inner_join.webp" alt="INNER JOIN — La Intersección (A ∩ B)" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 07 • INNER JOIN: Devuelve únicamente los registros coincidentes en ambas tablas (A ∩ B).</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Intersección Estricta de Conjuntos (A ∩ B)</h3>
        <p>El <strong>INNER JOIN</strong> devuelve únicamente las filas que encuentran coincidencia exacta en ambas tablas según la condición <code>ON</code>. En el estándar moderno <strong>ANSI-92</strong> la condición de cruce vive en <code>ON</code> y los filtros de negocio en <code>WHERE</code>, abandonando la obsoleta sintaxis ANSI-89 (tablas separadas por coma en <code>FROM</code>) que provocaba productos cartesianos accidentales.</p>
        <img src="assets/joins_lego_venn.jpg" style="width:100%;max-height:145px;object-fit:contain;border-radius:6px;border:1px solid #cbd5e1;">
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Margen Neto Real en VentasAnalitica360</h3>
        <pre class="sql">-- Cruce en Estrella (Fact_Ventas ∩ Dim_Productos ∩ Dim_Clientes) con cálculo de margen neto
SELECT TOP 3 v.VentaID, c.Nombre AS Cliente, p.Producto,
       v.Cantidad, p.PrecioVenta, v.Descuento,
       CAST(v.Cantidad * (p.PrecioVenta * (1 - v.Descuento / 100.0) - p.PrecioCompra) AS DECIMAL(12,2)) AS MargenNetoRD
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
INNER JOIN dbo.Dim_Clientes  c ON v.ClienteID  = c.ClienteID
WHERE v.EstatusEntrega = 'Entregado'
ORDER BY MargenNetoRD DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (A ∩ B ∩ C)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VentaID</th><th>Cliente</th><th>Producto</th><th>Cantidad</th><th>PrecioVenta</th><th>Descuento</th><th>MargenNetoRD</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1842</td><td>Grupo Ramos S.A.</td><td>MacBook Pro 14 M3 Pro</td><td>4</td><td>128000.00</td><td>0.00</td><td>128000.00</td></tr>
              <tr><td class="rn">2</td><td>3109</td><td>Banco Popular Dom.</td><td>Workstation Dell Precision</td><td>3</td><td>115000.00</td><td>2.00</td><td>83100.00</td></tr>
              <tr><td class="rn">3</td><td>905</td><td>Claro Dominicana</td><td>Servidor HPE ProLiant</td><td>3</td><td>92000.00</td><td>0.00</td><td>75000.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Nota: Las 15 ventas huérfanas (ClienteID NULL) fueron excluidas automáticamente por INNER JOIN.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Silencio Mortal de INNER JOIN)</div>
          <p>En reportes financieros, si haces <code>INNER JOIN</code> entre <code>Fact_Ventas</code> y <code>Dim_Clientes</code> y existen ventas con <code>ClienteID IS NULL</code>, esas ventas <strong>desaparecen sin aviso</strong> y tu total facturado no cuadrará con contabilidad.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Compara <code>SELECT COUNT(*) FROM dbo.Fact_Ventas</code> (5,200) contra el <code>COUNT(*)</code> haciendo <code>INNER JOIN</code> con <code>Dim_Clientes</code> y verifica cuántas ventas quedan fuera.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: En un <code>INNER JOIN</code>, ¿afecta el resultado poner una condición en la cláusula <code>ON</code> vs. ponerla en el <code>WHERE</code>?</strong><br>
        <strong>R:</strong> En un <code>INNER JOIN</code> el resultado lógico es idéntico (el optimizador los unifica). En cambio, en un <code>LEFT/RIGHT JOIN</code> cambia radicalmente el resultado (<code>WHERE</code> puede convertir un <code>LEFT JOIN</code> en <code>INNER JOIN</code>).</p>
      </div>
    `
  },
  // PÁGINA 55
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 6 • Masterclass JOINs 360° • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. LEFT JOIN y LEFT ANTI-JOIN (A − B): Los 100 Clientes Sin Compras</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/03_JOINS/imagen_08_left_join.webp" alt="LEFT JOIN — Conservar el Conjunto Izquierdo" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 08 • LEFT JOIN: Conserva el 100% de la tabla izquierda y rellena con NULL donde no hay coincidencia.</div>
      </div>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/03_JOINS/imagen_11_left_anti_join.webp" alt="LEFT ANTI JOIN — A EXCEPTO B (50 clientes sin compras)" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 11 • LEFT ANTI JOIN: Patrón LEFT JOIN + IS NULL para aislar los 50 clientes sin compras.</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Preservar la Tabla Izquierda y Detectar Ausencias</h3>
        <p>El <strong>LEFT OUTER JOIN</strong> garantiza que todas las filas de la tabla izquierda (<code>A</code>) aparezcan en el resultado; si no hay coincidencia en la derecha (<code>B</code>), rellena las columnas de <code>B</code> con <code>NULL</code>. Al agregar <code>WHERE B.PK IS NULL</code> formamos un <strong>LEFT ANTI-JOIN (A − B)</strong>, la herramienta reina para campañas de reactivación y detección de registros inactivos.</p>
        <div class="flow">
          <svg width="165" height="62" viewBox="0 0 165 62" aria-label="Diagrama Venn LEFT JOIN y LEFT ANTI-JOIN">
            <circle cx="52" cy="31" r="24" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
            <circle cx="92" cy="31" r="24" fill="#ffffff" fill-opacity="0.7" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2"/>
            <text x="36" y="35" font-size="11" font-weight="700" fill="#1e3a8a">A − B</text>
            <text x="122" y="27" font-size="10" font-weight="700" fill="#0f172a">LEFT</text>
            <text x="122" y="40" font-size="10" font-weight="700" fill="#1d4ed8">ANTI</text>
          </svg>
          <div class="flow-node blue">Tabla A (Izquierda)<br><small>Dim_Clientes (2,000)</small></div><span class="flow-arrow">−</span>
          <div class="flow-node amber">Tabla B (Derecha)<br><small>Fact_Ventas (1,900 con compra)</small></div><span class="flow-arrow">=</span>
          <div class="flow-node rose">100 Clientes<br><small>IDs 1901–2000 (IS NULL)</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Detectar Clientes Inactivos (A − B) en VentasAnalitica360</h3>
        <pre class="sql">-- LEFT ANTI-JOIN: encontrar los 100 clientes registrados (IDs 1901–2000) que jamás compraron
SELECT TOP 4 c.ClienteID, c.Nombre, c.TipoCliente, c.Ciudad, v.VentaID
FROM dbo.Dim_Clientes c
LEFT JOIN dbo.Fact_Ventas v ON c.ClienteID = v.ClienteID
WHERE v.VentaID IS NULL
ORDER BY c.ClienteID ASC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (LEFT ANTI-JOIN)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteID</th><th>Nombre</th><th>TipoCliente</th><th>Ciudad</th><th>VentaID</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1901</td><td>Distribuidora Solís SRL</td><td>PYME</td><td>Santiago</td><td class="null-val">NULL</td></tr>
              <tr><td class="rn">2</td><td>1902</td><td>Ernesto Guzmán</td><td>Final</td><td>Santo Domingo</td><td class="null-val">NULL</td></tr>
              <tr><td class="rn">3</td><td>1903</td><td>Inversiones Caribeña</td><td>Corporativo</td><td>La Romana</td><td class="null-val">NULL</td></tr>
              <tr><td class="rn">4</td><td>1904</td><td>Laura Martínez</td><td>Final</td><td>Punta Cana</td><td class="null-val">NULL</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Total detectado sin filtro TOP: exactamente 100 clientes (5% de 2,000).</span><span>4 of 100 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (La Trampa que Rompe el LEFT JOIN)</div>
          <p>Si quieres listar todos los clientes y sus compras del 2025, pon <code>AND t.Anio = 2025</code> dentro del <strong><code>ON</code></strong>, nunca en el <code>WHERE</code>. Si lo pones en <code>WHERE</code>, eliminas los <code>NULL</code> y destruyes el <code>LEFT JOIN</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Modifica la consulta anterior con <code>LEFT JOIN</code> + <code>GROUP BY c.ClienteID, c.Nombre</code> y <code>COUNT(v.VentaID) AS TotalCompras</code> para ver los clientes con <code>0</code> compras sin perder los que sí compraron.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué se recomienda usar <code>WHERE v.VentaID IS NULL</code> (llave primaria/no nula de B) en un LEFT ANTI-JOIN en lugar de una columna cualquiera de B?</strong><br>
        <strong>R:</strong> Porque si usas una columna que permite <code>NULL</code> (ej. <code>v.Descuento IS NULL</code>), podrías confundir una venta existente sin descuento con un cliente que nunca compró.</p>
      </div>
    `
  },
  // PÁGINA 56
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 6 • Masterclass JOINs 360° • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. RIGHT JOIN y RIGHT ANTI-JOIN (B − A): Los 5 Productos Estancados</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/03_JOINS/imagen_09_right_join.webp" alt="RIGHT JOIN — Conservar el Conjunto Derecho" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 09 • RIGHT JOIN: Conserva el 100% de la tabla derecha (DIM_PRODUCTOS) aunque no existan ventas.</div>
      </div>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/03_JOINS/imagen_12_right_anti_join.webp" alt="RIGHT ANTI JOIN — Productos sin Ventas" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 12 • RIGHT ANTI JOIN: Patrón RIGHT JOIN + IS NULL para descubrir los 5 productos sin rotación.</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Simetría Derecha para Auditoría de Catálogo</h3>
        <p>El <strong>RIGHT OUTER JOIN</strong> es el espejo exacto del <code>LEFT JOIN</code>: preserva el 100% de la tabla derecha (<code>B</code>) aunque no tenga registros en la izquierda (<code>A</code>). Combinado con <code>WHERE A.PK IS NULL</code> forma el <strong>RIGHT ANTI-JOIN (B − A)</strong>, ideal cuando inicias desde la tabla transaccional (<code>Fact_Ventas</code>) y deseas detectar inventario muerto en tu catálogo (<code>Dim_Productos</code>).</p>
        <div class="flow">
          <svg width="165" height="62" viewBox="0 0 165 62" aria-label="Diagrama Venn RIGHT ANTI-JOIN">
            <circle cx="52" cy="31" r="24" fill="#ffffff" fill-opacity="0.7" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2"/>
            <circle cx="92" cy="31" r="24" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
            <text x="88" y="35" font-size="11" font-weight="700" fill="#78350f">B − A</text>
            <text x="122" y="27" font-size="10" font-weight="700" fill="#0f172a">RIGHT</text>
            <text x="122" y="40" font-size="10" font-weight="700" fill="#b45309">ANTI</text>
          </svg>
          <div class="flow-node amber">Tabla A (Izquierda)<br><small>Fact_Ventas</small></div><span class="flow-arrow">→</span>
          <div class="flow-node blue">Tabla B (Derecha)<br><small>Dim_Productos (50)</small></div><span class="flow-arrow">=</span>
          <div class="flow-node rose">5 Productos Muertos<br><small>IDs 46–50 (Cero ventas)</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Detectar Productos Sin Rotación (IDs 46–50)</h3>
        <pre class="sql">-- RIGHT ANTI-JOIN: detectar los 5 productos estancados en almacén que nunca se han vendido
SELECT p.ProductoID, p.Producto, p.Categoria, p.Stock,
       (p.Stock * p.PrecioCompra) AS CapitalInmovilizadoRD,
       v.VentaID
FROM dbo.Fact_Ventas v
RIGHT JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
WHERE v.VentaID IS NULL
ORDER BY CapitalInmovilizadoRD DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (RIGHT ANTI-JOIN)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ProductoID</th><th>Producto</th><th>Categoria</th><th>Stock</th><th>CapitalInmovilizadoRD</th><th>VentaID</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>46</td><td>Plotter HP DesignJet T250</td><td>Impresión</td><td>8</td><td>480000.00</td><td class="null-val">NULL</td></tr>
              <tr><td class="rn">2</td><td>47</td><td>Proyector Epson Laser 4K</td><td>Audiovisual</td><td>10</td><td>420000.00</td><td class="null-val">NULL</td></tr>
              <tr><td class="rn">3</td><td>48</td><td>NAS Synology 8-Bahías</td><td>Almacenamiento</td><td>6</td><td>390000.00</td><td class="null-val">NULL</td></tr>
              <tr><td class="rn">4</td><td>49</td><td>Teléfono IP Yealink T58W</td><td>Redes</td><td>25</td><td>225000.00</td><td class="null-val">NULL</td></tr>
              <tr><td class="rn">5</td><td>50</td><td>Lector Biométrico ZKTeco</td><td>Seguridad</td><td>30</td><td>165000.00</td><td class="null-val">NULL</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Capital congelado en inventario detectado al instante para liquidación.</span><span>5 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Convención de Equipos)</div>
          <p>Todo <code>RIGHT JOIN</code> puede reescribirse como un <code>LEFT JOIN</code> invirtiendo el orden de las tablas. En proyectos grandes con 6+ JOINs se prefiere encadenar solo <code>LEFT JOIN</code> para leer siempre de arriba hacia abajo.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Reescribe la consulta anterior usando <code>LEFT JOIN</code> desde <code>Dim_Productos</code> hacia <code>Fact_Ventas</code> y compara los <em>Execution Plans</em> en SSMS (<code>Ctrl+M</code>): verás que son idénticos.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Existe alguna diferencia de rendimiento entre <code>A RIGHT JOIN B</code> y <code>B LEFT JOIN A</code>?</strong><br>
        <strong>R:</strong> Ninguna. El Query Optimizer de SQL Server normaliza sintácticamente los <code>RIGHT JOIN</code> internamente a <code>LEFT JOIN</code> antes de generar el plan físico de ejecución.</p>
      </div>
    `
  },
  // PÁGINA 57
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 6 • Masterclass JOINs 360° • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. FULL OUTER JOIN y FULL ANTI-JOIN (A Δ B): Auditoría 360° de Huérfanos</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/03_JOINS/imagen_10_full_outer_join.webp" alt="FULL OUTER JOIN — Unión Completa (A ∪ B)" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 10 • FULL OUTER JOIN: Unión completa (A ∪ B) de ambos conjuntos con NULL donde no hay cruce.</div>
      </div>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/03_JOINS/imagen_13_full_anti_join.webp" alt="FULL ANTI JOIN — Diferencia Simétrica (A Δ B)" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 13 • FULL ANTI JOIN: Diferencia simétrica (50 clientes sin compras + 25 ventas sin cliente asignado).</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Diferencia Simétrica para Reconciliación de Datos</h3>
        <p>El <strong>FULL OUTER JOIN</strong> preserva tanto los registros sin pareja de la izquierda (<code>A</code>) como los de la derecha (<code>B</code>). Cuando filtramos exclusivamente las anomalías con <code>WHERE A.PK IS NULL OR B.PK IS NULL</code> obtenemos el <strong>FULL ANTI-JOIN (A Δ B)</strong>: la prueba definitiva de calidad de datos para reconciliar dos sistemas o auditar FKs rotas.</p>
        <div class="flow">
          <svg width="165" height="62" viewBox="0 0 165 62" aria-label="Diagrama Venn FULL ANTI-JOIN">
            <circle cx="52" cy="31" r="24" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>
            <circle cx="92" cy="31" r="24" fill="#fecdd3" fill-opacity="0.85" stroke="#be123c" stroke-width="2"/>
            <ellipse cx="72" cy="31" rx="8" ry="18" fill="#ffffff"/>
            <text x="32" y="34" font-size="10" font-weight="700" fill="#1e3a8a">A−B</text>
            <text x="90" y="34" font-size="10" font-weight="700" fill="#9f1239">B−A</text>
            <text x="122" y="34" font-size="10" font-weight="700" fill="#0f172a">A Δ B</text>
          </svg>
          <div class="flow-node blue">Clientes sin Ventas<br><small>100 filas (VentaID NULL)</small></div><span class="flow-arrow">+</span>
          <div class="flow-node rose">Ventas Huérfanas<br><small>15 filas (ClienteID NULL)</small></div><span class="flow-arrow">=</span>
          <div class="flow-node purple">115 Anomalías<br><small>Auditoría Completa</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Auditoría Bilateral en VentasAnalitica360</h3>
        <pre class="sql">-- FULL ANTI-JOIN: expone al mismo tiempo clientes sin compras Y ventas sin cliente asignado
SELECT TOP 4
       c.ClienteID, c.Nombre AS Cliente,
       v.VentaID, v.EstatusEntrega,
       CASE WHEN v.VentaID IS NULL THEN 'Cliente sin compras' ELSE 'Venta huérfana (FK NULL)' END AS Diagnostico
FROM dbo.Dim_Clientes c
FULL OUTER JOIN dbo.Fact_Ventas v ON c.ClienteID = v.ClienteID
WHERE c.ClienteID IS NULL OR v.VentaID IS NULL;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (FULL ANTI-JOIN)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteID</th><th>Cliente</th><th>VentaID</th><th>EstatusEntrega</th><th>Diagnostico</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1901</td><td>Distribuidora Solís SRL</td><td class="null-val">NULL</td><td class="null-val">NULL</td><td>Cliente sin compras</td></tr>
              <tr><td class="rn">2</td><td>1902</td><td>Ernesto Guzmán</td><td class="null-val">NULL</td><td class="null-val">NULL</td><td>Cliente sin compras</td></tr>
              <tr><td class="rn">3</td><td class="null-val">NULL</td><td class="null-val">NULL</td><td>5188</td><td>Entregado</td><td>Venta huérfana (FK NULL)</td></tr>
              <tr><td class="rn">4</td><td class="null-val">NULL</td><td class="null-val">NULL</td><td>5194</td><td>Entregado</td><td>Venta huérfana (FK NULL)</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>115 registros anómalos detectados en una sola consulta de auditoría.</span><span>4 of 115 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Reconciliación Staging vs Producción)</div>
          <p>Antes de ejecutar un <code>MERGE</code> nocturno, corre un <code>FULL OUTER JOIN</code> entre la tabla origen y destino para medir exactamente cuántas altas, bajas y huérfanos existen en el lote.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Aplica el mismo patrón <code>FULL OUTER JOIN ... WHERE</code> entre <code>Dim_Productos</code> y <code>Fact_Ventas</code> para listar los 5 productos sin ventas junto con las ventas que tienen <code>ProductoID IS NULL</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué algoritmo físico de JOIN usa SQL Server obligatoriamente para un <code>FULL OUTER JOIN</code> (y por qué nunca verás Nested Loops)?</strong><br>
        <strong>R:</strong> Usa <strong>Hash Match (Full Outer Join)</strong> o <strong>Merge Join</strong>, porque Nested Loops recorre fila a fila la tabla externa y es incapaz de rastrear fácilmente qué filas de la tabla interna quedaron sin pareja.</p>
      </div>
    `
  },
  // PÁGINA 58
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 6 • Masterclass JOINs 360° • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. CROSS JOIN y SELF JOIN: Matrices Cartesianas y Organigrama Jerárquico</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/03_JOINS/imagen_14_cross_join.webp" alt="CROSS JOIN — Producto Cartesiano (A × B)" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 14 • CROSS JOIN: Matriz cartesiana (A × B) que combina cada Segmento con cada Categoría.</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Multiplicación Combinatoria y Auto-Referencia</h3>
        <p>Un <strong>CROSS JOIN</strong> calcula el producto cartesiano (<code>M × N</code> filas) sin cláusula <code>ON</code>: muy útil para generar calendarios o matrices de cobertura (<em>todos los vendedores × todas las categorías</em>). Por su parte, un <strong>SELF JOIN</strong> une una tabla consigo misma usando dos alias distintos para navegar jerarquías internas como empleados y jefes.</p>
      </div>

      <div class="sec">
        <h3>📊 Casos de Uso Reales vs. Riesgos</h3>
        <table class="data-table">
          <thead><tr><th>Tipo de JOIN</th><th>Fórmula de Filas</th><th>Caso de Negocio Legítimo</th><th>Peligro en Producción</th></tr></thead>
          <tbody>
            <tr><td><strong>CROSS JOIN</strong></td><td><code>|A| × |B|</code></td><td>Matriz de metas (20 vendedores × 8 categorías = 160 metas) o tabla de números.</td><td>Cruzar dos tablas de 100k filas genera 10 mil millones y llena <code>tempdb</code>.</td></tr>
            <tr><td><strong>SELF JOIN</strong></td><td>1 nivel por JOIN</td><td>Organigrama <code>Dim_Vendedores</code> (<code>e.SupervisorID = s.VendedorID</code>).</td><td>Usar <code>LEFT JOIN</code> (no <code>INNER</code>) o el CEO con <code>SupervisorID NULL</code> desaparece.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Organigrama de Dim_Vendedores (SELF JOIN) + Matriz (CROSS JOIN)</h3>
        <pre class="sql">-- 1. SELF JOIN: Mostrar cada vendedor junto a su Jefe inmediato (incluyendo la Dirección General)
SELECT TOP 3 e.VendedorID, e.Vendedor, e.Zona,
       COALESCE(s.Vendedor, 'CEO / Dirección General') AS Supervisor
FROM dbo.Dim_Vendedores e
LEFT JOIN dbo.Dim_Vendedores s ON e.SupervisorID = s.VendedorID
ORDER BY e.VendedorID;

-- 2. CROSS JOIN: Generar 100 combinaciones (20 vendedores × 5 categorías) para presupuesto mensual
SELECT v.Vendedor, c.Categoria FROM dbo.Dim_Vendedores v
CROSS JOIN (SELECT DISTINCT TOP 5 Categoria FROM dbo.Dim_Productos) c;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (SELF JOIN)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VendedorID</th><th>Vendedor</th><th>Zona</th><th>Supervisor</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1</td><td>Carlos Mendoza</td><td>Nacional</td><td>CEO / Dirección General</td></tr>
              <tr><td class="rn">2</td><td>2</td><td>Ana Sofía Pérez</td><td>Metro Norte</td><td>Carlos Mendoza</td></tr>
              <tr><td class="rn">3</td><td>3</td><td>Luis Alberto Gómez</td><td>Cibao Central</td><td>Carlos Mendoza</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>LEFT SELF JOIN preservó al Director General (SupervisorID IS NULL).</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Detectar Gaps en Reportes BI)</div>
          <p>En Power BI, si un vendedor no vendió en marzo, el <code>GROUP BY</code> omite marzo. Haz un <code>CROSS JOIN</code> entre <code>Dim_Vendedores</code> y meses y luego <code>LEFT JOIN</code> con <code>Fact_Ventas</code> para mostrar <code>0</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Agrega un segundo <code>LEFT JOIN dbo.Dim_Vendedores g ON s.SupervisorID = g.VendedorID</code> al SELF JOIN para mostrar en 3 columnas: <code>Vendedor → Supervisor → Gerente</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué siempre debes usar <code>LEFT JOIN</code> y no <code>INNER JOIN</code> en un <code>SELF JOIN</code> de empleados/supervisores?</strong><br>
        <strong>R:</strong> Porque el nodo raíz (el CEO o Director General) tiene <code>SupervisorID IS NULL</code>; un <code>INNER JOIN</code> lo eliminaría silenciosamente del organigrama.</p>
      </div>
    `
  },
  {
    isFullPlate: true,
    volMeta: "Vol. 6 • Masterclass JOINs 360° • Mapa Comparativo",
    html: `
      <div class="full-plate-page">
        <img src="coleccion_arte_30/03_JOINS/imagen_15_mapa_comparativo_joins.webp" alt="Mapa Comparativo de los 9 Patrones JOIN en SQL Server" class="full-plate-img">
      </div>
    `
  },
  // LÁMINA 1 — PÁGINA 1: JOINS EN SQL SERVER AL 100% (VentasAnalitica360)
  {
    isFullPlate: true,
    volMeta: "Vol. 6 • Masterclass JOINs 360° • Lámina Visual",
    html: `
      <div class="full-plate-page">
        <img
          src="assets/lamina_joins_ventasanalitica360.jpg"
          alt="JOINs en SQL Server: Caso Práctico VentasAnalitica360 — Matriz 3x3 de los 9 tipos de JOIN"
          class="full-plate-img"
        >
      </div>
    `
  },
  // LÁMINA 1 — PÁGINA 2: LECTURA GUIADA Y ANÁLISIS VISUAL DE LOS 9 JOINS
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 6 • Masterclass JOINs 360° • Lectura Guiada • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Análisis Visual: ¿Qué observamos en la Lámina de JOINs?</h2>

      <div class="sec">
        <h3>🔭 Vista General de la Lámina</h3>
        <p>La infografía anterior —<em>"JOINS EN SQL SERVER: CASO PRÁCTICO VENTASANALITICA360"</em>— organiza en una matriz visual de <strong>3×3 (9 tarjetas)</strong> todas las operaciones de unión sobre nuestros datos reales (<strong>2,000 Clientes, 50 Productos, 20 Vendedores y 5,200 Ventas</strong>), usando diagramas de Venn codificados por color: <strong>verde azulado</strong> para coincidencias, <strong>azul rey</strong> para conjuntos completos o exclusivos y <strong>rojo carmesí</strong> para alertas de auditoría (<code>NULL</code>).</p>
      </div>

      <div class="sec">
        <h3>🧭 Recorrido Visual: Tarjetas 1 a 3 (INNER, LEFT y LEFT ANTI)</h3>
        <ul class="clean-list">
          <li><strong>1. <code>INNER JOIN</code> (Insignia: <code>5,175 ventas válidas</code>):</strong> Intersección central en verde azulado entre <code>Clientes</code> y <code>Ventas</code>. Filtra las 25 ventas huérfanas y devuelve solo transacciones con cliente válido.</li>
          <li><strong>2. <code>LEFT JOIN</code> (Insignia: <code>2,000 clientes</code>):</strong> Sombrea todo el círculo izquierdo (<code>Clientes</code>) más la intersección. Conserva el 100% del maestro de clientes, mostrando <code>0</code> compras para inactivos.</li>
          <li><strong>3. <code>LEFT ANTI JOIN</code> (Insignia roja: <code>[50 clientes inactivos]</code>):</strong> Sombrea solo la media luna izquierda aplicando <code>WHERE f.ClienteID IS NULL</code>. Detecta los clientes con IDs <code>1951–2000</code> sin compras.</li>
        </ul>
      </div>

      <div class="sec">
        <h3>🧭 Recorrido Visual: Tarjetas 4 a 6 (RIGHT, RIGHT ANTI y FULL OUTER)</h3>
        <ul class="clean-list">
          <li><strong>4. <code>RIGHT JOIN</code> (Insignia: <code>[50 productos]</code>):</strong> Sombrea todo el círculo derecho (<code>Productos</code>) junto con <code>Ventas</code>, listando los 50 artículos del catálogo incluso con cero ventas.</li>
          <li><strong>5. <code>RIGHT ANTI JOIN</code> (Insignia roja: <code>[5 sin rotación]</code>):</strong> Sombrea únicamente la media luna derecha con <code>WHERE f.ProductoID IS NULL</code>. Aísla los 5 productos estancados (IDs <code>46–50</code>, como <em>HoloLens 2</em>).</li>
          <li><strong>6. <code>FULL OUTER JOIN</code> (Insignia: <code>Unión total A ∪ B</code>):</strong> Sombrea ambos círculos completos, combinando todos los clientes y todas las ventas con valores <code>NULL</code> donde no hay correspondencia.</li>
        </ul>
      </div>

      <div class="sec">
        <h3>🧭 Recorrido Visual: Tarjetas 7 a 9 (FULL ANTI, CROSS y SELF JOIN)</h3>
        <ul class="clean-list">
          <li><strong>7. <code>FULL ANTI JOIN</code> (Insignia roja: <code>[75 anomalías]</code>):</strong> Sombrea solo los extremos exteriores dejando el centro en blanco (<code>WHERE c.ClienteID IS NULL OR f.ClienteID IS NULL</code>). Resume en una auditoría los <strong>50 clientes sin compra + 25 ventas huérfanas</strong>.</li>
          <li><strong>8. <code>CROSS JOIN</code> (Insignia: <code>[40 combinaciones]</code>):</strong> Matriz cartesiana que cruza los 4 valores de <code>Segmento</code> (<em>Corporativo, Enterprise, PyME, Retail</em>) contra las <code>10 Categorías</code> de productos sin cláusula <code>ON</code>.</li>
          <li><strong>9. <code>SELF JOIN</code> (Insignia: <code>[20 vendedores]</code>):</strong> Organigrama interno dentro de <code>Dim_Vendedores</code> donde <code>VendedorID (PK)</code> se enlaza consigo mismo mediante <code>SupervisorID</code>, trazando la jerarquía comercial bajo la Dirección General.</li>
        </ul>
      </div>

      <div class="takeaways">
        <h4>🎯 Cierre Pedagógico — Verifica tus Resultados en SSMS</h4>
        <p>Ejecuta el script del Módulo de JOINs en SQL Server Management Studio y comprueba que los conteos de tus cuadrículas coincidan exactamente con las insignias de la lámina: <code>5,175</code>, <code>50</code>, <code>5</code>, <code>75</code>, <code>40</code> y <code>20</code>.</p>
      </div>
    `
  },
  // PÁGINA 59
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 6 • Masterclass JOINs 360° • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. SEMI-JOIN y ANTI-SEMI-JOIN: EXISTS y NOT EXISTS sin Duplicados</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Verificar Existencia sin Multiplicar Filas</h3>
        <p>En SQL Server no existe la palabra clave <code>SEMI JOIN</code> en la sintaxis T-SQL, pero sí es un operador físico central del optimizador (<em>Left Semi Join / Left Anti Semi Join</em>) generado por <strong>EXISTS</strong> y <strong>NOT EXISTS</strong>. A diferencia de un <code>INNER JOIN</code>, un Semi-Join <strong>se detiene en cuanto encuentra la primera coincidencia</strong> (cortocircuito real) y <strong>jamás duplica filas</strong> de la tabla padre.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Comparativa en el Optimizador: INNER JOIN vs EXISTS vs IN</h3>
        <table class="data-table">
          <thead><tr><th>Criterio</th><th><code>INNER JOIN</code> (+ <code>DISTINCT</code>)</th><th><code>EXISTS</code> / <code>NOT EXISTS</code></th><th><code>IN</code> / <code>NOT IN</code></th></tr></thead>
          <tbody>
            <tr><td><strong>Duplicados (1:N)</strong></td><td>Multiplica el cliente por cada venta; exige <code>DISTINCT</code> costoso.</td><td><strong>Cero duplicados</strong> (evalúa existencia booleana).</td><td>Cero duplicados (equivale a Semi-Join si no hay NULL).</td></tr>
            <tr><td><strong>Cortocircuito</strong></td><td>Lee todas las ventas del cliente.</td><td>Para en la <strong>1.ª venta encontrada</strong> (ultra rápido).</td><td><code>NOT IN</code> falla si la subconsulta devuelve <strong>un solo <code>NULL</code></strong>.</td></tr>
            <tr><td><strong>Plan Físico</strong></td><td>Inner Join + Hash/Sort Distinct.</td><td><strong>Left Semi Join</strong> / <strong>Left Anti Semi Join</strong>.</td><td><code>NOT IN</code> produce planos complejos o 0 filas con <code>NULL</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Clientes con Compras vs. Sin Compras (Anti-Semi-Join Seguro)</h3>
        <pre class="sql">-- 1. LEFT SEMI-JOIN (Clientes que compraron al menos 1 vez, sin duplicar filas ni usar DISTINCT)
SELECT TOP 3 c.ClienteID, c.Nombre, c.Ciudad
FROM dbo.Dim_Clientes c
WHERE EXISTS (SELECT 1 FROM dbo.Fact_Ventas v WHERE v.ClienteID = c.ClienteID);

-- 2. LEFT ANTI-SEMI-JOIN (Los 100 clientes sin compras — inmune a las 15 ventas con ClienteID NULL!)
SELECT COUNT(*) AS ClientesSinCompras
FROM dbo.Dim_Clientes c
WHERE NOT EXISTS (SELECT 1 FROM dbo.Fact_Ventas v WHERE v.ClienteID = c.ClienteID);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (NOT EXISTS)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClientesSinCompras</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>100</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Si hubieras usado WHERE ClienteID NOT IN (SELECT ClienteID FROM Fact_Ventas), habría devuelto 0 por los NULL.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (La Trampa Mortal de NOT IN)</div>
          <p>En <code>Fact_Ventas</code> hay 15 ventas con <code>ClienteID IS NULL</code>. Si ejecutas <code>WHERE c.ClienteID NOT IN (SELECT ClienteID FROM Fact_Ventas)</code>, SQL Server devuelve <strong>0 filas</strong> porque <code>ID &lt;&gt; NULL</code> es <code>UNKNOWN</code>. Usa siempre <code>NOT EXISTS</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta en SSMS <code>NOT IN</code> vs <code>NOT EXISTS</code> sobre <code>Dim_Clientes</code> y <code>Fact_Ventas</code> y comprueba en vivo cómo <code>NOT IN</code> retorna 0 mientras <code>NOT EXISTS</code> retorna los 100 clientes exactos.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué <code>SELECT 1</code> dentro de <code>EXISTS (SELECT 1 FROM ...)</code> no evalúa ni devuelve realmente el número 1?</strong><br>
        <strong>R:</strong> Porque el optimizador ignora la lista <code>SELECT</code> dentro de <code>EXISTS</code>; solo verifica si existe al menos una fila que cumpla el <code>WHERE</code> (incluso <code>SELECT 1/0</code> no da error dentro de un <code>EXISTS</code>).</p>
      </div>
    `
  },
  // PÁGINA 60
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 6 • Teoría de Conjuntos • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Operadores de Conjuntos: UNION vs UNION ALL, INTERSECT y EXCEPT</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Combinación Vertical de Resultados</h3>
        <p>Mientras los <code>JOIN</code> combinan tablas <em>horizontalmente</em> (agregando columnas), los <strong>operadores de conjuntos</strong> apilan resultados <em>verticalmente</em>. Exigen dos reglas estrictas: <strong>mismo número de columnas</strong> en cada consulta y <strong>tipos de datos compatibles</strong>; además, los nombres de columna finales y el <code>ORDER BY</code> pertenecen únicamente al bloque final.</p>
      </div>

      <div class="sec">
        <h3>📊 Matriz Comparativa de Operadores Verticales</h3>
        <table class="data-table">
          <thead><tr><th>Operador</th><th>Matemática</th><th>Manejo de Duplicados y <code>NULL</code></th><th>Costo de Rendimiento</th></tr></thead>
          <tbody>
            <tr><td><code>UNION ALL</code></td><td><code>A + B</code></td><td>Conserva <strong>todas las filas</strong> (incluidos duplicados).</td><td><strong>Óptimo</strong> (concatenación directa, cero <code>Sort</code>).</td></tr>
            <tr><td><code>UNION</code></td><td><code>A ∪ B</code></td><td>Elimina duplicados; considera <code>NULL = NULL</code>.</td><td>Más lento (agrega <code>Distinct Sort / Hash Aggregate</code>).</td></tr>
            <tr><td><code>INTERSECT</code></td><td><code>A ∩ B</code></td><td>Solo filas idénticas presentes en ambos conjuntos.</td><td>Equivalente a Semi-Join; trata <code>NULL = NULL</code>.</td></tr>
            <tr><td><code>EXCEPT</code></td><td><code>A − B</code></td><td>Filas de la 1.ª consulta ausentes en la 2.ª (<code>MINUS</code> en Oracle).</td><td>Equivalente a Anti-Semi-Join seguro contra <code>NULL</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Clientes Inactivos con EXCEPT y Consolidado con UNION ALL</h3>
        <pre class="sql">-- 1. EXCEPT: Detectar los 100 ClienteID sin compras restando conjuntos (inmune a NULL)
SELECT ClienteID FROM dbo.Dim_Clientes
EXCEPT
SELECT ClienteID FROM dbo.Fact_Ventas;

-- 2. UNION ALL: Reporte unificado de conteo por tabla en VentasAnalitica360
SELECT 'Dim_Clientes' AS Tabla, COUNT(*) AS Registros FROM dbo.Dim_Clientes
UNION ALL
SELECT 'Dim_Productos', COUNT(*) FROM dbo.Dim_Productos;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (EXCEPT)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteID</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1901</td></tr>
              <tr><td class="rn">2</td><td>1902</td></tr>
              <tr><td class="rn">3</td><td>... (hasta 2000)</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>EXCEPT devolvió exactamente los 100 IDs (1901–2000) tratando NULL de forma segura.</span><span>100 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (UNION ALL por Defecto)</div>
          <p>Usa siempre <code>UNION ALL</code> salvo que estés 100% seguro de que necesitas deduplicar. Evitarás un operador <code>Sort</code> costoso que consume RAM y CPU innecesarios en <code>tempdb</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Usa <code>INTERSECT</code> entre los clientes de <code>Santo Domingo</code> en <code>Dim_Clientes</code> y los compradores de la categoría <code>Computadoras</code> en <code>Fact_Ventas</code> para hallar clientes VIP locales.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué diferencia clave hay entre comparar dos consultas con <code>EXCEPT</code> vs. usar <code>NOT IN</code>?</strong><br>
        <strong>R:</strong> <code>EXCEPT</code> trata dos valores <code>NULL</code> como iguales al comparar filas y nunca se rompe si la segunda consulta contiene <code>NULL</code>; además deduplica el resultado automáticamente.</p>
      </div>
    `
  }
];

// VOLUMEN 1: FUNDAMENTOS, HISTORIA Y ÁLGEBRA RELACIONAL (Portada + Páginas 1 a 10 de 100)
window.SQL_VOL01 = [
  {
    isCover: true,
    label: "Portada",
    html: `
      <div class="cover-page cover-image-mode">
        <img src="assets/portada_sql_server_360.png" alt="SQL Server 360° — Ingeniería, Arquitectura, DBA y Entrevistas" class="cover-full-img">
        <div class="cover-image-hint">
          <span class="cover-cta">Toca o haz clic para abrir el libro →</span>
        </div>
      </div>
    `
  },
  // PÁGINA 1
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 1 • Fundamentos • Básico • ⏱️ 4 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Inducción a las Bases de Datos: Dato, Información y RDBMS</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/01_Arquitectura_Datos/imagen_01_anatomia_base_datos.webp" alt="Anatomía de una Base de Datos Relacional" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 01 • Anatomía 3D de una base de datos relacional: motor, tablas, claves PK/FK e índices.</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal y Pirámide del Conocimiento</h3>
        <p>Un <strong>Dato</strong> es un hecho crudo aislado (ej. <code>68500</code>). Al darle contexto y estructura se convierte en <strong>Información</strong> (<em>"La Laptop Dell Latitude 5540 cuesta RD$ 68,500"</em>). Cuando se agregan patrones históricos para decidir, nace el <strong>Conocimiento</strong> (<em>"Subir 5% el margen en Computadoras generará RD$ 1.2M adicionales"</em>). Una <strong>Base de Datos Relacional (RDBMS)</strong> es el motor que garantiza que millones de datos se almacenen con integridad, concurrencia y persistencia.</p>
        <div class="flow">
          <div class="flow-node blue">Archivo Plano (.csv)<br><small>Sin concurrencia ni FK</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">RDBMS (SQL Server)<br><small>ACID + Índices + Seguridad</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">Información Confiable<br><small>APIs · ERP · Power BI</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó (Storage Engine) &amp; 🔗 Interpolación Transversal</h3>
        <p>A diferencia de un archivo Excel que se carga entero en RAM y se corrompe si dos personas guardan a la vez, SQL Server almacena filas en <strong>páginas de 8 KB</strong> administradas por el <em>Buffer Pool</em> y protegidas por bloqueos (<em>Locks</em>). En el ecosistema moderno, esta misma base alimenta APIs en <strong>C#/.NET</strong>, scripts ETL en <strong>Python</strong> y modelos semánticos en <strong>Power BI</strong>.</p>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Transformando Datos Crudos en Información</h3>
        <pre class="sql">-- Convertir registros crudos de Dim_Productos en métricas de margen comercial
SELECT TOP 3 Producto, Categoria, PrecioCompra, PrecioVenta,
       (PrecioVenta - PrecioCompra) AS GananciaUnitaria
FROM dbo.Dim_Productos
ORDER BY GananciaUnitaria DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Producto</th><th>Categoria</th><th>PrecioCompra</th><th>PrecioVenta</th><th>GananciaUnitaria</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Servidor Rack Blade HPE Synergy</td><td>Servidores</td><td>255000.00</td><td>340000.00</td><td>85000.00</td></tr>
              <tr><td class="rn">2</td><td>Gafas Realidad Mixta HoloLens 2</td><td>Innovación</td><td>158000.00</td><td>210000.00</td><td>52000.00</td></tr>
              <tr><td class="rn">3</td><td>Impresora 3D Industrial Formlabs</td><td>Innovación</td><td>138000.00</td><td>185000.00</td><td>47000.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Query executed successfully.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro de Producción</div>
          <p>Nunca almacenes números monetarios como texto (<code>VARCHAR</code>): pierdes validación, ordenamiento numérico y capacidad de sumar con índices.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>En <code>VentasAnalitica360</code>, agrega a la consulta anterior el <strong>margen porcentual</strong> <code>((PrecioVenta - PrecioCompra) / PrecioVenta) * 100</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué no usar archivos CSV o Excel como base de datos de una aplicación empresarial?</strong><br>
        <strong>R:</strong> Porque carecen de control de concurrencia (corrupción por escritura simultánea), integridad referencial (PK/FK), transacciones ACID, índices B+Tree y seguridad granular por roles. <em>Error típico:</em> responder solo "porque Excel tiene límite de filas".</p>
      </div>
    `
  },
  // PÁGINA 2
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 1 • Fundamentos • Básico • ⏱️ 4 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Sistemas OLTP (Transaccionales) vs. OLAP (Analíticos)</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/01_Arquitectura_Datos/imagen_03_modelos_datos.webp" alt="Modelo Relacional (OLTP) vs. Modelo Dimensional (OLAP)" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 03 • Comparación visual entre el modelo relacional normalizado (OLTP) y el esquema estrella (OLAP).</div>
      </div>

      <div class="sec">
        <h3>📘 Dos Mundos, Dos Arquitecturas</h3>
        <p>En ingeniería de datos nunca debes mezclar el tráfico operativo diario con reportes gerenciales pesados sin una estrategia clara. <strong>OLTP</strong> (<em>Online Transaction Processing</em>) está optimizado para miles de escrituras cortas por segundo; <strong>OLAP</strong> (<em>Online Analytical Processing</em>) está optimizado para lecturas masivas y agregaciones históricas.</p>
        <table class="data-table">
          <thead><tr><th>Dimensión</th><th>OLTP (Operativo / App)</th><th>OLAP (Analítico / BI)</th></tr></thead>
          <tbody>
            <tr><td><strong>Operaciones</strong></td><td><code>INSERT, UPDATE, DELETE</code> cortos</td><td><code>SELECT</code> masivos con <code>SUM, AVG, GROUP BY</code></td></tr>
            <tr><td><strong>Modelado</strong></td><td>Normalizado (<strong>3FN / BCNF</strong>)</td><td>Dimensional (<strong>Estrella / Copo de Nieve</strong>)</td></tr>
            <tr><td><strong>Latencia</strong></td><td>Milisegundos (&lt; 50 ms)</td><td>Segundos / Minutos (millones de filas)</td></tr>
            <tr><td><strong>Índices ideales</strong></td><td>B+Tree Rowstore (Clustered + Non-Clustered)</td><td><strong>Columnstore Index</strong> (compresión por columna)</td></tr>
            <tr><td><strong>Ejemplos Reales</strong></td><td>Caja POS, Transferencia bancaria, ERP</td><td>Power BI, Data Warehouse, <code>VentasAnalitica360</code></td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó &amp; 🔗 Interpolación con Power BI</h3>
        <p>Ejecutar un reporte pesado de 3 años directamente sobre una base OLTP genera bloqueos (<em>Locks</em>) y desaloja páginas útiles del <em>Buffer Pool</em>, congelando las cajas de venta. Por eso se construyen pipelines ETL/ELT que alimentan un modelo OLAP como <code>VentasAnalitica360</code>, listo para <strong>Power BI</strong>.</p>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Consulta Típica OLAP sobre Fact_Ventas</h3>
        <pre class="sql">-- Agregación analítica OLAP: volumen de ventas por estatus de entrega
SELECT EstatusEntrega, COUNT(*) AS CantidadOrdenes, SUM(Cantidad) AS Unidades
FROM dbo.Fact_Ventas
GROUP BY EstatusEntrega
ORDER BY CantidadOrdenes DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>EstatusEntrega</th><th>CantidadOrdenes</th><th>Unidades</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Entregado</td><td>4680</td><td>14020</td></tr>
              <tr><td class="rn">2</td><td>Cancelado</td><td>260</td><td>785</td></tr>
              <tr><td class="rn">3</td><td>Devuelto</td><td>156</td><td>462</td></tr>
              <tr><td class="rn">4</td><td>Producto Averiado</td><td>104</td><td>310</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Distribución real planificada 90% / 5% / 3% / 2%.</span><span>4 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Separación de Cargas)</div>
          <p>En empresas medianas sin Data Warehouse aún, usa una <strong>réplica de solo lectura (Always On)</strong> o vistas indexadas para que Power BI no bloquee las cajas OLTP.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Modifica la consulta OLAP anterior agregando <code>MetodoPago</code> al <code>GROUP BY</code> para ver qué método de pago concentra más devoluciones.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué una consulta analítica lenta puede tumbar la aplicación transaccional?</strong><br>
        <strong>R:</strong> Por contención de bloqueos (Locks), saturación de I/O de disco y expulsión de páginas calientes del Buffer Pool. Solución: réplicas de solo lectura (Always On), RCSI o Data Warehouse separado.</p>
      </div>
    `
  },
  // PÁGINA 3
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 1 • Carrera Profesional • Básico • ⏱️ 4 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Mapa de Carrera y Niveles de Seniority en SQL</h2>

      <div class="sec">
        <h3>📘 Qué Exige la Industria en Cada Escalón</h3>
        <p>El mercado técnico evalúa SQL en capas progresivas: no basta con saber escribir un <code>SELECT</code>. A medida que asciendes, pasas de escribir consultas que "funcionan" a diseñar sistemas que <strong>escalan, resisten fallos y protegen los datos</strong>.</p>
        <table class="data-table">
          <thead><tr><th>Nivel</th><th>Dominio Técnico Obligatorio</th><th>Enfoque en Entrevista</th></tr></thead>
          <tbody>
            <tr><td><span class="badge-level lvl-jr">Junior</span></td><td>CRUD completo, <code>WHERE</code>, <code>GROUP BY</code>, <code>HAVING</code>, <code>INNER/LEFT JOIN</code>, PK/FK y tipos de datos.</td><td>Sintaxis limpia, lógica básica y diferencia entre <code>WHERE</code> y <code>HAVING</code>.</td></tr>
            <tr><td><span class="badge-level lvl-mid">Semi-Senior</span></td><td>Subconsultas, <strong>CTEs</strong>, <strong>Window Functions</strong> (<code>ROW_NUMBER, RANK, LAG</code>), 1FN–3FN, Vistas, SPs y <code>EXISTS</code> vs <code>IN</code>.</td><td>Deduplicación, Top N por grupo, ANTI-JOIN y transacciones con <code>TRY/CATCH</code>.</td></tr>
            <tr><td><span class="badge-level lvl-sr">Senior</span></td><td><strong>Planes de Ejecución</strong>, Índices (Clustered, Covering <code>INCLUDE</code>), <strong>SARGability</strong>, Deadlocks, RCSI y Modelado Estrella.</td><td>Optimizar una consulta de 30s a 50ms, eliminar <em>Key Lookups</em> y evitar <em>Parameter Sniffing</em>.</td></tr>
            <tr><td><span class="badge-level lvl-arch">Architect / DBA</span></td><td>Always On, Backups/Point-in-Time (RPO/RTO), <strong>TDE / Always Encrypted / RLS</strong>, particionamiento y gobierno de datos.</td><td>Diseño multi-región, migración sin downtime y cumplimiento normativo.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo Nivel Mid/Senior: Top 2 Productos Más Caros por Categoría</h3>
        <pre class="sql">-- Patrón clásico de entrevista: CTE + ROW_NUMBER() OVER (PARTITION BY)
WITH RankingCat AS (
    SELECT Categoria, Producto, PrecioVenta,
           ROW_NUMBER() OVER (PARTITION BY Categoria ORDER BY PrecioVenta DESC) AS rn
    FROM dbo.Dim_Productos
)
SELECT Categoria, Producto, PrecioVenta
FROM RankingCat
WHERE rn <= 2 AND Categoria IN ('Computadoras', 'Servidores');</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Categoria</th><th>Producto</th><th>PrecioVenta</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Computadoras</td><td>MacBook Pro 14 M3 Pro</td><td>128000.00</td></tr>
              <tr><td class="rn">2</td><td>Computadoras</td><td>Workstation Dell Precision 3660</td><td>115000.00</td></tr>
              <tr><td class="rn">3</td><td>Servidores</td><td>Servidor Rack Blade HPE Synergy</td><td>340000.00</td></tr>
              <tr><td class="rn">4</td><td>Servidores</td><td>Servidor HPE ProLiant ML110 Gen11</td><td>162000.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Un solo recorrido de tabla sin subconsultas correlacionadas.</span><span>4 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Cómo Destacar)</div>
          <p>En una prueba técnica en vivo, valida primero los bordes (<code>NULL</code>, duplicados, división por cero con <code>NULLIF</code>) antes de escribir la consulta final.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Cambia <code>ROW_NUMBER()</code> por <code>DENSE_RANK()</code> en la consulta anterior y comprueba si aparece algún producto empatado en precio.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Clave del Reclutador Senior</h4>
        <p>En entrevistas técnicas, verbaliza siempre tu razonamiento: <em>"Uso <code>ROW_NUMBER()</code> si quiero exactamente 2 filas, o <code>DENSE_RANK()</code> si negocio exige incluir empates de precio."</em></p>
      </div>
    `
  },
  // PÁGINA 4
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 1 • Historia y Pioneros • Básico • ⏱️ 4 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Historia de SQL y los Pioneros del Modelo Relacional</h2>

      <div class="sec">
        <h3>🏛️ Los Arquitectos que Cambiaron la Computación</h3>
        <div class="grid-2">
          <div class="pioneer-card" style="grid-column: 1 / -1;">
            <img class="pioneer-photo" src="assets/edgar_codd.jpg" alt="Edgar F. Codd">
            <div>
              <h4>Edgar F. Codd (1923–2003)</h4>
              <p>Matemático británico de IBM. En <strong>junio de 1970</strong> publicó el modelo relacional y sus <strong>12 Reglas de Codd</strong>, demostrando que el usuario debe consultar datos por su valor lógico y no por punteros físicos en disco. Premio Turing 1981.</p>
            </div>
          </div>
          <div class="pioneer-card">
            <img class="pioneer-photo" src="assets/donald_chamberlin.jpg" alt="Donald D. Chamberlin">
            <div>
              <h4>Donald D. Chamberlin (1944–)</h4>
              <p>Investigador de IBM y co-creador de <strong>SEQUEL / SQL</strong> (1974) para System R. Líder clave en su estandarización ANSI (1986) e ISO (1987), y posteriormente co-diseñador de <strong>XQuery</strong>.</p>
            </div>
          </div>
          <div class="pioneer-card">
            <img class="pioneer-photo" src="assets/raymond_boyce.jpg" alt="Raymond F. Boyce">
            <div>
              <h4>Raymond F. Boyce (1947–1974)</h4>
              <p>Científico de la computación en IBM, co-creador de <strong>SEQUEL / SQL</strong> junto a Chamberlin y co-autor de la Forma Normal de Boyce-Codd (<strong>BCNF</strong>) junto a Edgar F. Codd.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>📅 Línea de Tiempo Histórica (1970–2025)</h3>
        <div class="flow">
          <div class="flow-node blue">1970<br><small>Paper de Codd</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">1974<br><small>SEQUEL (IBM)</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">1986<br><small>ANSI SQL-86</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">1992<br><small>SQL-92 (JOIN ON)</small></div><span class="flow-arrow">→</span>
          <div class="flow-node rose">2003–2025<br><small>Window, JSON, IA</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Naturaleza Declarativa vs. Imperativa</h3>
        <p>En lenguajes imperativos (C#, Java) escribes <em>cómo</em> recorrer un bucle <code>for</code>. En SQL (declarativo) describes <em>qué</em> conjunto deseas; el <strong>Query Optimizer</strong> decide si usar un <em>Index Seek</em>, un <em>Hash Match</em> o paralelismo en 8 núcleos.</p>
        <pre class="sql">-- Estándar ANSI-92 (Correcto) vs sintaxis obsoleta ANSI-89 (Evitar)
SELECT TOP 2 v.VentaID, c.Nombre
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Clientes c ON v.ClienteID = c.ClienteID;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VentaID</th><th>Nombre</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1</td><td>Juan Peña</td></tr>
              <tr><td class="rn">2</td><td>2</td><td>María Vizcaíno</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Estándar ANSI-92 separa la condición de unión (ON) del filtro (WHERE).</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (ANSI-92 Obligatorio)</div>
          <p>Evita la sintaxis antigua <code>FROM A, B WHERE A.id = B.id</code>: es fácil olvidar una condición y provocar un <code>CROSS JOIN</code> accidental de millones de filas.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Reescribe la consulta anterior agregando <code>Dim_Vendedores</code> con un segundo <code>INNER JOIN</code> para mostrar también el nombre del vendedor.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué significa que SQL sea un lenguaje declarativo?</strong><br>
        <strong>R:</strong> Que especificas el resultado lógico deseado y delegas al optimizador del motor la elección del algoritmo físico de acceso a los datos.</p>
      </div>
    `
  },
  // PÁGINA 5
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 1 • Fundamentos Matemáticos • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. John Venn, George Boole y Lógica Trivaluada (NULL)</h2>

      <div class="sec">
        <div class="grid-2">
          <div class="pioneer-card">
            <img class="pioneer-photo" src="assets/john_venn.jpg" alt="John Venn">
            <div>
              <h4>John Venn (1834–1923)</h4>
              <p>Lógico británico creador de los <strong>Diagramas de Venn (1880)</strong>. Sus círculos de intersección, unión y diferencia son el lenguaje visual universal para razonar sobre <code>JOINs</code> y conjuntos.</p>
            </div>
          </div>
          <div class="pioneer-card">
            <img class="pioneer-photo" src="assets/george_boole.jpg" alt="George Boole">
            <div>
              <h4>George Boole (1815–1864)</h4>
              <p>Matemático inglés fundador del <strong>Álgebra Booleana (1854)</strong>. Toda cláusula <code>WHERE</code>, <code>HAVING</code> y <code>CHECK</code> evalúa compuertas lógicas <code>AND</code>, <code>OR</code> y <code>NOT</code>.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="sec grid-2">
        <div>
          <h3>⚙️ Lógica Trivaluada en SQL (3VL)</h3>
          <p>En SQL, <code>NULL</code> <strong>no es cero ni cadena vacía</strong>: significa <em>valor ausente o desconocido</em>. Cualquier comparación directa con <code>NULL</code> (incluso <code>NULL = NULL</code>) evalúa a <code>UNKNOWN</code>, y <code>WHERE</code> solo deja pasar filas donde la condición es estrictamente <code>TRUE</code>.</p>
        </div>
        <div>
          <table class="data-table">
            <thead><tr><th>A</th><th>B</th><th>A AND B</th><th>A OR B</th></tr></thead>
            <tbody>
              <tr><td>TRUE</td><td>TRUE</td><td><strong>TRUE</strong></td><td><strong>TRUE</strong></td></tr>
              <tr><td>TRUE</td><td>FALSE</td><td>FALSE</td><td><strong>TRUE</strong></td></tr>
              <tr><td>TRUE</td><td>NULL</td><td><em>UNKNOWN</em></td><td><strong>TRUE</strong></td></tr>
              <tr><td>FALSE</td><td>NULL</td><td>FALSE</td><td><em>UNKNOWN</em></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: La Trampa del NULL en VentasAnalitica360</h3>
        <pre class="sql">-- INCORRECTO: WHERE ClienteID = NULL siempre devuelve 0 filas
-- CORRECTO: Usar IS NULL para auditar ventas huérfanas
SELECT TOP 2 VentaID, ClienteID, ProductoID, EstatusEntrega
FROM dbo.Fact_Ventas
WHERE ClienteID IS NULL;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VentaID</th><th>ClienteID</th><th>ProductoID</th><th>EstatusEntrega</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>5181</td><td class="null-val">NULL</td><td>12</td><td>Entregado</td></tr>
              <tr><td class="rn">2</td><td>5182</td><td class="null-val">NULL</td><td>25</td><td>Entregado</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Con ANSI_NULLS ON (estándar), solo IS NULL detecta valores nulos.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (COALESCE vs ISNULL)</div>
          <p><code>ISNULL(col, 0)</code> es propietario de T-SQL (solo 2 argumentos); <code>COALESCE(a, b, 0)</code> es estándar ANSI y evalúa el primer valor no nulo de una lista.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Cuenta cuántas ventas en <code>Fact_Ventas</code> tienen <code>ClienteID IS NULL</code> o <code>ProductoID IS NULL</code> y calcula qué porcentaje representan del total de 5,200 ventas.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta Filtro de Entrevista</h4>
        <p><strong>P: ¿Qué devuelve <code>SELECT CASE WHEN NULL = NULL THEN 'Igual' ELSE 'Distinto' END</code>?</strong><br>
        <strong>R:</strong> Devuelve <code>'Distinto'</code>, porque <code>NULL = NULL</code> evalúa a <code>UNKNOWN</code> (no a <code>TRUE</code>) y cae en el bloque <code>ELSE</code>.</p>
      </div>
    `
  },
  // PÁGINA 6
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 1 • Álgebra Relacional • Intermedio • ⏱️ 4 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Álgebra Relacional Aplicada y Analogía LEGO 3D</h2>

      <div class="sec">
        <h3>📘 El ADN Matemático Detrás de cada Consulta</h3>
        <p>El <strong>Álgebra Relacional</strong> (definida por Codd) es un conjunto de operadores cerrados que toman una o dos relaciones (tablas) y producen una nueva relación como resultado. El <em>Algebrizer</em> de SQL Server traduce tu texto T-SQL a un árbol de estos operadores antes de optimizarlo.</p>
        <table class="data-table">
          <thead><tr><th>Símbolo</th><th>Operador Relacional</th><th>Efecto Lógico</th><th>Equivalente T-SQL</th></tr></thead>
          <tbody>
            <tr><td><strong>σ (Sigma)</strong></td><td>Selección</td><td>Filtra <strong>filas</strong> horizontalmente según predicado.</td><td><code>WHERE</code></td></tr>
            <tr><td><strong>π (Pi)</strong></td><td>Proyección</td><td>Elige <strong>columnas</strong> verticalmente.</td><td><code>SELECT col1, col2</code></td></tr>
            <tr><td><strong>⋈ (Bowtie)</strong></td><td>Reunión (Join)</td><td>Combina tuplas de dos tablas por llave común.</td><td><code>INNER / LEFT JOIN ... ON</code></td></tr>
            <tr><td><strong>∪ / ∩ / −</strong></td><td>Unión / Intersección / Dif.</td><td>Operaciones de conjuntos sobre resultados compatibles.</td><td><code>UNION / INTERSECT / EXCEPT</code></td></tr>
            <tr><td><strong>× (Cruz)</strong></td><td>Producto Cartesiano</td><td>Todas las combinaciones posibles de filas.</td><td><code>CROSS JOIN</code></td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>🧩 Visualización LEGO 3D: Encastre de Llaves (PK ⟷ FK)</h3>
        <div class="lego-board">
          <div class="lego-brick lego-blue">π (Proyección)<br><small>Nombre, Ciudad</small></div>
          <div class="lego-brick lego-green">σ (Selección)<br><small>Tipo = 'Enterprise'</small></div>
          <span class="flow-arrow">⋈</span>
          <div class="lego-brick lego-amber">PK = FK<br><small>ClienteID = 101</small></div>
          <div class="lego-brick lego-purple">Relación Resultante<br><small>Tabla Virtual</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Combinando π, σ y ⋈ en una Sola Consulta</h3>
        <pre class="sql">-- π(Nombre, Producto, Cantidad) ( σ(Ciudad='Santiago') (Dim_Clientes ⋈ Fact_Ventas ⋈ Dim_Productos) )
SELECT TOP 2 c.Nombre, p.Producto, v.Cantidad
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Clientes c  ON v.ClienteID  = c.ClienteID
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
WHERE c.Ciudad = 'Santiago';</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Nombre</th><th>Producto</th><th>Cantidad</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>José Rodríguez</td><td>Laptop Dell Latitude 5540</td><td>2</td></tr>
              <tr><td class="rn">2</td><td>Ana Martínez</td><td>Licencia SQL Server Standard 2022</td><td>1</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>El optimizador aplica σ (filtro) lo antes posible (Predicate Pushdown).</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Predicate Pushdown)</div>
          <p>El optimizador reescribe tu consulta aplicando <strong>σ (WHERE)</strong> antes que <strong>⋈ (JOIN)</strong> siempre que sea matemáticamente equivalente, reduciendo filas procesadas.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Escribe la consulta equivalente a <code>π(Producto, PrecioVenta)(σ(Categoria='Redes')(Dim_Productos))</code> y mide sus lecturas lógicas en SSMS.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué operador del Álgebra Relacional equivale a <code>SELECT *</code> sin <code>WHERE</code> y por qué es mala práctica en producción?</strong><br>
        <strong>R:</strong> Trae todas las columnas sin proyección (<strong>π</strong>), rompiendo <em>Covering Indexes</em>, transfiriendo bytes innecesarios por red y rompiendo apps si cambia el esquema.</p>
      </div>
    `
  },
  // PÁGINA 7
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 1 • Ecosistema Microsoft • Básico • ⏱️ 4 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Evolución de Microsoft SQL Server (1989–2025) y Ediciones</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/01_Arquitectura_Datos/imagen_02_arquitectura_sql_server.webp" alt="Arquitectura Interna de Microsoft SQL Server" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 02 • Arquitectura interna 3D de SQL Server: Relational Engine, Optimizer, Storage Engine, Buffer Pool y archivos MDF/LDF.</div>
      </div>

      <div class="sec">
        <h3>🏢 De OS/2 a la Nube Híbrida e Inteligencia Artificial</h3>
        <div class="grid-2">
          <div class="card card-blue" style="display:flex;align-items:center;gap:10px;">
            <img src="assets/sqlserver_plain.svg" alt="SQL Server Clásico" style="width:42px;height:42px;">
            <div>
              <div class="card-title">Era Clásica (1989–2014)</div>
              <p>SQL 1.0 (Sybase) → SQL 7.0 (motor propio) → <strong>SQL 2005</strong> (SSMS, CTE, <code>TRY/CATCH</code>, <code>ROW_NUMBER</code>) → <strong>SQL 2012</strong> (Always On, Columnstore).</p>
            </div>
          </div>
          <div class="card card-purple" style="display:flex;align-items:center;gap:10px;">
            <img src="assets/sqlserver_actual.svg" alt="SQL Server Actual" style="width:42px;height:42px;">
            <div>
              <div class="card-title">Era Moderna (2016–2025)</div>
              <p><strong>2016:</strong> Query Store, Always Encrypted, RLS, JSON. <strong>2017:</strong> Linux y Docker. <strong>2022/2025:</strong> Ledger (blockchain), Synapse Link y <strong>Vectores IA</strong>.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>📊 Comparativa Oficial de Ediciones SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Edición</th><th>Costo</th><th>RAM / BD Máx.</th><th>Uso Recomendado</th></tr></thead>
          <tbody>
            <tr><td><strong>Express</strong></td><td>Gratis</td><td>1.4 GB / 10 GB</td><td>Apps pequeñas, POS locales y producción ligera.</td></tr>
            <tr><td><strong>Developer</strong></td><td>Gratis</td><td>Ilimitado (No Prod)</td><td>Desarrollo y QA con <strong>100% funciones Enterprise</strong>.</td></tr>
            <tr><td><strong>Standard</strong></td><td>Licencia</td><td>128 GB / 524 PB</td><td>PyMEs y sistemas corporativos estándar.</td></tr>
            <tr><td><strong>Enterprise</strong></td><td>Licencia</td><td>SO Máx. / 524 PB</td><td>Banca, Always On completo, TDE, particionamiento masivo.</td></tr>
            <tr><td><strong>Azure SQL</strong></td><td>PaaS Nube</td><td>Elástico</td><td>Cero parches de SO, backups automáticos y escalado instantáneo.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Inspeccionar tu Instancia Activa</h3>
        <pre class="sql">SELECT @@SERVERNAME AS Servidor,
       SERVERPROPERTY('Edition') AS Edicion,
       SERVERPROPERTY('ProductMajorVersion') AS VersionMayor;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Servidor</th><th>Edicion</th><th>VersionMayor</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>LAPTOP-JPV\SQLEXPRESS</td><td>Express Edition (64-bit)</td><td>16</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>VersionMayor 16 = SQL Server 2022 | 15 = 2019 | 17 = 2025.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Developer Edition)</div>
          <p>Para estudiar, desarrollar y probar funciones Enterprise (TDE, Particionamiento, Columnstore) en tu PC, instala siempre <strong>SQL Server Developer Edition</strong>: es 100% gratis.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta <code>SELECT @@VERSION</code> en tu SSMS e identifica el nivel de <em>Cumulative Update (CU)</em> y el sistema operativo anfitrión.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuál es la diferencia legal y técnica entre SQL Server Express y SQL Server Developer?</strong><br>
        <strong>R:</strong> <strong>Express</strong> puede usarse en producción gratis (limitado a 10 GB/BD y 1.4 GB RAM); <strong>Developer</strong> tiene todas las funciones Enterprise sin límites, pero su licencia prohíbe uso en producción.</p>
      </div>
    `
  },
  // PÁGINA 8
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 1 • Motor de Consultas • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Orden Lógico de Ejecución vs. Orden de Escritura</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/04_SQL_Avanzado/imagen_16_anatomia_consulta_sql.webp" alt="Anatomía de una Consulta JOIN en SQL Server" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 16 • Anatomía de una consulta SQL con JOIN: función de cada cláusula (SELECT, FROM, JOIN, ON, WHERE, GROUP BY, ORDER BY).</div>
      </div>

      <div class="sec">
        <h3>📘 El Secreto Mejor Guardado de SQL</h3>
        <p>Aunque <strong>escribes</strong> <code>SELECT</code> en la primera línea, SQL Server <strong>nunca lo ejecuta primero</strong>. Comprender el orden lógico exacto elimina el 80% de los errores de alias, <code>WHERE</code> vs <code>HAVING</code> y funciones de ventana.</p>
        <div class="flow">
          <div class="flow-node blue">1. FROM / JOIN</div><span class="flow-arrow">→</span>
          <div class="flow-node green">2. WHERE</div><span class="flow-arrow">→</span>
          <div class="flow-node amber">3. GROUP BY</div><span class="flow-arrow">→</span>
          <div class="flow-node purple">4. HAVING</div><span class="flow-arrow">→</span>
          <div class="flow-node rose">5. SELECT</div><span class="flow-arrow">→</span>
          <div class="flow-node blue">6. DISTINCT</div><span class="flow-arrow">→</span>
          <div class="flow-node green">7. ORDER BY / TOP</div>
        </div>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Por qué un Alias de SELECT Falla en WHERE</h3>
        <p>Como el paso 2 (<code>WHERE</code>) se evalúa <strong>antes</strong> que el paso 5 (<code>SELECT</code>), cualquier alias creado en <code>SELECT</code> (ej. <code>AS Margen</code>) todavía <em>no existe</em> cuando se evalúa <code>WHERE</code>. Sin embargo, <strong>sí existe</strong> en el paso 7 (<code>ORDER BY</code>).</p>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Aplicando el Orden Lógico Correctamente</h3>
        <pre class="sql">SELECT TOP 3 p.Categoria, COUNT(v.VentaID) AS TotalVentas -- Paso 5 y 7
FROM dbo.Fact_Ventas v                                   -- Paso 1
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
WHERE v.EstatusEntrega = 'Entregado'                     -- Paso 2 (filtra filas)
GROUP BY p.Categoria                                     -- Paso 3 (agrupa)
HAVING COUNT(v.VentaID) > 400                            -- Paso 4 (filtra grupos)
ORDER BY TotalVentas DESC;                               -- Paso 7 (aquí SÍ funciona el alias)</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Categoria</th><th>TotalVentas</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Software</td><td>842</td></tr>
              <tr><td class="rn">2</td><td>Redes</td><td>618</td></tr>
              <tr><td class="rn">3</td><td>Computadoras</td><td>524</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Query executed successfully.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Filtrar Temprano)</div>
          <p>Siempre que puedas, pon tus filtros en <code>WHERE</code> y no en <code>HAVING</code>: filtrar antes de agrupar reduce drásticamente memoria y CPU.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Intenta usar <code>WHERE TotalVentas &gt; 400</code> en la consulta anterior, observa el error 207 de SQL Server y corrígelo usando <code>HAVING</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta Clásica de Entrevista</h4>
        <p><strong>P: ¿Por qué puedo usar un alias del <code>SELECT</code> en <code>ORDER BY</code> pero no en <code>WHERE</code> ni en <code>GROUP BY</code>?</strong><br>
        <strong>R:</strong> Por el orden lógico de procesamiento de consultas: <code>WHERE</code> y <code>GROUP BY</code> se evalúan antes de la fase <code>SELECT</code>, mientras que <code>ORDER BY</code> se evalúa después.</p>
      </div>
    `
  },
  // PÁGINA 9
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 1 • Laboratorio Real • Básico • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Anatomía del Laboratorio Real: VentasAnalitica360</h2>

      <div class="sec">
        <h3>🗂️ Diagrama de Base de Datos (ERD Estilo SSMS — VentasAnalitica360)</h3>
        <svg viewBox="0 0 620 215" width="100%" style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:6px;font-family:Inter,sans-serif;">
          <!-- Líneas de relación 1:N -->
          <line x1="168" y1="52" x2="232" y2="82" stroke="#1d4ed8" stroke-width="2"/>
          <line x1="168" y1="162" x2="232" y2="132" stroke="#1d4ed8" stroke-width="2"/>
          <line x1="452" y1="52" x2="388" y2="82" stroke="#1d4ed8" stroke-width="2"/>
          <line x1="452" y1="162" x2="388" y2="132" stroke="#1d4ed8" stroke-width="2"/>
          <!-- Self-Join en Dim_Vendedores -->
          <path d="M 595 36 C 615 36, 615 76, 595 76" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3,2"/>
          <text x="580" y="92" font-size="8" font-weight="700" fill="#7c3aed">SELF JOIN</text>
          <!-- Etiquetas 1 : ∞ -->
          <text x="176" y="49" font-size="9" font-weight="700" fill="#1e3a8a">1</text>
          <text x="218" y="79" font-size="11" font-weight="700" fill="#1e3a8a">∞</text>
          <text x="176" y="160" font-size="9" font-weight="700" fill="#1e3a8a">1</text>
          <text x="218" y="139" font-size="11" font-weight="700" fill="#1e3a8a">∞</text>
          <text x="438" y="49" font-size="9" font-weight="700" fill="#1e3a8a">1</text>
          <text x="394" y="79" font-size="11" font-weight="700" fill="#1e3a8a">∞</text>
          <text x="438" y="160" font-size="9" font-weight="700" fill="#1e3a8a">1</text>
          <text x="394" y="139" font-size="11" font-weight="700" fill="#1e3a8a">∞</text>

          <!-- Dim_Clientes -->
          <rect x="10" y="12" width="158" height="82" rx="6" fill="#fff" stroke="#2563eb" stroke-width="1.5"/>
          <rect x="10" y="12" width="158" height="20" rx="6" fill="#2563eb"/>
          <text x="89" y="25" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Dim_Clientes (2,000)</text>
          <text x="18" y="45" font-size="8.5" font-weight="700" fill="#b45309">🔑 ClienteID (PK)</text>
          <text x="18" y="59" font-size="8.5" fill="#1e293b">Nombre, TipoCliente</text>
          <text x="18" y="73" font-size="8.5" fill="#1e293b">CondicionPago, Ciudad</text>
          <text x="18" y="86" font-size="7.5" fill="#dc2626">5% sin compras (IDs 1901-2000)</text>

          <!-- Dim_Productos -->
          <rect x="10" y="122" width="158" height="82" rx="6" fill="#fff" stroke="#059669" stroke-width="1.5"/>
          <rect x="10" y="122" width="158" height="20" rx="6" fill="#059669"/>
          <text x="89" y="135" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Dim_Productos (50)</text>
          <text x="18" y="155" font-size="8.5" font-weight="700" fill="#b45309">🔑 ProductoID (PK)</text>
          <text x="18" y="169" font-size="8.5" fill="#1e293b">Producto, Categoria</text>
          <text x="18" y="183" font-size="8.5" fill="#1e293b">PrecioCompra, Venta, Stock</text>
          <text x="18" y="196" font-size="7.5" fill="#dc2626">IDs 46-50 sin ventas</text>

          <!-- Fact_Ventas (Centro) -->
          <rect x="232" y="44" width="156" height="128" rx="7" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
          <rect x="232" y="44" width="156" height="22" rx="7" fill="#d97706"/>
          <text x="310" y="59" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">Fact_Ventas (5,200)</text>
          <text x="240" y="79" font-size="8.5" font-weight="700" fill="#b45309">🔑 VentaID (PK)</text>
          <text x="240" y="93" font-size="8.5" fill="#1d4ed8">🔗 ClienteID (FK, NULL)</text>
          <text x="240" y="107" font-size="8.5" fill="#1d4ed8">🔗 ProductoID (FK, NULL)</text>
          <text x="240" y="121" font-size="8.5" fill="#1d4ed8">🔗 VendedorID (FK)</text>
          <text x="240" y="135" font-size="8.5" fill="#1d4ed8">🔗 FechaID (FK)</text>
          <text x="240" y="149" font-size="8.5" fill="#1e293b">Cantidad, Descuento</text>
          <text x="240" y="163" font-size="8.5" fill="#1e293b">MetodoPago, EstatusEntrega</text>

          <!-- Dim_Vendedores -->
          <rect x="452" y="12" width="143" height="82" rx="6" fill="#fff" stroke="#7c3aed" stroke-width="1.5"/>
          <rect x="452" y="12" width="143" height="20" rx="6" fill="#7c3aed"/>
          <text x="523" y="25" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Dim_Vendedores (20)</text>
          <text x="460" y="45" font-size="8.5" font-weight="700" fill="#b45309">🔑 VendedorID (PK)</text>
          <text x="460" y="59" font-size="8.5" fill="#1e293b">Vendedor, Zona</text>
          <text x="460" y="73" font-size="8.5" fill="#7c3aed">🔗 SupervisorID (FK)</text>
          <text x="460" y="86" font-size="7.5" fill="#6d28d9">Jerarquía 3 niveles</text>

          <!-- Dim_Tiempo -->
          <rect x="452" y="122" width="143" height="82" rx="6" fill="#fff" stroke="#0284c7" stroke-width="1.5"/>
          <rect x="452" y="122" width="143" height="20" rx="6" fill="#0284c7"/>
          <text x="523" y="135" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Dim_Tiempo (1,096)</text>
          <text x="460" y="155" font-size="8.5" font-weight="700" fill="#b45309">🔑 FechaID (PK)</text>
          <text x="460" y="169" font-size="8.5" fill="#1e293b">Fecha, NumMes, Mes</text>
          <text x="460" y="183" font-size="8.5" fill="#1e293b">Trimestre, Anio</text>
          <text x="460" y="196" font-size="7.5" fill="#0369a1">Calendario 2024–2026</text>
        </svg>
      </div>

      <div class="sec">
        <h3>🏭 Modelo Estrella de 5 Tablas Orientado a la Industria</h3>
        <p>A lo largo de las 100 páginas de este tratado utilizaremos <strong><code>VentasAnalitica360</code></strong>: una base de datos de comercio tecnológico B2B/B2C con <strong>5,200 transacciones reales (2024–2026)</strong>, diseñada intencionalmente con <strong>anomalías controladas</strong> (5% clientes sin compras, productos 46–50 sin ventas, <code>NULL</code> en FKs y jerarquía de 20 vendedores) para dominar auditoría, JOINs y BI.</p>
      </div>

      <div class="sec">
        <h3>💻 Verificación de Volúmenes del Modelo (T-SQL)</h3>
        <pre class="sql">SELECT 'Dim_Clientes' AS Tabla, COUNT(*) AS Registros FROM dbo.Dim_Clientes
UNION ALL SELECT 'Dim_Productos', COUNT(*) FROM dbo.Dim_Productos
UNION ALL SELECT 'Dim_Vendedores', COUNT(*) FROM dbo.Dim_Vendedores
UNION ALL SELECT 'Fact_Ventas', COUNT(*) FROM dbo.Fact_Ventas;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Tabla</th><th>Registros</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Dim_Clientes</td><td>2000</td></tr>
              <tr><td class="rn">2</td><td>Dim_Productos</td><td>50</td></tr>
              <tr><td class="rn">3</td><td>Dim_Vendedores</td><td>20</td></tr>
              <tr><td class="rn">4</td><td>Fact_Ventas</td><td>5200</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Modelo listo para pruebas de rendimiento, JOINs y Power BI.</span><span>4 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Auditoría Real)</div>
          <p>Las anomalías de <code>VentasAnalitica360</code> (5% clientes sin compras, productos 46–50 sin ventas, <code>NULL</code> en FKs) replican exactamente los bugs que encontrarás en empresas reales.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta la consulta de conteo y agrégale <code>Dim_Tiempo</code> con otro <code>UNION ALL</code> para verificar los 1,096 días del calendario 2024–2026.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué <code>Fact_Ventas</code> solo guarda IDs (llaves foráneas) y métricas numéricas en lugar de repetir el nombre del cliente y producto?</strong><br>
        <strong>R:</strong> Porque en un Esquema Estrella la tabla de hechos debe ser estrecha (pocos bytes por fila) para caber en RAM y acelerar agregaciones masivas.</p>
      </div>
    `
  },
  {
    isFullPlate: true,
    volMeta: "Vol. 1 • Laboratorio VentasAnalitica360 • Modelo Estrella",
    html: `
      <div class="full-plate-page">
        <img src="coleccion_arte_30/02_Modelo_VentasAnalitica360/imagen_04_modelo_estrella_ventas.webp" alt="Arquitectura dimensional de VentasAnalitica360 — Modelo Estrella de 5 Tablas" class="full-plate-img">
      </div>
    `
  },
  // PÁGINA 10
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 1 • Entorno de Práctica • Básico • ⏱️ 3 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Guía de Estudio y Descarga del Script Oficial (QR)</h2>

      <div class="sec">
        <div class="qr-box">
          <img src="assets/qr_ventas360.png" alt="Código QR Script VentasAnalitica360">
          <div>
            <div class="card-title">📲 Escanea el Código QR o Abre GitHub</div>
            <p style="font-size:0.78rem;margin-bottom:4px;">Descarga el script oficial <code>VentasAnalitica360_Masterclass_Joins-v2.sql</code>, ejecútalo en SSMS y practica en vivo cada una de las 100 páginas de este libro:</p>
            <a href="https://github.com/JUANCITOPENA/Libro_SQL_Entrevistas_ES/blob/main/scripts/VentasAnalitica360_Masterclass_Joins-v2.sql" target="_blank">https://github.com/JUANCITOPENA/Libro_SQL_Entrevistas_ES/blob/main/scripts/VentasAnalitica360_Masterclass_Joins-v2.sql</a>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>🧭 Método de Estudio en 4 Pasos para Dominar este Tratado</h3>
        <div class="grid-2">
          <div class="card card-blue">
            <div class="card-title">1. Lee la Teoría y "Bajo el Capó"</div>
            <p>Entiende primero el <em>por qué</em> matemático y cómo reacciona el motor de SQL Server antes de memorizar sintaxis.</p>
          </div>
          <div class="card card-green">
            <div class="card-title">2. Ejecuta en SSMS con Ctrl + M</div>
            <p>Activa el <strong>Plan de Ejecución Real (Ctrl+M)</strong> y <code>SET STATISTICS IO ON</code> en cada consulta para ver lecturas lógicas reales.</p>
          </div>
          <div class="card card-amber">
            <div class="card-title">3. Modifica los Escenarios</div>
            <p>Rompe las consultas a propósito: quita un índice, cambia <code>LEFT</code> por <code>INNER</code>, prueba con <code>NULL</code> y observa la grilla <code>Results</code>.</p>
          </div>
          <div class="card card-purple">
            <div class="card-title">4. Responde las Cajas de Entrevista</div>
            <p>Explica en voz alta cada pregunta de entrevista al final de cada página: si puedes enseñarlo claro, dominas el tema.</p>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Comando de Activación de Telemetría en SSMS</h3>
        <pre class="sql">-- Ejecuta esto al inicio de tus sesiones de práctica para medir rendimiento real
USE VentasAnalitica360;
SET STATISTICS IO ON;
SET STATISTICS TIME ON;
SELECT COUNT(*) AS TotalFacturas FROM dbo.Fact_Ventas;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span>Results</span><span class="ssms-tab-active">Messages (Telemetría Real)</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Métrica de Rendimiento SSMS</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Table 'Fact_Ventas'. Scan count 1, <strong>logical reads 38</strong>, physical reads 0.</td></tr>
              <tr><td class="rn">2</td><td>SQL Server Execution Times: CPU time = 0 ms, elapsed time = 2 ms.</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Logical reads es la métrica #1 para saber si tu consulta es rápida o lenta.</span><span>2 msgs</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Ctrl + M)</div>
          <p>Acostúmbrate a presionar <strong>Ctrl + M</strong> antes de ejecutar consultas en SSMS: verás el <em>Actual Execution Plan</em> y detectarás <em>Table Scans</em> al instante.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Descarga el script desde el QR, ejecútalo en tu SSMS y comprueba cuántas <code>logical reads</code> toma consultar <code>Fact_Ventas</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué métrica de <code>SET STATISTICS IO ON</code> es más confiable para medir mejoras de optimización: <em>elapsed time</em> o <em>logical reads</em>?</strong><br>
        <strong>R:</strong> <strong><code>logical reads</code></strong> (páginas de 8 KB leídas de RAM), porque el tiempo transcurrido varía según la carga de red o CPU, mientras que las lecturas lógicas son deterministas.</p>
      </div>
    `
  }
];

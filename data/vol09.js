// VOLUMEN 9: ARQUITECTURA INTERNA, ÍNDICES Y OPTIMIZACIÓN (Páginas 81 a 90 de 100)
window.SQL_VOL09 = [
  // PÁGINA 81
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 9 • Motor Interno • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Ciclo de Vida de una Consulta (Parser, Algebrizer, Optimizer y Buffer)</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/05_Rendimiento_y_Analisis/imagen_22_flujo_ejecucion.webp" alt="Flujo de Ejecución de una Consulta T-SQL en SQL Server" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 22 • Flujo de ejecución de una consulta T-SQL: Procesamiento Lógico (Relational Engine) vs. Trabajo Físico (Storage Engine).</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Del Texto T-SQL al Dato en Memoria</h3>
        <p>Cada sentencia <code>SELECT</code> que envías a SQL Server atraviesa dos grandes motores: el <strong>Relational Engine</strong> (que valida la sintaxis, resuelve nombres de objetos en el catálogo, verifica el <em>Plan Cache</em> y genera el plan físico de menor costo estimado) y el <strong>Storage Engine</strong> (que coordina bloqueos, transacciones y lectura de páginas de 8 KB desde el <em>Buffer Pool</em> o disco).</p>
        <div class="flow">
          <div class="flow-node blue">1. Parser<br><small>Sintaxis y Parse Tree</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">2. Algebrizer<br><small>Resuelve Tablas/Tipos</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">3. Query Optimizer<br><small>Plan Cache / Costos</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">4. Buffer Manager<br><small>RAM (8 KB) o Disco</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>⚙️ Inspección de Cache y Lecturas Lógicas vs. Físicas</h3>
        <p>El <strong>Plan Cache</strong> evita recompilar consultas idénticas reutilizando el árbol de ejecución. Por su parte, <code>SET STATISTICS IO ON</code> revela si los datos vinieron de RAM (<em>logical reads</em>) o tuvieron que traerse desde el SSD/HDD (<em>physical reads</em>).</p>
        <pre class="sql">SET STATISTICS IO ON;
SELECT TOP 3 c.Nombre, SUM(v.Cantidad * p.PrecioVenta) AS Total
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Clientes c  ON v.ClienteID  = c.ClienteID
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
GROUP BY c.Nombre ORDER BY Total DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span>Results</span><span class="ssms-tab-active">Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Tabla</th><th>Scan Count</th><th>Logical Reads (RAM)</th><th>Physical Reads (Disco)</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Fact_Ventas</td><td>1</td><td>142</td><td>0</td></tr>
              <tr><td class="rn">2</td><td>Dim_Clientes</td><td>1</td><td>28</td><td>0</td></tr>
              <tr><td class="rn">3</td><td>Dim_Productos</td><td>1</td><td>12</td><td>0</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Buffer Pool Hit Ratio: 100% (cero lecturas físicas en disco).</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Mide I/O, No Solo Segundos)</div>
          <p>El tiempo en segundos varía por carga de red o caché fría. Optimiza siempre buscando reducir los <strong>Logical Reads</strong> (páginas de 8 KB leídas).</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta <code>SET STATISTICS IO, TIME ON</code> en SSMS sobre <code>Fact_Ventas</code> y consulta <code>sys.dm_exec_cached_plans</code> para ver los planes en caché.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué ocurre si el Query Optimizer no encuentra un plan viable en el Plan Cache y cuánto tiempo optimiza?</strong><br>
        <strong>R:</strong> Compila un plan nuevo evaluando estadísticas e índices por fases (0, 1 y 2). No busca el plan matemáticamente perfecto infinito, sino un plan <em>"suficientemente bueno"</em> antes de agotar su presupuesto de tiempo de optimización.</p>
      </div>
    `
  },
  // PÁGINA 82
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 9 • Storage Engine • Avanzado • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Estructura Física de Datos: Páginas 8 KB, Extents, Heaps y Forwarding Pointers</h2>

      <div class="sec">
        <h3>📘 Definición Formal: La Unidad Mínima de Almacenamiento</h3>
        <p>SQL Server almacena los datos en archivos <code>.mdf/.ndf</code> divididos lógicamente en <strong>Páginas de 8 KB</strong> (8,192 bytes: 96 bytes de cabecera + ~8,060 bytes útiles de filas + <em>Slot Array</em> de 2 bytes por fila al final). Ocho páginas contiguas forman un <strong>Extent de 64 KB</strong>, que puede ser <em>Uniforme</em> (de un solo objeto) o <em>Mixto</em> (compartido entre objetos pequeños; desde SQL 2016 los user DBs usan uniformes por defecto).</p>
        <table class="data-table">
          <thead><tr><th>Concepto Físico</th><th>Tamaño / Regla</th><th>Impacto en Rendimiento</th></tr></thead>
          <tbody>
            <tr><td><strong>Data Page (Tipo 1)</strong></td><td>8 KB (máx. 8,060 bytes por fila in-row)</td><td>Si una fila crece y no cabe, ocurre <em>Page Split</em> o <em>Row-Overflow</em>.</td></tr>
            <tr><td><strong>Extent Uniforme</strong></td><td>8 páginas = 64 KB de una sola tabla</td><td>Reduce contención de asignación en <code>SGAM</code>.</td></tr>
            <tr><td><strong>Heap (Tabla sin Clustered Index)</strong></td><td>Filas sin orden físico garantizado</td><td>Inserts rápidos al final, pero lecturas exigen <em>Table Scan</em> completo.</td></tr>
            <tr><td><strong>Forwarding Pointer</strong></td><td>Puntero dejado en Heap tras un <code>UPDATE</code></td><td>Obliga doble salto de I/O extra al leer filas que crecieron de tamaño.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Inspección Física de Páginas en VentasAnalitica360</h3>
        <pre class="sql">SELECT OBJECT_NAME(object_id) AS Tabla, index_type_desc, page_count,
       record_count, forwarded_record_count
FROM sys.dm_db_index_physical_stats(DB_ID(), OBJECT_ID('dbo.Fact_Ventas'), NULL, NULL, 'DETAILED')
WHERE index_level = 0;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Tabla</th><th>index_type_desc</th><th>page_count</th><th>record_count</th><th>forwarded_record_count</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Fact_Ventas</td><td>CLUSTERED INDEX</td><td>142</td><td>5200</td><td>0</td></tr>
              <tr><td class="rn">2</td><td>Staging_Carga</td><td>HEAP</td><td>38</td><td>1950</td><td>47</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Un Clustered Index elimina Forwarding Pointers para siempre.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Adiós a los Heaps en Producción)</div>
          <p>Usa Heaps solo en tablas temporales de carga masiva (<em>Staging ETL</em>). Toda tabla permanente debe tener un <strong>Clustered Index</strong> para evitar <em>Forwarding Pointers</em> y desperdicio de espacio.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Consulta <code>sys.dm_db_database_page_allocations</code> sobre <code>dbo.Dim_Productos</code> para listar el <code>allocated_page_page_id</code> de sus primeras 5 páginas.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué es un Forwarding Pointer y cómo se elimina en SQL Server?</strong><br>
        <strong>R:</strong> Ocurre en un <em>Heap</em> cuando un <code>UPDATE</code> expande una columna <code>VARCHAR</code> y la fila ya no cabe en su página; SQL Server la mueve a otra página dejando un puntero en la original. Se elimina con <code>ALTER TABLE ... REBUILD</code> o creando un <code>CLUSTERED INDEX</code>.</p>
      </div>
    `
  },
  // PÁGINA 83
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 9 • Estructuras de Índices • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Índices Clustered y Estructura B+Tree (Root, Intermediate, Leaf)</h2>

      <div class="sec">
        <h3>📘 Definición Formal: La Tabla ES el Índice</h3>
        <p>Un <strong>Clustered Index</strong> define el orden físico lógico de almacenamiento de todas las filas de una tabla dentro de un árbol balanceado <strong>B+Tree</strong>: solo puede existir <strong>uno por tabla</strong>. En el nivel raíz (<em>Root</em>) e intermedios solo viven claves navegables y punteros de página; en el nivel hoja (<em>Leaf Level</em>) residen las <strong>páginas de datos completas</strong> ordenadas y enlazadas doblemente.</p>
        <img src="assets/btree_joins_motor.jpg" style="width:100%;max-height:145px;object-fit:contain;border-radius:6px;border:1px solid #cbd5e1;" onerror="this.style.display='none'">
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Clave Clustered Óptima en Fact_Ventas</h3>
        <pre class="sql">-- Clave Clustered ideal: Única, Estrecha (4-8 bytes), Estática y Creciente
SELECT VentaID, FechaID, ClienteID, Cantidad
FROM dbo.Fact_Ventas
WHERE VentaID BETWEEN 1000 AND 1002;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VentaID</th><th>FechaID</th><th>ClienteID</th><th>Cantidad</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1000</td><td>20250412</td><td>142</td><td>3</td></tr>
              <tr><td class="rn">2</td><td>1001</td><td>20250412</td><td>89</td><td>1</td></tr>
              <tr><td class="rn">3</td><td>1002</td><td>20250412</td><td>310</td><td>5</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Clustered Index Seek: solo 3 lecturas lógicas (Root → Intermediate → Leaf).</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Las 4 Reglas del Clustered Key)</div>
          <p>Elige siempre una llave <strong>Única, Estrecha, Estática y Creciente</strong> (ej. <code>INT IDENTITY</code>). Usar un <code>GUID</code> aleatorio (<code>NEWID()</code>) provoca <em>Page Splits</em> masivos al insertar en medio del árbol.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Verifica la profundidad (<code>index_depth</code>) de los índices de <code>Fact_Ventas</code> usando <code>sys.dm_db_index_physical_stats</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué una tabla solo puede tener un Clustered Index y en qué se diferencia de la Primary Key?</strong><br>
        <strong>R:</strong> Porque los datos físicos solo pueden ordenarse de una sola manera en el nivel hoja. Una <code>PRIMARY KEY</code> es una restricción lógica de unicidad (que por defecto crea un Clustered Index si no existe otro, pero puede ser <code>NONCLUSTERED</code>).</p>
      </div>
    `
  },
  // PÁGINA 84
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 9 • Índices Secundarios • Avanzado • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Índices Non-Clustered: RID vs. Clustered Key y Costo en Escrituras</h2>

      <div class="sec">
        <h3>📘 Definición Formal: El Índice del Libro</h3>
        <p>Un <strong>Non-Clustered Index</strong> es una estructura B+Tree separada de la tabla base que ordena únicamente las columnas clave indexadas (hasta 999 por tabla en SQL Server). Su nivel hoja NO contiene la fila completa, sino un localizador hacia ella: si la tabla tiene Clustered Index guarda la <strong>Clustered Key</strong>; si es un Heap guarda el <strong>RID</strong> (<em>Row Identifier</em> = FileID:PageID:Slot).</p>
        <table class="data-table">
          <thead><tr><th>Aspecto</th><th>Clustered Index</th><th>Non-Clustered Index</th></tr></thead>
          <tbody>
            <tr><td><strong>Cantidad por tabla</strong></td><td>Máximo <strong>1</strong></td><td>Hasta <strong>999</strong></td></tr>
            <tr><td><strong>Nivel Hoja (Leaf)</strong></td><td>Contiene todas las columnas de la fila</td><td>Solo clave indexada + <code>Clustered Key</code> o <code>RID</code></td></tr>
            <tr><td><strong>Impacto en DML</strong></td><td>Ordena inserción física</td><td>Cada <code>INSERT/UPDATE/DELETE</code> actualiza todos los índices</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Creando Índice Non-Clustered en Dim_Clientes</h3>
        <pre class="sql">-- Acelerar búsquedas por Ciudad y TipoCliente sin alterar el orden físico por ClienteID
CREATE NONCLUSTERED INDEX IX_DimClientes_Ciudad_Tipo
ON dbo.Dim_Clientes (Ciudad, TipoCliente);

SELECT ClienteID, Ciudad, TipoCliente
FROM dbo.Dim_Clientes WHERE Ciudad = 'Santiago';</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteID</th><th>Ciudad</th><th>TipoCliente</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>18</td><td>Santiago</td><td>Corporativo</td></tr>
              <tr><td class="rn">2</td><td>64</td><td>Santiago</td><td>PyME</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Nota: ClienteID viene gratis en el leaf level porque es la Clustered Key.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Cuidado con el Over-Indexing)</div>
          <p>En tablas OLTP con muchas escrituras, crear 15 índices Non-Clustered vuelve lentísimos los <code>INSERT/UPDATE/DELETE</code> y multiplica el tamaño del Transaction Log.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Lista todos los índices de <code>Fact_Ventas</code> consultando <code>sys.indexes</code> y verifica cuáles son <code>CLUSTERED</code> vs. <code>NONCLUSTERED</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué una Clustered Key ancha (ej. VARCHAR(200)) encarece todos los Non-Clustered Indexes de esa tabla?</strong><br>
        <strong>R:</strong> Porque SQL Server copia el valor de la Clustered Key dentro del nivel hoja de <strong>cada</strong> Non-Clustered Index como puntero de fila, disparando el consumo de disco y Buffer Pool.</p>
      </div>
    `
  },
  // PÁGINA 85
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 9 • Operadores de Acceso • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Index Seek vs. Scan, Key Lookup y Covering Index (INCLUDE)</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/05_Rendimiento_y_Analisis/imagen_23_indices.webp" alt="Índices en SQL Server: Table Scan vs. Index Seek (B-Tree)" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 23 • Table Scan (recorrido completo secuencial) vs. Index Seek sobre estructura jerárquica B-Tree.</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Navegar vs. Recorrer</h3>
        <p>Un <strong>Index Seek</strong> desciende directamente por el B+Tree desde la raíz hasta el rango exacto de filas (O(log N)), mientras que un <strong>Index/Table Scan</strong> lee secuencialmente todas las páginas del nivel hoja (O(N)). Cuando un índice Non-Clustered localiza las filas pero le falta una columna del <code>SELECT</code>, SQL Server ejecuta un costoso <strong>Key Lookup</strong> hacia el Clustered Index por cada fila; la solución definitiva es un <strong>Covering Index</strong> con <code>INCLUDE</code>.</p>
        <div class="flow">
          <div class="flow-node blue">Index Seek<br><small>Halla 50 filas por Ciudad</small></div><span class="flow-arrow">+</span>
          <div class="flow-node rose">Key Lookup (50x)<br><small>Va al Clustered por Email</small></div><span class="flow-arrow">⇒</span>
          <div class="flow-node green">INCLUDE (Nombre, Email)<br><small>0 Lookups · 100% Cubierto</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Eliminando Key Lookup con Covering Index</h3>
        <pre class="sql">-- Antes: Seek en Ciudad + Key Lookup por cada fila para leer Nombre y CondicionPago
-- Después: Covering Index guarda Nombre y CondicionPago en el nivel hoja (sin ordenarlas)
CREATE NONCLUSTERED INDEX IX_Clientes_Ciudad_Cover
ON dbo.Dim_Clientes (Ciudad)
INCLUDE (Nombre, CondicionPago);

SELECT Nombre, CondicionPago FROM dbo.Dim_Clientes WHERE Ciudad = 'Santo Domingo';</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Nombre</th><th>CondicionPago</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Grupo Ramos Corporativo</td><td>Crédito 30 días</td></tr>
              <tr><td class="rn">2</td><td>Distribuidora Nacional</td><td>Contado</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Execution Plan: 100% Index Seek (NonClustered) • Key Lookup eliminado.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Clave vs. INCLUDE)</div>
          <p>Pon en la clave <code>(Col1, Col2)</code> solo columnas usadas en <code>WHERE / JOIN / ORDER BY</code>. Pon en <code>INCLUDE</code> las columnas que solo se proyectan en el <code>SELECT</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Crea un Covering Index en <code>Fact_Ventas</code> sobre <code>(EstatusEntrega)</code> incluyendo <code>(ClienteID, Cantidad)</code> y compara los <em>Logical Reads</em>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Es siempre malo un Index Scan frente a un Index Seek?</strong><br>
        <strong>R:</strong> No. Si tu consulta necesita leer más del ~15–25% de la tabla o la tabla cabe en 2 páginas, un <em>Scan</em> secuencial es mucho más rápido que miles de lecturas aleatorias de <em>Seek + Key Lookup</em>.</p>
      </div>
    `
  },
  // PÁGINA 86
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 9 • Índices Modernos • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Índices Especializados: Filtrados, Columnas Calculadas y Columnstore</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Ingeniería de Índices para Cada Carga</h3>
        <p>Más allá del B+Tree tradicional, SQL Server ofrece índices de alta precisión: los <strong>Filtered Indexes</strong> indexan solo un subconjunto de filas mediante <code>WHERE</code>; los índices sobre <strong>Columnas Calculadas <code>PERSISTED</code></strong> materializan expresiones costosas; y los <strong>Columnstore Indexes</strong> almacenan datos por columnas comprimidas (hasta 10x), habilitando procesamiento vectorizado en bloques de 900 filas llamado <strong>Batch Mode</strong>.</p>
        <table class="data-table">
          <thead><tr><th>Tipo de Índice</th><th>Mecánica Clave</th><th>Caso de Uso Ideal</th></tr></thead>
          <tbody>
            <tr><td><strong>Filtered Index</strong></td><td><code>CREATE INDEX ... WHERE Condicion</code></td><td>90% Entregado vs. 5% Cancelado: indexar solo <code>EstatusEntrega &lt;&gt; 'Entregado'</code>.</td></tr>
            <tr><td><strong>Computed Column</strong></td><td>Expresión marcada <code>PERSISTED</code></td><td>Indexar <code>(PrecioVenta - PrecioCompra)</code> sin recalcular al leer.</td></tr>
            <tr><td><strong>Columnstore (CCI/NCCI)</strong></td><td>Segmentos comprimidos + <em>Batch Mode</em></td><td>Tablas <code>Fact_Ventas</code> millonarias con <code>SUM, AVG, COUNT</code> en OLAP/BI.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Filtered Index + Columnstore Analítico</h3>
        <pre class="sql">-- 1. Índice Filtrado ultraligero solo para órdenes problemáticas (10% de Fact_Ventas)
CREATE NONCLUSTERED INDEX IX_FactVentas_Incidencias
ON dbo.Fact_Ventas (FechaID, ProductoID) INCLUDE (Cantidad)
WHERE EstatusEntrega IN ('Cancelado', 'Devuelto', 'Producto Averiado');

-- 2. Índice Columnstore Non-Clustered para acelerar reportes Power BI en Batch Mode
CREATE NONCLUSTERED COLUMNSTORE INDEX NCCI_FactVentas_Analitica
ON dbo.Fact_Ventas (FechaID, ClienteID, ProductoID, Cantidad, Descuento);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Indice</th><th>Tipo</th><th>Tamano_KB</th><th>ModoEjecucion</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>IX_FactVentas_Incidencias</td><td>NONCLUSTERED FILTERED</td><td>24</td><td>Row Mode</td></tr>
              <tr><td class="rn">2</td><td>NCCI_FactVentas_Analitica</td><td>NONCLUSTERED COLUMNSTORE</td><td>64</td><td>Batch Mode ⚡</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Compresión columnar + eliminación de segmentos aceleran agregaciones hasta 10x–100x.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Batch Mode on Rowstore)</div>
          <p>En SQL Server 2019+ Enterprise/Developer (Compatibility Level 150+), el motor activa <em>Batch Mode</em> incluso sin Columnstore cuando detecta agregaciones analíticas grandes.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Crea un índice filtrado en <code>Dim_Productos</code> solo para productos con <code>Stock &lt;= 10</code> (alerta de reposición) y consulta esos ítems.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué un Filtered Index puede NO ser utilizado si la consulta usa parámetros locales en lugar de literales?</strong><br>
        <strong>R:</strong> Porque en tiempo de compilación el optimizador no conoce el valor de la variable local (a menos que coincida exactamente con el predicado del filtro o uses <code>OPTION (RECOMPILE)</code>) y no puede garantizar que las filas buscadas estén dentro del filtro.</p>
      </div>
    `
  },
  // PÁGINA 87
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 9 • Algoritmos del Optimizador • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Algoritmos Físicos de JOIN: Nested Loops, Merge Join y Hash Match</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Cómo SQL Server Une Tablas Físicamente</h3>
        <p>Aunque tú escribas lógicamente <code>INNER JOIN</code>, el Query Optimizer elige uno de tres operadores físicos según el tamaño estimado de las entradas, los índices existentes y el orden de los datos:</p>
        <table class="data-table">
          <thead><tr><th>Operador Físico</th><th>Complejidad</th><th>Requisito / Fortaleza</th><th>Cuándo Lo Elige el Motor</th></tr></thead>
          <tbody>
            <tr><td><strong>Nested Loops</strong></td><td>O(N × log M)</td><td>Tabla externa pequeña + índice en interna</td><td>OLTP: 15 clientes buscando sus facturas por índice.</td></tr>
            <tr><td><strong>Merge Join</strong></td><td>O(N + M)</td><td>Ambas entradas <strong>pre-ordenadas</strong> por clave</td><td>Dos tablas medianas/grandes con índice en clave de JOIN.</td></tr>
            <tr><td><strong>Hash Match</strong></td><td>O(N + M)</td><td>Construye tabla Hash en RAM/<code>tempdb</code></td><td>Grandes tablas <strong>sin índices</strong> ni orden previo (OLAP).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Forzando y Observando Algoritmos en VentasAnalitica360</h3>
        <pre class="sql">-- Consulta analítica OLAP: SQL Server suele elegir Hash Match para unir toda Fact_Ventas
SELECT c.TipoCliente, SUM(v.Cantidad) AS TotalUnidades
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Clientes c ON v.ClienteID = c.ClienteID
GROUP BY c.TipoCliente
OPTION (HASH JOIN); -- Solo para pruebas didácticas en laboratorio</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>TipoCliente</th><th>TotalUnidades</th><th>OperadorPlan</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Corporativo</td><td>8420</td><td>Hash Match (Inner Join)</td></tr>
              <tr><td class="rn">2</td><td>PyME</td><td>4310</td><td>Hash Match (Inner Join)</td></tr>
              <tr><td class="rn">3</td><td>Individual</td><td>2847</td><td>Hash Match (Inner Join)</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Si falta Memory Grant en Hash Match, ocurre Spill a TempDB (triángulo amarillo).</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Jamás Dejes Hints de JOIN Fijos)</div>
          <p>Nunca dejes <code>OPTION (HASH/LOOP/MERGE JOIN)</code> en producción sin razón extrema: bloqueas la capacidad del optimizador de adaptarse cuando crecen los datos.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Activa <em>Include Actual Execution Plan (Ctrl+M)</em> en SSMS y compara el plan de filtrar 1 solo cliente vs. agrupar los 5,200 registros de <code>Fact_Ventas</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué significa una advertencia de "Spill to TempDB" en un operador Hash Match o Sort?</strong><br>
        <strong>R:</strong> Que las estadísticas subestimaron el tamaño de las filas y el <em>Memory Grant</em> asignado en RAM fue insuficiente, obligando a SQL Server a volcar datos temporales al disco en <code>tempdb</code> y degradando severamente la velocidad.</p>
      </div>
    `
  },
  // PÁGINA 88
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 9 • Cardinality Estimation • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Estadísticas del Optimizador: Histograma 200 Pasos y Vector de Densidad</h2>

      <div class="sec">
        <h3>📘 Definición Formal: El Mapa Mental del Optimizador</h3>
        <p>Para decidir entre un <em>Index Seek</em> o un <em>Scan</em>, o cuánta RAM reservar, el Query Optimizer no lee la tabla: consulta objetos binarios llamados <strong>Estadísticas</strong>. Cada estadística tiene tres piezas: el <strong>Header</strong> (fecha de actualización y filas muestreadas), el <strong>Density Vector</strong> (selectividad promedio <code>1 / valores distintos</code>) y un <strong>Histograma de hasta 200 pasos</strong> que describe la distribución real de la primera columna.</p>
        <div class="flow">
          <div class="flow-node blue">Header<br><small>Última actualización + Rows</small></div><span class="flow-arrow">+</span>
          <div class="flow-node purple">Density Vector<br><small>Para GROUP BY / Parámetros</small></div><span class="flow-arrow">+</span>
          <div class="flow-node green">Histograma (≤ 200 Steps)<br><small>EQ_ROWS / RANGE_ROWS</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Leyendo el Histograma con DBCC SHOW_STATISTICS</h3>
        <pre class="sql">-- Inspeccionar las estadísticas del índice sobre EstatusEntrega o ClienteID
DBCC SHOW_STATISTICS ('dbo.Dim_Clientes', 'IX_DimClientes_Ciudad_Tipo')
WITH HISTOGRAM;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>RANGE_HI_KEY</th><th>RANGE_ROWS</th><th>EQ_ROWS</th><th>DISTINCT_RANGE_ROWS</th><th>AVG_RANGE_ROWS</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>La Vega</td><td>0</td><td>140</td><td>0</td><td>1</td></tr>
              <tr><td class="rn">2</td><td>Santiago</td><td>110</td><td>480</td><td>2</td><td>55</td></tr>
              <tr><td class="rn">3</td><td>Santo Domingo</td><td>0</td><td>920</td><td>0</td><td>1</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>EQ_ROWS indica cuántas filas coinciden exactamente con el valor del paso.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Estadísticas Obsoletas)</div>
          <p>En tablas grandes (&gt; 25,000 filas), SQL 2016+ recalcula estadísticas automáticamente con una fórmula dinámica <code>SQRT(1000 * Rows)</code> (trace flag 2371 integrado), mucho más frecuente que el viejo umbral del 20%.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta <code>UPDATE STATISTICS dbo.Fact_Ventas WITH FULLSCAN;</code> y verifica el nuevo conteo con <code>sys.dm_db_stats_properties</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué ocurre cuando Estimated Number of Rows es 1 y Actual Number of Rows es 500,000?</strong><br>
        <strong>R:</strong> Es una falla grave de <em>Cardinality Estimation</em> (por estadísticas desactualizadas, funciones no-SARGable o correlación entre columnas). El motor elegirá <em>Nested Loops</em> y escasa RAM, causando <em>Spills</em> y tiempos catastróficos.</p>
      </div>
    `
  },
  // PÁGINA 89
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 9 • T-SQL Alto Rendimiento • Avanzado • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. SARGability: Evitar Funciones en WHERE, Conversiones Implícitas y LIKE '%x'</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Search ARGument able</h3>
        <p>Una cláusula <code>WHERE</code> o <code>JOIN</code> es <strong>SARGable</strong> (<em>Search Argument-able</em>) cuando el motor puede aprovechar directamente el orden de un índice B+Tree mediante un <strong>Index Seek</strong>. Si envuelves la columna indexada en una función (<code>YEAR(Fecha)</code>, <code>UPPER(Nombre)</code>, <code>ISNULL(Col,0)</code>), provocas una conversión implícita de tipo o antepones un comodín <code>LIKE '%texto'</code>, destruyes la SARGability y fuerzas un <em>Scan</em> completo.</p>
        <table class="data-table">
          <thead><tr><th>Anti-Patrón (NO SARGable ❌)</th><th>Reescritura SARGable (Seek ✔)</th></tr></thead>
          <tbody>
            <tr><td><code>WHERE YEAR(Fecha) = 2025</code></td><td><code>WHERE Fecha &gt;= '2025-01-01' AND Fecha &lt; '2026-01-01'</code></td></tr>
            <tr><td><code>WHERE PrecioVenta * 1.18 &gt; 50000</code></td><td><code>WHERE PrecioVenta &gt; 50000 / 1.18</code> (despejar la columna)</td></tr>
            <tr><td><code>WHERE Nombre LIKE '%Dell%'</code></td><td><code>WHERE Nombre LIKE 'Dell%'</code> (o usar <em>Full-Text Index</em>)</td></tr>
            <tr><td><code>WHERE CodigoVarchar = 12345</code> (int)</td><td><code>WHERE CodigoVarchar = '12345'</code> (evita <code>CONVERT_IMPLICIT</code>)</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Reescritura SARGable sobre Dim_Tiempo y Fact_Ventas</h3>
        <pre class="sql">-- ❌ NO SARGable: obliga a evaluar YEAR() fila por fila (Index Scan)
-- SELECT COUNT(*) FROM dbo.Dim_Tiempo WHERE YEAR(Fecha) = 2025;

-- ✔ SARGable: rango semiabierto permite Index Seek directo sobre IX_DimTiempo_Fecha
SELECT COUNT(*) AS Dias2025
FROM dbo.Dim_Tiempo
WHERE Fecha >= '2025-01-01' AND Fecha < '2026-01-01';</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Dias2025</th><th>Operador</th><th>LogicalReads</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>365</td><td>Index Seek</td><td>3</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Dejar la columna "desnuda" a la izquierda del operador habilita el Seek.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Precedencia de Tipos)</div>
          <p>En SQL Server, <code>INT</code> tiene mayor precedencia que <code>VARCHAR</code>, y <code>NVARCHAR</code> mayor que <code>VARCHAR</code>. Pasar un parámetro <code>NVARCHAR</code> de C#/Java contra una columna <code>VARCHAR</code> dispara <code>CONVERT_IMPLICIT</code> sobre toda la columna.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Convierte <code>WHERE LEFT(Producto, 6) = 'Laptop'</code> en su versión SARGable y verifica el plan de ejecución en SSMS.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué <code>WHERE Columna + 0 = 100</code> o <code>ISNULL(Columna, 0) = 100</code> impiden un Index Seek?</strong><br>
        <strong>R:</strong> Porque el índice almacena los valores originales de <code>Columna</code>, no el resultado de la función. El optimizador debe recorrer todas las filas para calcular la expresión antes de poder comparar.</p>
      </div>
    `
  },
  // PÁGINA 90
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 9 • Planes y Query Store • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Planes de Ejecución, Parameter Sniffing y Query Store</h2>

      <div class="sec">
        <h3>📘 Definición Formal: El Lado Oscuro del Plan Cache</h3>
        <p>Cuando un Stored Procedure se ejecuta por primera vez, el optimizador "husmea" (<em>sniffs</em>) los valores de entrada y compila un plan optimizado para esa cardinalidad. Si la primera llamada pide un cliente con 2 filas (generando <em>Nested Loops</em>) y la segunda pide un cliente corporativo con 400,000 filas reutilizando el mismo plan, ocurre <strong>Parameter Sniffing</strong>: una caída drástica de rendimiento.</p>
        <table class="data-table">
          <thead><tr><th>Solución al Parameter Sniffing</th><th>Cómo Actúa</th><th>Cuándo Aplicarla</th></tr></thead>
          <tbody>
            <tr><td><code>OPTION (RECOMPILE)</code></td><td>Recompila un plan óptimo en cada llamada</td><td>Reportes pesados poco frecuentes (1–5 veces/min).</td></tr>
            <tr><td><code>OPTION (OPTIMIZE FOR UNKNOWN)</code></td><td>Usa el <em>Density Vector</em> promedio en lugar del primer parámetro</td><td>Cuando la distribución es estable o quieres evitar picos extremos.</td></tr>
            <tr><td><code>OPTION (OPTIMIZE FOR (@P = val))</code></td><td>Fuerza compilar siempre para un valor típico</td><td>Cuando el 95% del tráfico es Corporativo y 5% atípico.</td></tr>
            <tr><td><strong>Query Store (SQL 2016+ / PSP 2022)</strong></td><td>Graba historial de planes y permite <em>Force Plan</em></td><td>Regresiones en producción sin tocar el código fuente.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Mitigando Parameter Sniffing y Activando Query Store</h3>
        <pre class="sql">-- Habilitar Query Store (la "caja negra" de vuelo del rendimiento de SQL Server)
ALTER DATABASE VentasAnalitica360 SET QUERY_STORE = ON (OPERATION_MODE = READ_WRITE);

-- Stored Procedure resiliente ante sesgo de datos por ClienteID
CREATE OR ALTER PROCEDURE dbo.usp_VentasPorCliente @ClienteID INT
AS
SELECT v.VentaID, v.FechaID, p.Producto, v.Cantidad
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
WHERE v.ClienteID = @ClienteID
OPTION (RECOMPILE);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>query_id</th><th>plan_id</th><th>avg_duration_ms</th><th>is_forced_plan</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>42</td><td>108</td><td>4.20</td><td>1 (Plan Óptimo Fijado)</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>SQL Server 2022 introduce Parameter Sensitive Plan (PSP) Optimization automático.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Copia de Parámetros Locales)</div>
          <p>En SQL 2016+, usa <code>Query Store</code> para detectar consultas con múltiples planes en regresión y forzar el mejor plan en 1 clic sin desplegar código.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Consulta <code>sys.query_store_plan</code> y <code>sys.query_store_runtime_stats</code> para identificar las 3 consultas con mayor consumo de CPU.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué es Parameter Sniffing y por qué NO es un bug sino una característica?</strong><br>
        <strong>R:</strong> Es la optimización normal donde el compilador usa los parámetros de la primera ejecución para elegir el mejor plan y reutilizarlo. Se vuelve un problema solo cuando existe <em>Data Skew</em> (sesgo extremo de datos) entre distintos valores de entrada.</p>
      </div>
    `
  }
];

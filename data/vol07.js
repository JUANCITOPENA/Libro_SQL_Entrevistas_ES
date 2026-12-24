// VOLUMEN 7: SUBCONSULTAS, CTEs, FUNCIONES DE VENTANA Y PIVOT (Páginas 61 a 70 de 100)
window.SQL_VOL07 = [
  // PÁGINA 61
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 7 • Subconsultas &amp; Ventanas • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Subconsultas Escalares y Multivalor (SELECT, WHERE, ANY, ALL)</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Consultas Anidadas por Cardinalidad</h3>
        <p>Una <strong>subconsulta</strong> es una sentencia <code>SELECT</code> incrustada dentro de otra consulta (en <code>SELECT</code>, <code>FROM</code>, <code>WHERE</code> o <code>HAVING</code>) para calcular filtros dinámicos sin recurrir a variables previas. Según su cardinalidad, se dividen en <strong>escalares</strong> (devuelven exactamente 1 fila y 1 columna; si devuelven &gt;1 fila lanzan el error 512) y <strong>multivalor</strong> (devuelven 1 columna con N filas, evaluadas con <code>IN</code>, <code>ANY/SOME</code> o <code>ALL</code>).</p>
      </div>

      <div class="sec">
        <h3>📊 Matriz de Operadores para Subconsultas en SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Tipo / Operador</th><th>Cardinalidad</th><th>Equivalencia Lógica</th><th>Riesgo si hay NULL</th></tr></thead>
          <tbody>
            <tr><td><strong>Escalar (<code>=, &gt;, &lt;</code>)</strong></td><td>1 fila × 1 col</td><td>Comparación directa con un único valor.</td><td>Error 512 si retorna &gt;1 fila; <code>UNKNOWN</code> si es <code>NULL</code>.</td></tr>
            <tr><td><strong><code>IN (...)</code></strong></td><td>N filas × 1 col</td><td>Equivalente a <code>= ANY (...)</code>.</td><td>Seguro en <code>IN</code>; mortal en <code>NOT IN</code>.</td></tr>
            <tr><td><strong><code>&gt; ANY / SOME</code></strong></td><td>N filas × 1 col</td><td>Mayor que al menos uno (&gt; <code>MIN</code>).</td><td>Ignora <code>NULL</code> si otro elemento cumple.</td></tr>
            <tr><td><strong><code>&gt; ALL (...)</code></strong></td><td>N filas × 1 col</td><td>Mayor que absolutamente todos (&gt; <code>MAX</code>).</td><td><strong>Devuelve 0 filas</strong> si la lista contiene un <code>NULL</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Productos por Encima del Promedio y Mayor que Todos en Redes</h3>
        <pre class="sql">-- 1) Escalar: productos cuyo PrecioVenta supera el promedio global
-- 2) Multivalor (> ALL): supera el precio de TODOS los productos de 'Redes'
SELECT ProductoID, Producto, Categoria, PrecioVenta,
       (SELECT CAST(AVG(PrecioVenta) AS DECIMAL(10,2)) FROM dbo.Dim_Productos) AS PromGlobal
FROM dbo.Dim_Productos
WHERE PrecioVenta > ALL (
    SELECT PrecioVenta FROM dbo.Dim_Productos WHERE Categoria = 'Redes' AND PrecioVenta IS NOT NULL
)
ORDER BY PrecioVenta DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ProductoID</th><th>Producto</th><th>Categoria</th><th>PrecioVenta</th><th>PromGlobal</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>41</td><td>Servidor Rack Blade HPE Synergy</td><td>Servidores</td><td>340000.00</td><td>48920.50</td></tr>
              <tr><td class="rn">2</td><td>48</td><td>Gafas Realidad Mixta HoloLens 2</td><td>Innovación</td><td>210000.00</td><td>48920.50</td></tr>
              <tr><td class="rn">3</td><td>49</td><td>Impresora 3D Industrial Formlabs</td><td>Innovación</td><td>185000.00</td><td>48920.50</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Subconsulta escalar en SELECT ejecutada 1 vez (Constant Scan) y > ALL optimizado a MAX.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Error 512)</div>
          <p>En una subconsulta escalar dentro de <code>SELECT</code> o <code>WHERE col = (...)</code>, asegura unicidad con <code>TOP 1</code> o agregación (<code>MAX/AVG</code>) para evitar caídas en producción por Error 512.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>En <code>VentasAnalitica360</code>, lista los productos cuyo <code>PrecioVenta</code> sea menor que <code>ANY</code> producto de la categoría <code>'Servidores'</code> pero mayor que el promedio de <code>'Accesorios'</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué diferencia existe entre <code>ANY</code> y <code>SOME</code> en T-SQL, y qué pasa con <code>&gt; ALL</code> si la subconsulta retorna un <code>NULL</code>?</strong><br>
        <strong>R:</strong> <code>ANY</code> y <code>SOME</code> son sinónimos idénticos por estándar ANSI SQL. En cambio, <code>x &gt; ALL (10, 20, NULL)</code> equivale a <code>x &gt; 10 AND x &gt; 20 AND x &gt; NULL</code>: como <code>x &gt; NULL</code> es <code>UNKNOWN</code>, todo el predicado falla y devuelve <strong>0 filas</strong>.</p>
      </div>
    `
  },
  // PÁGINA 62
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 7 • Subconsultas &amp; Ventanas • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Tablas Derivadas y Subconsultas Correlacionadas</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Alcance de Datos y Acoplamiento Fila a Fila</h3>
        <p>Una <strong>tabla derivada</strong> (<em>Inline View</em>) es una subconsulta en la cláusula <code>FROM</code> tratada como una tabla virtual efímera (siempre requiere un alias obligatorio). Por el contrario, una <strong>subconsulta correlacionada</strong> hace referencia a columnas de la consulta externa, por lo que lógicamente depende de cada fila externa y puede degradarse a una ejecución <strong>RBAR</strong> (<em>Row-By-Agonizing-Row</em>) con complejidad O(N×M) si el optimizador no logra decorrelacionarla.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Correlacionada O(N×M) vs. Refactorización Set-Based con JOIN</h3>
        <div class="flow">
          <div class="flow-node rose">Correlacionada en SELECT<br><small>Nested Loops · N escaneos</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node amber">Decorrelación / Spool<br><small>Costo I/O elevado sin índice</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">Tabla Derivada + JOIN<br><small>1 solo Scan + Hash Match</small></div>
        </div>
        <table class="data-table">
          <thead><tr><th>Enfoque</th><th>Lecturas Lógicas (Fact_Ventas)</th><th>Escalabilidad</th></tr></thead>
          <tbody>
            <tr><td><strong>Subconsulta Correlacionada en <code>SELECT</code></strong></td><td>Múltiples seeks/scans por cada cliente</td><td>Pobre si crece <code>Dim_Clientes</code></td></tr>
            <tr><td><strong>Tabla Derivada pre-agregada + <code>LEFT JOIN</code></strong></td><td>1 solo escaneo agrupado de <code>Fact_Ventas</code></td><td>Óptima (Hash Match / Merge Join)</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Refactorizando Subconsulta Correlacionada a Tabla Derivada</h3>
        <pre class="sql">-- ANTI-PATRÓN correlacionado: evalúa Fact_Ventas por cada fila de Dim_Clientes
-- SELECT c.Nombre, (SELECT SUM(v.Cantidad) FROM dbo.Fact_Ventas v WHERE v.ClienteID = c.ClienteID) FROM dbo.Dim_Clientes c;

-- REFACTORIZACIÓN ÓPTIMA: Tabla derivada agregada una sola vez + LEFT JOIN
SELECT TOP 3 c.ClienteID, c.Nombre, ISNULL(agg.Ordenes, 0) AS Ordenes, ISNULL(agg.Unidades, 0) AS Unidades
FROM dbo.Dim_Clientes c
LEFT JOIN (
    SELECT ClienteID, COUNT(*) AS Ordenes, SUM(Cantidad) AS Unidades
    FROM dbo.Fact_Ventas WHERE ClienteID IS NOT NULL GROUP BY ClienteID
) agg ON c.ClienteID = agg.ClienteID
ORDER BY agg.Unidades DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteID</th><th>Nombre</th><th>Ordenes</th><th>Unidades</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>142</td><td>Grupo Ramos Tech SRL</td><td>9</td><td>31</td></tr>
              <tr><td class="rn">2</td><td>874</td><td>Banco Popular Operaciones</td><td>8</td><td>28</td></tr>
              <tr><td class="rn">3</td><td>519</td><td>Claro Dominicana Corp</td><td>8</td><td>27</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>1 solo Scan sobre Fact_Ventas en lugar de 2,000 sub-ejecuciones.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Decorrelación)</div>
          <p>Si necesitas calcular 3 métricas de una tabla hija (ej. total, última fecha y conteo), <strong>jamás escribas 3 subconsultas correlacionadas</strong> en el <code>SELECT</code>: usa una sola tabla derivada o <code>OUTER APPLY</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Compara con <code>SET STATISTICS IO ON</code> el costo de listar los 50 productos de <code>Dim_Productos</code> con su última fecha de venta usando subconsulta correlacionada vs. tabla derivada.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuándo conviene reemplazar una subconsulta correlacionada por una tabla derivada con <code>JOIN</code>?</strong><br>
        <strong>R:</strong> Siempre que la subconsulta devuelva múltiples columnas de resumen o que la tabla externa sea grande sin un índice de cobertura perfecto en la columna de correlación, reduciendo O(N×M) a un único paso agregado.</p>
      </div>
    `
  },
  // PÁGINA 63
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 7 • Subconsultas &amp; Ventanas • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. EXISTS vs. IN y la Trampa Mortal de NOT IN con NULL</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Semi-Join Cortocircuitado vs. Lógica Trivaluada (3VL)</h3>
        <p>Mientras <code>IN</code> compara valores dentro de una lista, <code>EXISTS</code> ejecuta un <strong>Semi-Join</strong> booleano que se detiene en cuanto encuentra la primera coincidencia (cortocircuito). En inclusiones positivas (<code>IN</code> vs <code>EXISTS</code>), el optimizador suele generar el mismo plan; sin embargo, en negaciones, <strong><code>NOT IN</code> es una trampa mortal</strong> cuando la subconsulta puede devolver aunque sea un solo <code>NULL</code> (como los registros huérfanos en <code>Fact_Ventas</code>).</p>
      </div>

      <div class="sec">
        <h3>🧮 Demostración Matemática (De Morgan &amp; 3VL)</h3>
        <p>Supón que <code>Fact_Ventas.ProductoID</code> contiene <code>{1, 2, NULL}</code> y evaluamos el producto <code>46</code>:</p>
        <table class="data-table">
          <thead><tr><th>Expresión</th><th>Expansión Lógica SQL (3VL)</th><th>Resultado</th></tr></thead>
          <tbody>
            <tr><td><code>46 NOT IN (1, 2, NULL)</code></td><td><code>46 &lt;&gt; 1 AND 46 &lt;&gt; 2 AND 46 &lt;&gt; NULL</code> → <code>TRUE AND TRUE AND UNKNOWN</code></td><td><strong>UNKNOWN (0 filas!)</strong></td></tr>
            <tr><td><code>NOT EXISTS (SELECT 1 ... WHERE p.ID = v.ID)</code></td><td>¿Existe fila con <code>v.ID = 46</code>? No (<code>46 = NULL</code> es <code>UNKNOWN</code>, no cumple)</td><td><strong>TRUE (Retorna 46 ✔)</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Detectando Productos Nunca Vendidos (IDs 46–50)</h3>
        <pre class="sql">-- TRAMPA MORTAL: devuelve 0 filas porque Fact_Ventas tiene ProductoID NULL
SELECT ProductoID, Producto FROM dbo.Dim_Productos
WHERE ProductoID NOT IN (SELECT ProductoID FROM dbo.Fact_Ventas);

-- SOLUCIÓN SEGURA (Anti-Semi Join): inmune a NULL y detiene al primer match
SELECT p.ProductoID, p.Producto, p.Stock
FROM dbo.Dim_Productos p
WHERE NOT EXISTS (SELECT 1 FROM dbo.Fact_Ventas v WHERE v.ProductoID = p.ProductoID);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (NOT EXISTS)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ProductoID</th><th>Producto</th><th>Stock</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>46</td><td>Router Wi-Fi 7 Tri-Band Pro</td><td>12</td></tr>
              <tr><td class="rn">2</td><td>47</td><td>Docking Station Thunderbolt 4</td><td>18</td></tr>
              <tr><td class="rn">3</td><td>50</td><td>Kit Sensores IoT Almacén</td><td>9</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>NOT IN devolvió 0 rows silenciosamente; NOT EXISTS encontró los 5 productos reales (46–50).</span><span>5 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Regla de Oro)</div>
          <p>Prohíbe <code>NOT IN (subconsulta)</code> en tus revisiones de código. Usa siempre <code>NOT EXISTS</code> (que además permite correlación multi-columna) o filtra explícitamente <code>WHERE col IS NOT NULL</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Reproduce el bug en <code>VentasAnalitica360</code> buscando clientes sin compras (IDs 1901–2000) primero con <code>NOT IN</code> (0 filas) y luego corrígelo con <code>NOT EXISTS</code> (100 filas).</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué <code>NOT IN</code> puede devolver cero filas aunque existan registros que claramente no están en la subconsulta?</strong><br>
        <strong>R:</strong> Por la lógica trivaluada (3VL): basta un solo <code>NULL</code> en el conjunto interno para que la conjunción <code>x &lt;&gt; NULL</code> evalúe a <code>UNKNOWN</code> y descarte todas las filas. <code>NOT EXISTS</code> evalúa existencia booleana pura y nunca falla por <code>NULL</code>.</p>
      </div>
    `
  },
  // PÁGINA 64
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 7 • Subconsultas &amp; Ventanas • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Common Table Expressions (CTEs): Modularidad con WITH</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/04_SQL_Avanzado/imagen_17_cte.webp" alt="CTE (Common Table Expression) — Consulta Modular con WITH" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 17 • CTE (Common Table Expression): Bloque lógico temporal con WITH reutilizado por la consulta principal.</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Consultas Nombradas de Ámbito Único</h3>
        <p>Una <strong>CTE (Common Table Expression)</strong>, introducida con la cláusula <code>WITH</code>, define un conjunto de resultados temporal nombrado que existe <strong>únicamente durante la ejecución de la sentencia inmediatamente siguiente</strong> (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code> o <code>MERGE</code>). Permite encadenar múltiples pasos lógicos de arriba hacia abajo reemplazando subconsultas anidadas ilegibles.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Mito de Materialización vs. Inline Expansion</h3>
        <div class="flow">
          <div class="flow-node blue">;WITH CTE_1 AS (...)<br><small>Limpieza &amp; Filtro</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">CTE_2 AS (... CTE_1)<br><small>Agregación por Cliente</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">SELECT Final FROM CTE_2<br><small>El Optimizer expande el árbol</small></div>
        </div>
        <p><strong>Crucial:</strong> SQL Server <strong>NO materializa ni guarda en disco</strong> una CTE normal. El optimizador la expande inline como una vista/subconsulta antes de compilar el plan. Si referencias la misma CTE 3 veces en el <code>SELECT</code> final, SQL Server ejecutará su lógica 3 veces (salvo que uses una tabla <code>#Temp</code>).</p>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Pipeline Analítico con Múltiples CTEs Encadenadas</h3>
        <pre class="sql">;WITH VentasLimpias AS (
    SELECT v.ClienteID, CAST(v.Cantidad * p.PrecioVenta * (1 - v.Descuento/100.0) AS DECIMAL(12,2)) AS Neto
    FROM dbo.Fact_Ventas v
    INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
    WHERE v.EstatusEntrega = 'Entregado' AND v.ClienteID IS NOT NULL
),
ResumenCliente AS (
    SELECT ClienteID, COUNT(*) AS Compras, SUM(Neto) AS Facturado FROM VentasLimpias GROUP BY ClienteID
)
SELECT TOP 3 c.Nombre, r.Compras, r.Facturado
FROM ResumenCliente r INNER JOIN dbo.Dim_Clientes c ON r.ClienteID = c.ClienteID
ORDER BY r.Facturado DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Nombre</th><th>Compras</th><th>Facturado</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Banco Popular Operaciones</td><td>8</td><td>1428500.00</td></tr>
              <tr><td class="rn">2</td><td>Grupo Ramos Tech SRL</td><td>9</td><td>1294300.00</td></tr>
              <tr><td class="rn">3</td><td>Claro Dominicana Corp</td><td>7</td><td>1180900.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Nota: El punto y coma inicial (;WITH) evita errores si la sentencia previa no cerró con ;</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (El Punto y Coma Defensivo)</div>
          <p>En T-SQL inicia siempre tus CTEs con <code>;WITH</code>: si la instrucción anterior no terminó en <code>;</code>, SQL Server confundirá <code>WITH</code> con una sugerencia de tabla (<em>Table Hint</em>) y lanzará un error de sintaxis.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Agrega una tercera CTE llamada <code>SegmentoVIP</code> que filtre solo clientes con <code>Facturado &gt; 500000</code> y úsala en un <code>SELECT</code> con el porcentaje sobre el total.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Una CTE mejora automáticamente el rendimiento frente a una subconsulta o tabla derivada?</strong><br>
        <strong>R:</strong> No. En SQL Server una CTE no es más que azúcar sintáctico expandido por el Query Optimizer; mejora drásticamente la <strong>legibilidad y mantenibilidad</strong>, pero si se referencia múltiples veces o requiere estadísticas intermedias, una tabla temporal <code>#Temp</code> será mucho más rápida.</p>
      </div>
    `
  },
  // PÁGINA 65
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 7 • Subconsultas &amp; Ventanas • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. CTEs Recursivas: Jerarquías y Organigrama (Dim_Vendedores)</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/02_Modelo_VentasAnalitica360/imagen_06_self_join_jerarquia.webp" alt="Jerarquía de Vendedores mediante SELF JOIN (DIM_VENDEDORES)" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 06 • Organigrama jerárquico de los 20 vendedores en DIM_VENDEDORES mediante relación autorreferenciada (SELF JOIN).</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Punto Ancla + Paso Recursivo</h3>
        <p>Una <strong>CTE Recursiva</strong> se referencia a sí misma para recorrer grafos o árboles de profundidad desconocida (organigramas, listas de materiales BOM, categorías padre-hijo). Consta obligatoriamente de dos miembros unidos por <code>UNION ALL</code>: el <strong>Miembro Ancla</strong> (caso base sin recursión, nivel 0) y el <strong>Miembro Recursivo</strong> (que hace <code>JOIN</code> con la propia CTE hasta que no devuelve filas).</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Index Spool y Límite de Seguridad MAXRECURSION</h3>
        <div class="flow">
          <div class="flow-node blue">1. Anchor (Nivel 0)<br><small>SupervisorID IS NULL</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">2. Working Table<br><small>Almacena iteración N</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node amber">3. Recursive JOIN<br><small>Busca hijos N+1</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">4. Fin o Error 530<br><small>Límite default = 100</small></div>
        </div>
        <p>Para evitar bucles infinitos por ciclos corruptos (A supervisa a B y B a A), SQL Server detiene la recursión al llegar a <strong>100 niveles</strong> (Error 530), configurable con <code>OPTION (MAXRECURSION N)</code> (<code>0</code> = ilimitado, peligroso sin control de ciclos).</p>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Desplegando el Organigrama de 3 Niveles de Dim_Vendedores</h3>
        <pre class="sql">;WITH Organigrama AS (
    -- Ancla: Directores sin supervisor
    SELECT VendedorID, Vendedor, Zona, SupervisorID, 0 AS Nivel,
           CAST(Vendedor AS NVARCHAR(500)) AS RutaJerarquica
    FROM dbo.Dim_Vendedores WHERE SupervisorID IS NULL
    UNION ALL
    -- Recursivo: Subordinados conectados al nivel anterior
    SELECT v.VendedorID, v.Vendedor, v.Zona, v.SupervisorID, o.Nivel + 1,
           CAST(o.RutaJerarquica + ' > ' + v.Vendedor AS NVARCHAR(500))
    FROM dbo.Dim_Vendedores v INNER JOIN Organigrama o ON v.SupervisorID = o.VendedorID
)
SELECT TOP 4 Nivel, Vendedor, Zona, RutaJerarquica
FROM Organigrama ORDER BY Nivel, RutaJerarquica OPTION (MAXRECURSION 10);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Nivel</th><th>Vendedor</th><th>Zona</th><th>RutaJerarquica</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>0</td><td>Carlos Méndez</td><td>Nacional</td><td>Carlos Méndez</td></tr>
              <tr><td class="rn">2</td><td>1</td><td>Laura Jiménez</td><td>Norte</td><td>Carlos Méndez &gt; Laura Jiménez</td></tr>
              <tr><td class="rn">3</td><td>1</td><td>Roberto Díaz</td><td>Metropolitana</td><td>Carlos Méndez &gt; Roberto Díaz</td></tr>
              <tr><td class="rn">4</td><td>2</td><td>Ana Castillo</td><td>Norte</td><td>Carlos Méndez &gt; Laura Jiménez &gt; Ana Castillo</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Jerarquía completa de 20 vendedores resuelta en una sola consulta ANSI.</span><span>20 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Tipos Idénticos)</div>
          <p>El miembro ancla y el recursivo deben coincidir en tipo y longitud exacta de columna (ej. <code>CAST(... AS NVARCHAR(500))</code> en ambos); de lo contrario SQL Server falla con error de conversión de tipos.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Usa una CTE recursiva generadora de números (del 1 al 12) sin leer ninguna tabla y haz <code>LEFT JOIN</code> con los meses de 2025 para detectar meses sin ventas.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué ocurre si una CTE recursiva entra en un ciclo infinito y cómo lo controlas?</strong><br>
        <strong>R:</strong> Por defecto SQL Server aborta a los 100 ciclos con el Error 530. Para prevenirlo, ajusta <code>OPTION (MAXRECURSION N)</code> y valida ciclos guardando el camino visitado (<code>CHARINDEX</code> de IDs) en la ruta concatenada.</p>
      </div>
    `
  },
  // PÁGINA 66
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 7 • Subconsultas &amp; Ventanas • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Introducción a Funciones de Ventana: OVER() vs. GROUP BY</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/04_SQL_Avanzado/imagen_18_window_functions.webp" alt="WINDOW FUNCTIONS — PARTITION BY, ORDER BY y SUM() OVER" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 18 • Window Functions: Rankings y acumulados progresivos sin colapsar las filas individuales.</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Calcular Agregados Sin Colapsar Filas</h3>
        <p>Mientras <code>GROUP BY</code> colapsa N filas en 1 fila de resumen por grupo (perdiendo el detalle individual de cada factura), una <strong>Función de Ventana</strong> (<em>Window Function</em>) aplica un cálculo sobre un conjunto de filas relacionadas con la fila actual mediante la cláusula <strong><code>OVER(...)</code></strong>, conservando intactas todas las filas originales. Se evalúan en la fase <code>SELECT</code> y <code>ORDER BY</code>, después del <code>WHERE</code> y <code>GROUP BY</code>.</p>
      </div>

      <div class="sec">
        <h3>📊 Anatomía de OVER() y Diferencias con GROUP BY</h3>
        <table class="data-table">
          <thead><tr><th>Cláusula</th><th>Función dentro de <code>OVER(...)</code></th><th>Efecto Visual / Analítico</th></tr></thead>
          <tbody>
            <tr><td><strong><code>OVER ()</code></strong></td><td>Ventana global (toda la tabla filtrada)</td><td>Calcula el Gran Total para sacar <code>% del Total</code> en cada fila.</td></tr>
            <tr><td><strong><code>PARTITION BY col</code></strong></td><td>Divide en sub-ventanas independientes</td><td>Equivalente no destructivo a <code>GROUP BY col</code> (reinicia por categoría).</td></tr>
            <tr><td><strong><code>ORDER BY col</code></strong></td><td>Ordena las filas dentro de cada partición</td><td>Obligatorio para ranking, <code>LAG/LEAD</code> y acumulados.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Venta Individual vs. Total de su Categoría y % Participación</h3>
        <pre class="sql">SELECT TOP 4 v.VentaID, p.Categoria, p.Producto,
       CAST(v.Cantidad * p.PrecioVenta AS DECIMAL(12,2)) AS MontoVenta,
       SUM(CAST(v.Cantidad * p.PrecioVenta AS DECIMAL(12,2)))
           OVER (PARTITION BY p.Categoria) AS TotalCategoria,
       CAST(100.0 * (v.Cantidad * p.PrecioVenta) /
           SUM(v.Cantidad * p.PrecioVenta) OVER () AS DECIMAL(5,2)) AS PctGlobal
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
ORDER BY MontoVenta DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VentaID</th><th>Categoria</th><th>Producto</th><th>MontoVenta</th><th>TotalCategoria</th><th>PctGlobal</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1842</td><td>Servidores</td><td>Servidor Rack Blade HPE</td><td>1700000.00</td><td>18450000.00</td><td>0.84</td></tr>
              <tr><td class="rn">2</td><td>3910</td><td>Innovación</td><td>Gafas HoloLens 2</td><td>1050000.00</td><td>11240000.00</td><td>0.52</td></tr>
              <tr><td class="rn">3</td><td>725</td><td>Servidores</td><td>Servidor Rack Blade HPE</td><td>1020000.00</td><td>18450000.00</td><td>0.50</td></tr>
              <tr><td class="rn">4</td><td>4412</td><td>Computadoras</td><td>Workstation Dell Precision</td><td>890000.00</td><td>34120000.00</td><td>0.44</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Detalle de factura + agregado por categoría + porcentaje global en una sola pasada lógica.</span><span>4 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Filtrar Ventanas)</div>
          <p>No puedes escribir <code>WHERE SUM(...) OVER() &gt; 100</code> porque <code>OVER()</code> se evalúa en el paso <code>SELECT</code> (después del <code>WHERE</code>). Envuelve la consulta en una CTE para filtrar luego.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Calcula en <code>Fact_Ventas</code> el monto de cada venta junto con el promedio de su método de pago (<code>AVG(...) OVER (PARTITION BY MetodoPago)</code>) y la diferencia.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué una función de ventana no puede usarse en la cláusula <code>WHERE</code> o <code>HAVING</code>?</strong><br>
        <strong>R:</strong> Por el orden lógico de procesamiento de consultas: <code>WHERE</code> y <code>HAVING</code> se ejecutan antes que <code>SELECT</code>, y las funciones de ventana solo están permitidas en <code>SELECT</code> y <code>ORDER BY</code>.</p>
      </div>
    `
  },
  // PÁGINA 67
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 7 • Subconsultas &amp; Ventanas • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Funciones de Ranking: ROW_NUMBER, RANK, DENSE_RANK y NTILE</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Numeración, Empates y Cuartiles</h3>
        <p>Las funciones de ranking asignan un entero posicional a cada fila dentro de su partición ordenada. Su diferencia crítica radica en cómo gestionan los <strong>empates</strong> (valores idénticos en la columna de <code>ORDER BY</code>): <code>ROW_NUMBER()</code> jamás repite número; <code>RANK()</code> da el mismo número al empate y deja huecos; <code>DENSE_RANK()</code> da el mismo número sin dejar huecos; y <code>NTILE(k)</code> reparte las filas en <code>k</code> cubetas lo más parejas posible (cuartiles, deciles).</p>
      </div>

      <div class="sec">
        <h3>📊 Comparativa Directa Ante Empates (Valores: 100, 100, 80, 70)</h3>
        <table class="data-table">
          <thead><tr><th>Función</th><th>Secuencia Generada</th><th>Caso de Uso Principal en Producción</th></tr></thead>
          <tbody>
            <tr><td><strong><code>ROW_NUMBER()</code></strong></td><td><code>1, 2, 3, 4</code></td><td><strong>Deduplicación exacta</strong> y paginación determinista.</td></tr>
            <tr><td><strong><code>RANK()</code></strong></td><td><code>1, 1, 3, 4</code></td><td>Podio olímpico (el 3.º conserva la posición real).</td></tr>
            <tr><td><strong><code>DENSE_RANK()</code></strong></td><td><code>1, 1, 2, 3</code></td><td><strong>Top N precios/niveles distintos</strong> (Top 3 salarios sin perder empates).</td></tr>
            <tr><td><strong><code>NTILE(4)</code></strong></td><td><code>1, 2, 3, 4</code></td><td>Segmentación RFM de clientes en cuartiles (Top 25% VIP).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Top 2 Productos Más Vendidos por Categoría y Deduplicación</h3>
        <pre class="sql">;WITH RankingCat AS (
    SELECT p.Categoria, p.Producto, p.PrecioVenta,
           ROW_NUMBER() OVER (PARTITION BY p.Categoria ORDER BY p.PrecioVenta DESC, p.ProductoID) AS RN,
           RANK()       OVER (PARTITION BY p.Categoria ORDER BY p.PrecioVenta DESC) AS Rnk,
           DENSE_RANK() OVER (PARTITION BY p.Categoria ORDER BY p.PrecioVenta DESC) AS DRnk
    FROM dbo.Dim_Productos p
)
SELECT Categoria, Producto, PrecioVenta, RN, Rnk, DRnk
FROM RankingCat WHERE DRnk <= 2 ORDER BY Categoria, RN;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Categoria</th><th>Producto</th><th>PrecioVenta</th><th>RN</th><th>Rnk</th><th>DRnk</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Computadoras</td><td>Workstation Dell Precision</td><td>145000.00</td><td>1</td><td>1</td><td>1</td></tr>
              <tr><td class="rn">2</td><td>Computadoras</td><td>MacBook Pro 16 M3 Max</td><td>145000.00</td><td>2</td><td>1</td><td>1</td></tr>
              <tr><td class="rn">3</td><td>Computadoras</td><td>Laptop Dell Latitude 5540</td><td>68500.00</td><td>3</td><td>3</td><td>2</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Con empate en 145,000, DENSE_RANK <= 2 incluye ambos líderes y el 2.º nivel (68,500).</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Deduplicar con CTE)</div>
          <p>Para borrar duplicados en SQL Server, usa <code>;WITH D AS (SELECT *, ROW_NUMBER() OVER(PARTITION BY Clave ORDER BY Fecha DESC) rn FROM Tabla) DELETE FROM D WHERE rn &gt; 1;</code>. Es atómico y ultra rápido.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Divide los 2,000 clientes de <code>Dim_Clientes</code> en 4 grupos (<code>NTILE(4)</code>) ordenados por su volumen total de compras para identificar el Cuartil 1 (clientes VIP).</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cómo encuentras el 2.º salario o producto más caro de cada categoría si puede haber empates en el 1.º?</strong><br>
        <strong>R:</strong> Usando <code>DENSE_RANK() OVER (PARTITION BY Categoria ORDER BY PrecioVenta DESC) = 2</code>. Si usaras <code>ROW_NUMBER()</code> o <code>RANK()</code>, un empate en el puesto 1 omitiría o desplazaría erróneamente al segundo nivel real.</p>
      </div>
    `
  },
  // PÁGINA 68
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 7 • Subconsultas &amp; Ventanas • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Desplazamiento Temporal: LAG, LEAD, FIRST_VALUE y LAST_VALUE</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Comparación Entre Filas sin Self-Joins</h3>
        <p>Introducidas en SQL Server 2012, las funciones analíticas de desplazamiento permiten leer columnas de filas anteriores o posteriores dentro de la misma partición ordenada, eliminando costosos <code>SELF JOIN</code> O(N²). <strong><code>LAG(col, offset, default)</code></strong> mira hacia atrás (ideal para variaciones Mes contra Mes <em>MoM</em> o Año contra Año <em>YoY</em>); <strong><code>LEAD</code></strong> mira hacia adelante; <strong><code>FIRST_VALUE</code></strong> y <strong><code>LAST_VALUE</code></strong> devuelven los extremos de la ventana.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: La Trampa Silenciosa de LAST_VALUE()</h3>
        <div class="flow">
          <div class="flow-node blue">LAG(Ventas, 1, 0)<br><small>Fila anterior (MoM)</small></div>
          <span class="flow-arrow">←</span>
          <div class="flow-node amber">Fila Actual<br><small>Mes N</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">LEAD(Ventas, 1)<br><small>Fila siguiente</small></div>
        </div>
        <p><strong>Cuidado crítico:</strong> Cuando especificas <code>ORDER BY</code> en <code>OVER(...)</code>, el marco por defecto es <code>RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code>. Por eso <code>LAST_VALUE</code> devuelve la <strong>fila actual</strong> y no la última de la partición, a menos que agregues explícitamente <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code>.</p>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Crecimiento Mensual (MoM %) sobre VentasAnalitica360</h3>
        <pre class="sql">;WITH VentasMes AS (
    SELECT t.Anio, t.NumMes, t.Mes, SUM(v.Cantidad * p.PrecioVenta) AS TotalMes
    FROM dbo.Fact_Ventas v
    INNER JOIN dbo.Dim_Tiempo t ON v.FechaID = t.FechaID
    INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
    WHERE t.Anio = 2025 GROUP BY t.Anio, t.NumMes, t.Mes
)
SELECT TOP 4 NumMes, Mes, TotalMes,
       LAG(TotalMes, 1, 0) OVER (ORDER BY NumMes) AS MesAnterior,
       CAST((TotalMes - LAG(TotalMes,1) OVER (ORDER BY NumMes)) * 100.0 /
            NULLIF(LAG(TotalMes,1) OVER (ORDER BY NumMes), 0) AS DECIMAL(6,2)) AS VarPct_MoM
FROM VentasMes ORDER BY NumMes;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>NumMes</th><th>Mes</th><th>TotalMes</th><th>MesAnterior</th><th>VarPct_MoM</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1</td><td>Enero</td><td>5420000.00</td><td>0.00</td><td class="null-val">NULL</td></tr>
              <tr><td class="rn">2</td><td>2</td><td>Febrero</td><td>5853600.00</td><td>5420000.00</td><td>8.00</td></tr>
              <tr><td class="rn">3</td><td>3</td><td>Marzo</td><td>5619456.00</td><td>5853600.00</td><td>-4.00</td></tr>
              <tr><td class="rn">4</td><td>4</td><td>Abril</td><td>6181401.60</td><td>5619456.00</td><td>10.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Con NULLIF(..., 0) evitamos división por cero si un mes previo tuvo 0 ventas.</span><span>4 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (YoY con LAG(12))</div>
          <p>Si tu serie mensual es continua (12 meses por año), <code>LAG(TotalMes, 12) OVER (ORDER BY Anio, NumMes)</code> calcula la variación interanual <strong>YoY</strong> en una sola línea.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Agrega a la consulta anterior <code>FIRST_VALUE(Mes) OVER (ORDER BY TotalMes DESC)</code> y <code>LAST_VALUE(Mes)</code> con marco completo para mostrar el mejor y peor mes.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué <code>LAST_VALUE()</code> suele devolver el valor de la fila actual cuando se usa con <code>ORDER BY</code>?</strong><br>
        <strong>R:</strong> Porque el marco implícito cuando hay <code>ORDER BY</code> termina en <code>CURRENT ROW</code>. Para obtener el último valor real de la partición debe declararse <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code> (o invertir el orden con <code>FIRST_VALUE</code>).</p>
      </div>
    `
  },
  // PÁGINA 69
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 7 • Subconsultas &amp; Ventanas • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Marcos de Ventana: ROWS vs. RANGE, Running Totals y Promedio Móvil</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Delimitando el Subconjunto Deslizante</h3>
        <p>Dentro de <code>OVER (PARTITION BY ... ORDER BY ...)</code>, la cláusula de marco (<em>Window Frame</em>) define exactamente cuántas filas rodean a la fila actual para calcular el agregado. <strong><code>ROWS</code></strong> cuenta filas físicas exactas (<code>2 PRECEDING AND CURRENT ROW</code>), mientras que <strong><code>RANGE</code></strong> agrupa valores lógicos iguales en el <code>ORDER BY</code> (si dos fechas empatan, las suma juntas) y además usa un <em>On-Disk Spool</em> en <code>tempdb</code> que puede ser mucho más lento que el <em>In-Memory Window Spool</em> de <code>ROWS</code>.</p>
      </div>

      <div class="sec">
        <h3>📊 Cláusulas de Marco y Rendimiento Interno</h3>
        <table class="data-table">
          <thead><tr><th>Especificación de Marco</th><th>Tipo de Cálculo</th><th>Motor / Spool en SQL Server</th></tr></thead>
          <tbody>
            <tr><td><code>ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code></td><td><strong>Running Total</strong> (Acumulado YTD)</td><td>Rápido (<em>In-Memory Spool</em>)</td></tr>
            <tr><td><code>ROWS BETWEEN 2 PRECEDING AND CURRENT ROW</code></td><td><strong>Promedio Móvil 3 meses</strong> (SMA-3)</td><td>Rápido (ventana deslizante fija)</td></tr>
            <tr><td><code>RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code></td><td>Por defecto si omites marco con <code>ORDER BY</code></td><td>Más lento (<em>Worktable</em> en <code>tempdb</code>)</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Acumulado Anual (YTD) y Media Móvil de 3 Meses</h3>
        <pre class="sql">;WITH Mensual AS (
    SELECT t.Anio, t.NumMes, SUM(v.Cantidad * p.PrecioVenta) AS VentaMes
    FROM dbo.Fact_Ventas v
    INNER JOIN dbo.Dim_Tiempo t ON v.FechaID = t.FechaID
    INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
    GROUP BY t.Anio, t.NumMes
)
SELECT TOP 4 Anio, NumMes, VentaMes,
       SUM(VentaMes) OVER (PARTITION BY Anio ORDER BY NumMes
                           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS AcumuladoYTD,
       CAST(AVG(VentaMes) OVER (ORDER BY Anio, NumMes
                           ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS DECIMAL(12,2)) AS PromMovil3M
FROM Mensual WHERE Anio = 2025 ORDER BY NumMes;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Anio</th><th>NumMes</th><th>VentaMes</th><th>AcumuladoYTD</th><th>PromMovil3M</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>2025</td><td>1</td><td>5420000.00</td><td>5420000.00</td><td>5420000.00</td></tr>
              <tr><td class="rn">2</td><td>2025</td><td>2</td><td>5853600.00</td><td>11273600.00</td><td>5636800.00</td></tr>
              <tr><td class="rn">3</td><td>2025</td><td>3</td><td>5619456.00</td><td>16893056.00</td><td>5631018.67</td></tr>
              <tr><td class="rn">4</td><td>2025</td><td>4</td><td>6181401.60</td><td>23074457.60</td><td>5884819.20</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>ROWS evita el overhead de tempdb y garantiza suma progresiva exacta incluso ante empates.</span><span>4 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Siempre ROWS)</div>
          <p>En Running Totals, escribe siempre explícitamente <code>ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</code>: es hasta <strong>10× más rápido</strong> que dejar el <code>RANGE</code> implícito al evitar <code>tempdb</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Modifica la consulta quitando <code>PARTITION BY Anio</code> para obtener el acumulado histórico continuo (2024–2026) y compara las <code>logical reads</code> de <code>Worktable</code> usando <code>ROWS</code> vs <code>RANGE</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuál es la diferencia funcional y de rendimiento entre <code>ROWS</code> y <code>RANGE</code> en un marco de ventana?</strong><br>
        <strong>R:</strong> Funcionalmente, <code>ROWS</code> opera por posición física de fila mientras <code>RANGE</code> agrupa empates lógicos en la clave de ordenación. En rendimiento, <code>ROWS</code> usa un spool ligero en memoria, mientras <code>RANGE</code> suele crear una <em>Worktable</em> en <code>tempdb</code>.</p>
      </div>
    `
  },
  // PÁGINA 70
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 7 • Subconsultas &amp; Ventanas • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Transformación Matricial: PIVOT y UNPIVOT en Reportes</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/04_SQL_Avanzado/imagen_19_pivot.webp" alt="PIVOT — Transformación de Filas en Columnas" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 19 • PIVOT: Conversión de tabla vertical (Categoría/Mes) a matriz ejecutiva de columnas.</div>
      </div>

      <div class="sec">
        <h3>📘 Definición Formal: Rotación Entre Filas y Columnas</h3>
        <p><strong><code>PIVOT</code></strong> rota valores únicos de una columna (ej. trimestres <code>1, 2, 3, 4</code>) convirtiéndolos en nuevas columnas de reporte ejecutivo mientras aplica una función de agregación. Su operador inverso, <strong><code>UNPIVOT</code></strong>, normaliza columnas horizontales (como presupuestos mensuales <code>Ene, Feb, Mar</code> importados desde Excel) convirtiéndolas de nuevo en filas analizables. <em>Nota:</em> en <code>UNPIVOT</code>, las celdas con valor <code>NULL</code> se omiten automáticamente.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Regla de las 3 Columnas en PIVOT</h3>
        <div class="flow">
          <div class="flow-node blue">1. Agrupadora (Eje Y)<br><small>Categoria</small></div>
          <span class="flow-arrow">+</span>
          <div class="flow-node purple">2. Dispersión (Eje X)<br><small>Trimestre [1..4]</small></div>
          <span class="flow-arrow">+</span>
          <div class="flow-node green">3. Agregada (Celda)<br><small>SUM(Neto)</small></div>
        </div>
        <p><strong>Regla de oro:</strong> La subconsulta o CTE fuente que alimenta al <code>PIVOT</code> debe proyectar <strong>únicamente esas 3 columnas</strong>; cualquier columna extra (como <code>VentaID</code>) rompe el agrupamiento implícito.</p>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Matriz Trimestral por Categoría (2025) sobre VentasAnalitica360</h3>
        <pre class="sql">;WITH Fuente AS (
    SELECT p.Categoria, t.Trimestre,
           CAST(v.Cantidad * p.PrecioVenta AS DECIMAL(12,2)) AS Monto
    FROM dbo.Fact_Ventas v
    INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
    INNER JOIN dbo.Dim_Tiempo t ON v.FechaID = t.FechaID WHERE t.Anio = 2025
)
SELECT Categoria, ISNULL([1],0) AS Q1, ISNULL([2],0) AS Q2, ISNULL([3],0) AS Q3, ISNULL([4],0) AS Q4
FROM Fuente PIVOT (SUM(Monto) FOR Trimestre IN ([1],[2],[3],[4])) AS pvt
ORDER BY Categoria;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Categoria</th><th>Q1</th><th>Q2</th><th>Q3</th><th>Q4</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Computadoras</td><td>8120400.00</td><td>8645100.00</td><td>8310200.00</td><td>9044300.00</td></tr>
              <tr><td class="rn">2</td><td>Redes</td><td>4210500.00</td><td>4389000.00</td><td>4512800.00</td><td>4980200.00</td></tr>
              <tr><td class="rn">3</td><td>Software</td><td>6190000.00</td><td>6420500.00</td><td>6295000.00</td><td>7105400.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>PIVOT compilado internamente como GROUP BY Categoria + CASE WHEN Trimestre = N.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Cross-Tab vs PIVOT)</div>
          <p>Para pivotar 2 métricas a la vez (ej. Unidades y Monto por trimestre), usa <code>SUM(CASE WHEN Trimestre=1 THEN Monto END)</code>: es igual de rápido y más flexible que <code>PIVOT</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Toma el resultado del <code>PIVOT</code> anterior dentro de una CTE y aplica <code>UNPIVOT (Monto FOR Trimestre IN (Q1, Q2, Q3, Q4))</code> para devolverlo a formato tabular normalizado.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cómo implementas un <code>PIVOT</code> dinámico en SQL Server si no conoces de antemano las columnas (ej. categorías o meses futuros)?</strong><br>
        <strong>R:</strong> T-SQL exige conocer las columnas en tiempo de compilación. Para hacerlo dinámico, se concatenan los valores distintos con <code>STRING_AGG(QUOTENAME(col), ',')</code> y se ejecuta mediante <code>sp_executesql</code>.</p>
      </div>
    `
  }
];

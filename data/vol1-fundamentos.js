// VOLUMEN 1: Portada + Inducción a Bases de Datos, Seniority, Historia, Conjuntos y Caso Real VentasAnalitica360 + QR
window.SQL_VOL1 = [
  {
    isCover: true,
    label: "Portada",
    html: `
      <div class="cover-page">
        <div class="cover-frame"></div>
        <div class="cover-top">
          <div class="cover-logos">
            <div class="logo-chip">
              <img src="assets/sqlserver_actual.svg" alt="Microsoft SQL Server">
              <span>Microsoft SQL Server</span>
            </div>
            <div class="logo-chip">
              <img src="assets/sqlserver_plain.svg" alt="SQL Express y SSMS">
              <span>SQL Express &amp; SSMS</span>
            </div>
          </div>
          <div class="cover-kicker">Tratado Técnico Enciclopédico • Edición 360°</div>
          <h1 class="cover-title">SQL Server <span>360°</span><br>Fundamentos, Arquitectura, DBA y Entrevistas</h1>
          <p class="cover-sub">
            Manual completo de ingeniería de bases de datos: desde los principios matemáticos (Codd, Venn, Boole), Normalización 1FN–5FN, Modelado Dimensional, ACID, Cifrado, Algoritmos del Motor y Administración DBA, hasta el dominio total de T-SQL sobre el caso real <strong>VentasAnalitica360</strong>.
          </p>
        </div>
        <div class="cover-middle">
          <div class="cover-pills">
            <div>🏛️ Inducción, Seniority e Historia SQL</div>
            <div>📐 Normalización 1FN–5FN, PK/FK y BI</div>
            <div>🔒 ACID, Aislamiento, Cifrado y DBA</div>
            <div>⚙️ Algoritmos B+Tree, Hash, Merge y Loop</div>
            <div>🔍 CRUD (3 ej. c/u) y JOINs 360°</div>
            <div>🚀 CTE, Ventanas, Vistas, SP, Triggers</div>
          </div>
        </div>
        <div class="cover-footer">
          <span>Sintaxis oficial T-SQL + Grillas Results SSMS</span>
          <span class="cover-cta">Toca o haz clic para abrir el libro →</span>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen I • Inducción a Bases de Datos</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. ¿Qué es una Base de Datos? Alcance e Industria</h2>

      <div class="sec">
        <h3>Concepto Fundamental y Necesidad Real</h3>
        <p>Una <strong>Base de Datos (BD)</strong> es un sistema organizado, persistente y concurrente diseñado para almacenar, consultar, proteger y transformar información crítica a gran escala. Sin una BD relacional (RDBMS), los sistemas modernos colapsarían ante accesos simultáneos, corrupción de archivos planos, duplicidad de registros y pérdida de datos tras un fallo eléctrico.</p>
      </div>

      <div class="sec">
        <h3>¿Dónde se Usan en la Industria Real?</h3>
        <table class="data-table">
          <thead><tr><th>Industria</th><th>Sistema Crítico</th><th>Por qué exige SQL Relacional</th></tr></thead>
          <tbody>
            <tr><td><strong>Banca y FinTech</strong></td><td>Core bancario, transferencias, tarjetas</td><td>Exige atomicidad estricta (ACID): nunca descontar sin acreditar.</td></tr>
            <tr><td><strong>Retail y E-Commerce</strong></td><td>POS, inventario, facturación fiscal (e-CF)</td><td>Miles de compras concurrentes sin vender stock inexistente.</td></tr>
            <tr><td><strong>Salud y Hospitales</strong></td><td>Historias clínicas, laboratorios, farmacia</td><td>Trazabilidad, auditoría legal y cifrado de datos sensibles.</td></tr>
            <tr><td><strong>Logística y Telecom</strong></td><td>Rastreo en tiempo real, facturación masiva</td><td>Millones de eventos diarios con consultas analíticas rápidas.</td></tr>
            <tr><td><strong>IA y Analítica (BI)</strong></td><td>Data Warehouses, Power BI, vectores RAG</td><td>Fuente única de verdad (SSOT) limpia para modelos y tableros.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec grid-2">
        <div class="card card-blue">
          <div class="card-title">OLTP (Transaccional)</div>
          <ul>
            <li>Operaciones diarias rápidas (<code>INSERT/UPDATE</code>).</li>
            <li>Tablas normalizadas (3FN) para cero redundancia.</li>
            <li>Ej.: Caja de supermercado, app bancaria.</li>
          </ul>
        </div>
        <div class="card card-purple">
          <div class="card-title">OLAP (Analítico / BI)</div>
          <ul>
            <li>Consultas masivas de lectura (<code>SELECT</code>, agregados).</li>
            <li>Modelado dimensional (Estrella / Copo de Nieve).</li>
            <li>Ej.: Dashboard ejecutivo, pronóstico de ventas.</li>
          </ul>
        </div>
      </div>

      <div class="takeaways">
        <h4>Los 4 Pilares de todo RDBMS Empresarial</h4>
        <ul>
          <li><strong>Persistencia:</strong> Los datos sobreviven a reinicios y fallos. <strong>Integridad:</strong> Reglas estrictas (PK, FK, CHECK).</li>
          <li><strong>Concurrencia:</strong> Miles de usuarios operando a la vez sin corromper filas. <strong>Seguridad:</strong> Cifrado, roles y auditoría.</li>
        </ul>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen I • Carrera y Niveles de Seniority</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Mapa de Niveles de Seniority en SQL</h2>

      <div class="sec">
        <h3>¿Qué Evalúan las Empresas según tu Nivel?</h3>
        <p>Dominar SQL no significa lo mismo para un desarrollador Junior que para un Arquitecto de Datos. Este mapa define exactamente qué debes dominar en producción y en entrevistas técnicas:</p>
        <table class="data-table">
          <thead><tr><th>Nivel</th><th>Dominio Técnico Esperado</th><th>Preguntas Típicas de Entrevista</th></tr></thead>
          <tbody>
            <tr>
              <td><span class="badge-level lvl-jr">Junior</span><br><small>0–2 años</small></td>
              <td>CRUD completo (<code>SELECT, INSERT, UPDATE, DELETE</code>), <code>WHERE</code>, <code>ORDER BY</code>, <code>GROUP BY</code>, <code>HAVING</code>, <code>INNER/LEFT JOIN</code>, tipos de datos y PK/FK.</td>
              <td>Diferencia entre <code>WHERE</code> y <code>HAVING</code>; <code>DELETE</code> vs <code>TRUNCATE</code>; <code>INNER</code> vs <code>LEFT JOIN</code>.</td>
            </tr>
            <tr>
              <td><span class="badge-level lvl-mid">Mid-Level</span><br><small>2–5 años</small></td>
              <td>Subconsultas, <strong>CTEs</strong>, <strong>Funciones de Ventana</strong> (<code>ROW_NUMBER, RANK, LAG</code>), Normalización 1FN–3FN, Vistas, Stored Procedures, Transacciones básicas y <code>EXISTS</code> vs <code>IN</code>.</td>
              <td>Hallar el 2.º salario más alto por departamento; detectar clientes sin compras (ANTI-JOIN); eliminar duplicados.</td>
            </tr>
            <tr>
              <td><span class="badge-level lvl-sr">Senior</span><br><small>5–8 años</small></td>
              <td><strong>Planes de Ejecución</strong>, Índices (Clustered, Non-Clustered, Covering <code>INCLUDE</code>), <strong>Niveles de Aislamiento</strong>, Deadlocks, CTEs recursivas, Triggers, SQL Injection y Modelado Estrella.</td>
              <td>¿Por qué una consulta hace <em>Key Lookup</em> o <em>Table Scan</em>? ¿Cómo resolver un Deadlock? ¿Nested Loops vs Hash Match?</td>
            </tr>
            <tr>
              <td><span class="badge-level lvl-arch">Architect / DBA</span><br><small>8+ años</small></td>
              <td>Alta disponibilidad (Always On), Backups/Restore Point-in-Time, <strong>TDE / Always Encrypted / RLS</strong>, particionamiento de tablas, Columnstore, tuning de memoria/tempdb y gobierno de datos.</td>
              <td>Diseñar una estrategia RPO/RTO; migrar BD de 5 TB sin downtime; arquitectura multi-región y cumplimiento GDPR/PCI.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="interview-box">
        <h4>🎯 Consejo de Oro para Entrevistas</h4>
        <p>Un candidato <strong>Mid</strong> escribe una consulta que funciona; un candidato <strong>Senior</strong> explica <em>cuántas lecturas lógicas hace, qué índice usa, qué pasa si hay 50 millones de filas y cómo maneja los valores <code>NULL</code></em>.</p>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen I • Historia y Evolución</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Historia de SQL, Pioneros y Microsoft SQL Server</h2>

      <div class="sec">
        <h3>Los Pioneros Fundacionales</h3>
        <div class="grid-2">
          <div class="pioneer-card">
            <img class="pioneer-photo" src="assets/edgar_codd.jpg" alt="Edgar F. Codd">
            <div>
              <h4>Edgar F. Codd (1923–2003)</h4>
              <p>En <strong>1970</strong> publicó <em>"A Relational Model of Data for Large Shared Data Banks"</em> en IBM y formuló las <strong>12 Reglas de Codd</strong>, recibiendo el Premio Turing (1981).</p>
            </div>
          </div>
          <div class="pioneer-card">
            <div class="pioneer-photo" style="display:flex;align-items:center;justify-content:center;font-weight:800;color:#1e3a8a;font-size:0.88rem;">DC &amp; RB</div>
            <div>
              <h4>Donald Chamberlin &amp; Raymond Boyce</h4>
              <p>Creadores de <strong>SEQUEL</strong> (1974) en IBM System R, luego estandarizado como <strong>SQL</strong> (ANSI 1986, ISO 1987). Boyce también co-creó la forma normal <strong>BCNF</strong>.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>Evolución de Microsoft SQL Server (Logos Clásico vs Actual)</h3>
        <div class="grid-2">
          <div class="card card-blue" style="display:flex;align-items:center;gap:10px;">
            <img src="assets/sqlserver_plain.svg" alt="SQL Server Clásico" style="width:44px;height:44px;">
            <div>
              <div class="card-title">Era Clásica (1989–2014)</div>
              <p>1989 (OS/2 con Sybase) → 1998 (SQL 7.0 reescrito) → 2005 (nace <strong>SSMS</strong>, CTE, <code>TRY/CATCH</code>, <code>ROW_NUMBER</code>) → 2012 (Always On, Columnstore).</p>
            </div>
          </div>
          <div class="card card-purple" style="display:flex;align-items:center;gap:10px;">
            <img src="assets/sqlserver_actual.svg" alt="SQL Server Actual" style="width:44px;height:44px;">
            <div>
              <div class="card-title">Era Moderna (2016–2025)</div>
              <p>2016 (Query Store, Always Encrypted, RLS, JSON) → 2017 (<strong>Linux y Docker</strong>) → 2022/2025 (Azure Synapse Link, Ledger blockchain, <strong>vectores IA</strong>).</p>
            </div>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>Dialectos SQL en la Industria</h3>
        <table class="data-table">
          <thead><tr><th>Motor RDBMS</th><th>Dialecto</th><th>Característica Distintiva</th></tr></thead>
          <tbody>
            <tr><td><strong>Microsoft SQL Server</strong></td><td><strong>T-SQL</strong></td><td><code>TOP</code>, <code>IDENTITY</code>, <code>ISNULL</code>, <code>SSMS</code>, integración nativa .NET/Power BI.</td></tr>
            <tr><td><strong>PostgreSQL</strong></td><td>PL/pgSQL</td><td>Open-source avanzado, JSONB, <code>pgvector</code>, extensibilidad.</td></tr>
            <tr><td><strong>Oracle Database</strong></td><td>PL/SQL</td><td><code>MINUS</code>, paquetes, alta escalabilidad bancaria tradicional.</td></tr>
            <tr><td><strong>MySQL / MariaDB</strong></td><td>SQL / InnoDB</td><td>Web masiva, <code>LIMIT</code>, <code>AUTO_INCREMENT</code>.</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen I • Fundamentos Matemáticos</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. John Venn, George Boole y Álgebra Relacional</h2>

      <div class="sec">
        <div class="grid-2">
          <div class="pioneer-card">
            <img class="pioneer-photo" src="assets/john_venn.jpg" alt="John Venn">
            <div>
              <h4>John Venn (1834–1923)</h4>
              <p>Popularizó los <strong>Diagramas de Venn (1880)</strong> para visualizar intersecciones, uniones y diferencias de conjuntos: la base mental de cada <code>JOIN</code> y <code>UNION</code>.</p>
            </div>
          </div>
          <div class="pioneer-card">
            <img class="pioneer-photo" src="assets/george_boole.jpg" alt="George Boole">
            <div>
              <h4>George Boole (1815–1864)</h4>
              <p>Creador del <strong>Álgebra Booleana (1854)</strong>. Cada filtro <code>WHERE</code> y <code>CASE WHEN</code> evalúa compuertas lógicas <code>AND</code>, <code>OR</code> y <code>NOT</code>.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="sec grid-2">
        <div>
          <h3>Lógica Trivaluada SQL (Trampa del NULL)</h3>
          <p>En SQL, <code>NULL</code> no es cero ni vacío: significa <strong>desconocido</strong>. Por eso <code>NULL = NULL</code> devuelve <em>UNKNOWN</em> (debes usar <code>IS NULL</code>).</p>
          <table class="data-table">
            <thead><tr><th>A</th><th>B</th><th>AND</th><th>OR</th></tr></thead>
            <tbody>
              <tr><td>TRUE</td><td>TRUE</td><td><strong>TRUE</strong></td><td><strong>TRUE</strong></td></tr>
              <tr><td>TRUE</td><td>FALSE</td><td>FALSE</td><td><strong>TRUE</strong></td></tr>
              <tr><td>TRUE</td><td>NULL</td><td><em>UNKNOWN</em></td><td><strong>TRUE</strong></td></tr>
              <tr><td>FALSE</td><td>NULL</td><td>FALSE</td><td><em>UNKNOWN</em></td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3>Álgebra Relacional → T-SQL</h3>
          <table class="data-table">
            <thead><tr><th>Símbolo</th><th>Operación</th><th>T-SQL</th></tr></thead>
            <tbody>
              <tr><td><strong>σ (Sigma)</strong></td><td>Selección (filas)</td><td><code>WHERE</code></td></tr>
              <tr><td><strong>π (Pi)</strong></td><td>Proyección (cols)</td><td><code>SELECT</code></td></tr>
              <tr><td><strong>⋈ (Bowtie)</strong></td><td>Reunión (Join)</td><td><code>JOIN ... ON</code></td></tr>
              <tr><td><strong>ρ (Rho)</strong></td><td>Renombrado</td><td><code>AS alias</code></td></tr>
              <tr><td><strong>∪ / ∩ / −</strong></td><td>Conjuntos</td><td><code>UNION / INTERSECT / EXCEPT</code></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="sec">
        <h3>Analogía LEGO 3D: Cómo Encajan las Tablas</h3>
        <div class="lego-board">
          <div class="lego-brick lego-blue">PK: ClienteID = 101<br><small>Dim_Clientes</small></div>
          <span class="flow-arrow">⟷</span>
          <div class="lego-brick lego-green">FK: ClienteID = 101<br><small>Fact_Ventas</small></div>
          <div class="lego-brick lego-amber">Cantidad: 3<br><small>Estatus: Entregado</small></div>
          <div class="lego-brick lego-purple">JOIN = Ensamble<br><small>Fila Analítica</small></div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen I • Caso Real de Industria</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Caso Real: VentasAnalitica360 + Descarga QR</h2>

      <div class="sec">
        <div class="qr-box">
          <img src="assets/qr_ventas360.png" alt="Código QR Script VentasAnalitica360">
          <div>
            <div class="card-title">📲 Descarga y Ejecuta el Script Real en tu SQL Server</div>
            <p style="font-size:0.76rem;margin-bottom:4px;">Escanea el código QR o abre el repositorio oficial en GitHub para crear la base de datos <strong>VentasAnalitica360</strong> (5 tablas, 5,200 ventas reales):</p>
            <a href="https://github.com/JUANCITOPENA/SQL-Server-Masterclass-360-Joins-Avanzado/blob/main/scripts/VentasAnalitica360_Masterclass_Joins-v2.sql" target="_blank">github.com/JUANCITOPENA/SQL-Server-Masterclass-360-Joins-Avanzado/.../VentasAnalitica360_Masterclass_Joins-v2.sql</a>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>Interpolaciones Conceptuales y Escenarios Planificados del Script</h3>
        <p>A diferencia de bases de datos de juguete donde todo encaja perfecto, <code>VentasAnalitica360</code> fue <strong>diseñada intencionalmente con casos reales de negocio y anomalías controladas</strong> para poner a prueba cada consulta SQL:</p>
        <table class="data-table">
          <thead><tr><th>Escenario Planificado</th><th>Distribución en el Script</th><th>Qué Permite Demostrar en SQL</th></tr></thead>
          <tbody>
            <tr><td><strong>Clientes Sin Compras</strong></td><td>90% recurrentes, 5% esporádicos, <strong>5% sin compras (IDs 1901–2000)</strong></td><td><code>LEFT JOIN</code> y <code>LEFT ANTI JOIN</code> (campañas de reactivación).</td></tr>
            <tr><td><strong>Productos Nunca Vendidos</strong></td><td>50 productos; <strong>IDs 46–50 con 0 ventas</strong> (HoloLens 2, Formlabs 3D...)</td><td><code>RIGHT JOIN</code> y <code>RIGHT ANTI JOIN</code> (auditoría de stock estancado).</td></tr>
            <tr><td><strong>Ventas Huérfanas (NULL)</strong></td><td><code>ClienteID</code> y <code>ProductoID</code> permiten <code>NULL</code> en <code>Fact_Ventas</code></td><td><code>FULL OUTER JOIN</code> y <code>FULL ANTI JOIN</code> (auditoría de integridad).</td></tr>
            <tr><td><strong>Jerarquía Comercial</strong></td><td>20 vendedores con <code>SupervisorID</code> apuntando a <code>VendedorID</code></td><td><code>SELF JOIN</code> y <strong>CTE Recursiva</strong> (organigrama multinivel).</td></tr>
            <tr><td><strong>Estatus de Entrega</strong></td><td>90% Entregado, 5% Cancelado, 3% Devuelto, 2% Averiado</td><td><code>GROUP BY</code>, <code>HAVING</code>, <code>CASE WHEN</code> y cálculo de ventas netas.</td></tr>
          </tbody>
        </table>
      </div>
    `
  }
];

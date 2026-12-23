// Portada Magistral + Capítulos 1 a 10 (Historia, Pioneros, Conjuntos, VentasAnalitica360, Normalización, BI, SQL Server y Masterclass JOINs)
window.SQL_BOOK_PAGES_INTRO = [
  {
    id: 0,
    isCover: true,
    label: "Portada",
    html: `
      <div class="cover-page">
        <div class="cover-frame"></div>
        <div class="cover-top">
          <div class="cover-logos">
            <div class="logo-chip">
              <img src="assets/sqlserver_actual.svg" alt="Microsoft SQL Server Actual">
              <span>Microsoft SQL Server</span>
            </div>
            <div class="logo-chip">
              <img src="assets/sqlserver_plain.svg" alt="SQL Server Express">
              <span>SQL Express &amp; SSMS</span>
            </div>
          </div>
          <div class="cover-kicker">Manual Didáctico &amp; Guía Industrial • 30 Páginas</div>
          <h1 class="cover-title">SQL Server <span>360°</span><br>Arquitectura, Modelado y Entrevistas</h1>
          <p class="cover-sub">
            Libro visual interactivo desde los pioneros (Codd, Venn y Boole), el modelo empresarial real <strong>VentasAnalitica360</strong>, Normalización y Esquema Estrella, hasta la instalación, seguridad y dominio total de SQL para entrevistas.
          </p>
        </div>

        <div class="cover-middle">
          <div class="cover-pills">
            <div>🏛️ Historia, Pioneros y Versiones SQL</div>
            <div>🧩 John Venn, Boole y Bloques LEGO</div>
            <div>🏢 Modelo Real: VentasAnalitica360</div>
            <div>📐 Normalización, Estrella y Copo de Nieve</div>
            <div>⚙️ SQL Express, SSMS, Puertos y Roles</div>
            <div>🔗 Masterclass de JOINs + 20 Págs. Entrevista</div>
          </div>
        </div>

        <div class="cover-footer">
          <span>Sintaxis oficial T-SQL / SSMS</span>
          <span class="cover-cta">Toca o haz clic para abrir el libro →</span>
        </div>
      </div>
    `
  },
  {
    id: 1,
    label: "Página 1/30",
    html: `
      <div class="page-header">
        <span class="page-kicker">Historia, Pioneros y Evolución</span>
        <span class="page-num-pill">Página 1 / 30</span>
      </div>
      <h2 class="chapter-title">1. Historia de SQL, Pioneros y SQL Server</h2>

      <div class="sec">
        <h3>1.1 Los Creadores del Modelo Relacional y SQL</h3>
        <div class="grid-2">
          <div class="pioneer-card">
            <img class="pioneer-photo" src="assets/edgar_codd.jpg" alt="Edgar F. Codd">
            <div>
              <h4>Edgar F. Codd (1923–2003)</h4>
              <p>Matemático británico de IBM. En <strong>1970</strong> publicó el artículo fundacional del <em>Modelo Relacional</em> y sus <strong>12 Reglas de Codd</strong>, demostrando que los datos deben organizarse en tablas (relaciones) independientes del almacenamiento físico.</p>
            </div>
          </div>
          <div class="pioneer-card">
            <div class="pioneer-photo" style="display:flex;align-items:center;justify-content:center;font-weight:800;color:#1e3a8a;font-size:0.9rem;">DC &amp; RB</div>
            <div>
              <h4>Donald Chamberlin &amp; Raymond Boyce</h4>
              <p>Investigadores de IBM que en <strong>1974</strong> diseñaron <strong>SEQUEL</strong> para el prototipo System R. Por marca registrada pasó a llamarse <strong>SQL</strong>, convertido en estándar ANSI (1986) e ISO (1987).</p>
            </div>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>1.2 Identidad Visual: SQL Server Clásico vs Actual</h3>
        <div class="grid-2">
          <div class="card card-blue" style="display:flex;align-items:center;gap:10px;">
            <img src="assets/sqlserver_plain.svg" alt="SQL Server Clásico" style="width:42px;height:42px;">
            <div>
              <div class="card-title">Era Clásica (1989–2014)</div>
              <p>Nace en OS/2 junto a Sybase; reescrito en SQL 7.0. En 2005 introduce <strong>SSMS</strong>, CTEs y <code>ROW_NUMBER()</code>.</p>
            </div>
          </div>
          <div class="card card-purple" style="display:flex;align-items:center;gap:10px;">
            <img src="assets/sqlserver_actual.svg" alt="SQL Server Actual" style="width:42px;height:42px;">
            <div>
              <div class="card-title">Era Moderna (2016–2025)</div>
              <p>JSON nativo, Query Store, <strong>Linux &amp; Docker</strong>, Azure SQL, Ledger (blockchain) y búsqueda vectorial para IA.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="takeaways">
        <h4>¿Por qué SQL sigue dominando la industria 50+ años después?</h4>
        <ul>
          <li>Es <strong>declarativo</strong>: describes <em>qué</em> resultado necesitas y el optimizador calcula el mejor plan de ejecución.</li>
          <li>Garantiza integridad transaccional (<strong>ACID</strong>) en bancos, ERPs, telecomunicaciones y analítica BI.</li>
        </ul>
      </div>
    `
  },
  {
    id: 2,
    label: "Página 2/30",
    html: `
      <div class="page-header">
        <span class="page-kicker">Bases Matemáticas y Visuales</span>
        <span class="page-num-pill">Página 2 / 30</span>
      </div>
      <h2 class="chapter-title">2. John Venn, George Boole y Álgebra Relacional</h2>

      <div class="sec">
        <h3>2.1 Los Padres de la Lógica que Vive en cada Consulta SQL</h3>
        <div class="grid-2">
          <div class="pioneer-card">
            <img class="pioneer-photo" src="assets/john_venn.jpg" alt="John Venn">
            <div>
              <h4>John Venn (1834–1923)</h4>
              <p>Lógico y filósofo británico. En <strong>1880</strong> popularizó los <strong>Diagramas de Venn</strong>, la herramienta visual universal para explicar <code>JOINs</code> y operaciones de conjuntos (<code>UNION</code>, <code>INTERSECT</code>, <code>EXCEPT</code>).</p>
            </div>
          </div>
          <div class="pioneer-card">
            <img class="pioneer-photo" src="assets/george_boole.jpg" alt="George Boole">
            <div>
              <h4>George Boole (1815–1864)</h4>
              <p>Matemático inglés creador del <strong>Álgebra Booleana</strong> (1854). Todo filtro <code>WHERE</code> y <code>HAVING</code> en SQL evalúa expresiones booleanas (<code>AND</code>, <code>OR</code>, <code>NOT</code>).</p>
            </div>
          </div>
        </div>
      </div>

      <div class="sec grid-2">
        <div>
          <h3>2.2 Lógica Trivaluada en SQL (Con NULL)</h3>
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
          <h3>2.3 Álgebra Relacional → T-SQL</h3>
          <table class="data-table">
            <thead><tr><th>Símbolo</th><th>Operador</th><th>SQL Server</th></tr></thead>
            <tbody>
              <tr><td><strong>σ</strong></td><td>Selección</td><td><code>WHERE</code></td></tr>
              <tr><td><strong>π</strong></td><td>Proyección</td><td><code>SELECT cols</code></td></tr>
              <tr><td><strong>⋈</strong></td><td>Join</td><td><code>JOIN ... ON</code></td></tr>
              <tr><td><strong>ρ</strong></td><td>Renombre</td><td><code>AS alias</code></td></tr>
              <tr><td><strong>×</strong></td><td>Cartesiano</td><td><code>CROSS JOIN</code></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="sec">
        <h3>2.4 Analogía LEGO: Ensamblaje de Tablas con PK y FK</h3>
        <div class="lego-board">
          <div class="lego-brick lego-blue">PK: ClienteID = 101<br><small>Dim_Clientes</small></div>
          <span class="flow-arrow">⟷</span>
          <div class="lego-brick lego-green">FK: ClienteID = 101<br><small>Fact_Ventas</small></div>
          <div class="lego-brick lego-amber">Cantidad: 3<br><small>Descuento: 5%</small></div>
          <div class="lego-brick lego-purple">JOIN = Encaje Exacto<br><small>Registro Analítico</small></div>
        </div>
      </div>
    `
  },
  {
    id: 3,
    label: "Página 3/30",
    html: `
      <div class="page-header">
        <span class="page-kicker">Caso Real de Industria de Software</span>
        <span class="page-num-pill">Página 3 / 30</span>
      </div>
      <h2 class="chapter-title">3. Modelo de Negocio Real: VentasAnalitica360</h2>

      <div class="sec">
        <h3>3.1 Arquitectura de la Base de Datos Empresarial</h3>
        <p>Para aprender SQL como en un entorno real de producción, trabajaremos con <strong><code>VentasAnalitica360</code></strong>: una base de datos de comercio corporativo y retail con <strong>5 tablas</strong>, <strong>20 vendedores</strong>, <strong>2,000 clientes</strong>, <strong>50 productos</strong> y <strong>5,200 ventas (2024–2026)</strong>.</p>
        <table class="data-table">
          <thead><tr><th>Tabla</th><th>Tipo</th><th>Llave / Columnas Clave</th><th>Regla de Negocio Real</th></tr></thead>
          <tbody>
            <tr><td><strong>Dim_Clientes</strong></td><td>Dimensión</td><td><code>ClienteID (PK)</code>, TipoCliente, CondicionPago, Ciudad</td><td>90% recurrentes, 5% esporádicos, <strong>5% sin compras</strong>.</td></tr>
            <tr><td><strong>Dim_Productos</strong></td><td>Dimensión</td><td><code>ProductoID (PK)</code>, Categoria, PrecioCompra, PrecioVenta, Stock</td><td>Productos 46–50 <strong>nunca vendidos</strong> (inventario estancado).</td></tr>
            <tr><td><strong>Dim_Vendedores</strong></td><td>Dimensión</td><td><code>VendedorID (PK)</code>, Zona, <code>SupervisorID (FK)</code></td><td>Jerarquía multinivel (Director → Gerentes → Vendedores) para <code>SELF JOIN</code>.</td></tr>
            <tr><td><strong>Dim_Tiempo</strong></td><td>Dimensión</td><td><code>FechaID (PK)</code>, Fecha, Mes, Trimestre, Anio</td><td>Calendario analítico 2024–2026.</td></tr>
            <tr><td><strong>Fact_Ventas</strong></td><td>Hechos</td><td><code>VentaID (PK)</code>, ClienteID, ProductoID, VendedorID, FechaID, EstatusEntrega</td><td>Permite <code>ClienteID/ProductoID NULL</code> para auditoría de <strong>ventas huérfanas</strong>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>3.2 Definición Real de Fact_Ventas (T-SQL)</h3>
        <pre class="sql">CREATE TABLE dbo.Fact_Ventas (
    VentaID        INT IDENTITY(1,1) PRIMARY KEY,
    ClienteID      INT NULL REFERENCES dbo.Dim_Clientes(ClienteID),
    ProductoID     INT NULL REFERENCES dbo.Dim_Productos(ProductoID),
    VendedorID     INT NOT NULL REFERENCES dbo.Dim_Vendedores(VendedorID),
    FechaID        INT NOT NULL REFERENCES dbo.Dim_Tiempo(FechaID),
    Cantidad       INT NOT NULL,
    Descuento      DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    MetodoPago     NVARCHAR(30) NOT NULL, -- Efectivo, Transferencia, Cheque
    EstatusEntrega NVARCHAR(30) NOT NULL  -- Entregado, Cancelado, Devuelto, Averiado
);</pre>
      </div>
    `
  },
  {
    id: 4,
    label: "Página 4/30",
    html: `
      <div class="page-header">
        <span class="page-kicker">Diseño Relacional Sólido (OLTP)</span>
        <span class="page-num-pill">Página 4 / 30</span>
      </div>
      <h2 class="chapter-title">4. Normalización (1FN, 2FN, 3FN y BCNF)</h2>

      <div class="sec">
        <h3>4.1 ¿Por qué Normalizamos las Bases de Datos?</h3>
        <p>La <strong>normalización</strong> organiza las tablas para eliminar redundancia de datos y evitar las <strong>3 anomalías clásicas</strong>: de <em>inserción</em>, de <em>actualización</em> (cambiar un precio en 500 filas) y de <em>borrado</em> (perder un cliente al borrar su única venta).</p>
      </div>

      <div class="sec">
        <h3>4.2 Las Formas Normales Paso a Paso</h3>
        <table class="data-table">
          <thead><tr><th>Forma Normal</th><th>Regla Fundamental</th><th>Transformación Práctica</th></tr></thead>
          <tbody>
            <tr><td><strong>1FN (Primera)</strong></td><td>Valores <strong>atómicos</strong> (indivisibles) y sin grupos repetitivos.</td><td>Separar <code>'Laptop, Mouse'</code> en filas individuales con su propio ID.</td></tr>
            <tr><td><strong>2FN (Segunda)</strong></td><td>Cumple 1FN + sin <strong>dependencias parciales</strong> de una PK compuesta.</td><td>Mover <code>NombreProducto</code> y <code>PrecioVenta</code> fuera de <code>DetalleVenta</code> hacia <code>Dim_Productos</code>.</td></tr>
            <tr><td><strong>3FN (Tercera)</strong></td><td>Cumple 2FN + sin <strong>dependencias transitivas</strong> (no-clave → no-clave).</td><td>Si <code>Cliente → Ciudad → Pais</code>, separar <code>Ciudades/Regiones</code> en tabla propia.</td></tr>
            <tr><td><strong>BCNF</strong></td><td>Todo determinante debe ser una <strong>llave candidata</strong>.</td><td>Versión estricta de 3FN para claves compuestas solapadas.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>4.3 Flujo Visual de Normalización</h3>
        <div class="flow">
          <div class="flow-node rose">Tabla Plana Excel<br><small>Datos repetidos</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node amber">1FN<br><small>Celdas atómicas</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node blue">2FN<br><small>Separa entidades</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">3FN / BCNF<br><small>Cero redundancia</small></div>
        </div>
      </div>

      <div class="interview-box">
        <h4>🎯 Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuándo conviene desnormalizar?</strong><br>
        <strong>R:</strong> En sistemas transaccionales (<strong>OLTP</strong>) normalizamos a 3FN para integridad y escrituras rápidas; en analítica (<strong>OLAP / BI</strong>) desnormalizamos controladamente (Esquema Estrella) para acelerar lecturas masivas con menos JOINs.</p>
      </div>
    `
  },
  {
    id: 5,
    label: "Página 5/30",
    html: `
      <div class="page-header">
        <span class="page-kicker">Arquitectura Analítica y Business Intelligence</span>
        <span class="page-num-pill">Página 5 / 30</span>
      </div>
      <h2 class="chapter-title">5. Modelo Estrella, Copo de Nieve y Constelación</h2>

      <div class="sec">
        <img src="assets/modelado_dimensional.jpg" alt="Comparación Esquema Estrella, Copo de Nieve y Constelación" style="width:100%;border-radius:8px;border:1px solid #cbd5e1;margin-bottom:8px;">
      </div>

      <div class="sec">
        <h3>5.1 Comparativa de Arquitecturas Dimensionales (Kimball)</h3>
        <table class="data-table">
          <thead><tr><th>Modelo</th><th>Estructura</th><th>Ventajas</th><th>Cuándo Usarlo</th></tr></thead>
          <tbody>
            <tr><td><strong>Estrella (Star)</strong></td><td>1 Tabla de Hechos central (<code>Fact_Ventas</code>) conectada directo a dimensiones desnormalizadas.</td><td>Consultas más rápidas, menos JOINs, estándar de <strong>Power BI</strong>.</td><td>Dashboards, reportes ejecutivos y Data Marts.</td></tr>
            <tr><td><strong>Copo de Nieve (Snowflake)</strong></td><td>Las dimensiones se normalizan en sub-dimensiones (ej. <code>Producto → Subcategoría → Categoría</code>).</td><td>Ahorra espacio y facilita mantenimiento de jerarquías complejas.</td><td>Data Warehouses con catálogos muy profundos.</td></tr>
            <tr><td><strong>Constelación (Galaxy)</strong></td><td>Múltiples tablas de hechos (<code>Fact_Ventas</code>, <code>Fact_Inventario</code>) compartiendo dimensiones conformadas.</td><td>Visión 360° de toda la empresa (ventas + compras + stock).</td><td>Arquitecturas Enterprise BI multi-área.</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: 6,
    label: "Página 6/30",
    html: `
      <div class="page-header">
        <span class="page-kicker">Ecosistema Microsoft SQL Server</span>
        <span class="page-num-pill">Página 6 / 30</span>
      </div>
      <h2 class="chapter-title">6. SQL Server Express y SSMS: Instalación Paso a Paso</h2>

      <div class="sec">
        <h3>6.1 Ediciones Principales de SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Edición</th><th>Costo</th><th>Límite BD</th><th>Uso Ideal</th></tr></thead>
          <tbody>
            <tr><td><strong>Express</strong></td><td>Gratis</td><td>10 GB</td><td>Apps pequeñas, aprendizaje y producción ligera.</td></tr>
            <tr><td><strong>Developer</strong></td><td>Gratis</td><td>Ilimitado</td><td>Desarrollo y pruebas (todas las funciones Enterprise).</td></tr>
            <tr><td><strong>Standard</strong></td><td>Licencia</td><td>524 PB</td><td>Empresas medianas y sistemas corporativos.</td></tr>
            <tr><td><strong>Enterprise</strong></td><td>Licencia</td><td>524 PB</td><td>Alta disponibilidad crítica, Always On y gran escala.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec grid-2">
        <div class="card card-blue">
          <div class="card-title">⚙️ Paso 1: Instalar SQL Server Express</div>
          <ul>
            <li>1. Descarga el instalador oficial de <strong>SQL Server Express</strong> (o Developer).</li>
            <li>2. Elige instalación <strong>Personalizada</strong> para controlar rutas y seguridad.</li>
            <li>3. Instancia: <code>MSSQLSERVER</code> (por defecto) o <code>SQLEXPRESS</code>.</li>
            <li>4. Autenticación: <strong>Modo Mixto</strong> (Windows + SQL) con clave fuerte para <code>sa</code>.</li>
            <li>5. Intercalación: <code>Modern_Spanish_CI_AS</code>.</li>
          </ul>
        </div>
        <div class="card card-purple">
          <div class="card-title">🖥️ Paso 2: Instalar SSMS (Management Studio)</div>
          <ul>
            <li>1. Descarga <strong>SSMS</strong> gratis desde Microsoft Learn.</li>
            <li>2. Ejecuta el asistente y conéctate a <code>localhost</code> o <code>.\\SQLEXPRESS</code>.</li>
            <li>3. En SSMS 20+, activa <em>Trust Server Certificate</em> en entornos locales sin certificado TLS propio.</li>
          </ul>
        </div>
      </div>

      <div class="sec">
        <h3>6.2 Verificación Rápida en SSMS (T-SQL)</h3>
        <pre class="sql">-- Verificar servidor, versión y edición instalada
SELECT @@SERVERNAME AS Servidor,
       SERVERPROPERTY('Edition') AS Edicion,
       SERVERPROPERTY('ProductVersion') AS Version;</pre>
      </div>
    `
  },
  {
    id: 7,
    label: "Página 7/30",
    html: `
      <div class="page-header">
        <span class="page-kicker">Redes, Puertos y Seguridad Remota</span>
        <span class="page-num-pill">Página 7 / 30</span>
      </div>
      <h2 class="chapter-title">7. Conexiones Remotas, Puertos y Firewall</h2>

      <div class="sec">
        <h3>7.1 Habilitar Conexiones Remotas (5 Pasos)</h3>
        <div class="flow">
          <div class="flow-node blue">1. SSMS<br><small>Allow remote connections</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">2. Config Manager<br><small>Habilitar TCP/IP</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node amber">3. IPAll<br><small>Puerto fijo 1433</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">4. Firewall<br><small>Regla de entrada</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node rose">5. Reiniciar<br><small>Servicio SQL Server</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>7.2 Puertos por Defecto y Seguros en SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Puerto</th><th>Protocolo</th><th>Función y Recomendación de Seguridad</th></tr></thead>
          <tbody>
            <tr><td><strong>1433</strong></td><td>TCP</td><td>Instancia por defecto. Restringir por IP o VPN en producción.</td></tr>
            <tr><td><strong>1434</strong></td><td>UDP</td><td><strong>SQL Server Browser</strong>: resuelve instancias nombradas (<code>SQLEXPRESS</code>).</td></tr>
            <tr><td><strong>1434</strong></td><td>TCP</td><td><strong>DAC</strong> (Dedicated Admin Connection): acceso de emergencia para DBAs.</td></tr>
            <tr><td><strong>Personalizado</strong></td><td>TCP (ej. 51433)</td><td>Cambiar el puerto por defecto y limpiar <em>TCP Dynamic Ports</em> en <code>IPAll</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>7.3 Configuración por T-SQL y Cadena Segura (TLS)</h3>
        <pre class="sql">-- Habilitar acceso remoto en el motor
EXEC sp_configure 'remote access', 1;
RECONFIGURE;

-- Cadena de conexión segura con cifrado TLS obligatorio:
-- Server=mi-servidor,1433;Database=VentasAnalitica360;User Id=app_bi;Encrypt=True;</pre>
      </div>
    `
  },
  {
    id: 8,
    label: "Página 8/30",
    html: `
      <div class="page-header">
        <span class="page-kicker">Administración y Gobierno de Accesos</span>
        <span class="page-num-pill">Página 8 / 30</span>
      </div>
      <h2 class="chapter-title">8. Usuarios, Logins, Roles y Permisos en SQL Server</h2>

      <div class="sec">
        <h3>8.1 Seguridad en Capas: Login vs User</h3>
        <div class="flow">
          <div class="flow-node blue">LOGIN<br><small>Nivel Servidor (Autenticación)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">USER<br><small>Nivel Base de Datos</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">ROLES &amp; PERMISOS<br><small>GRANT / REVOKE / DENY</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>8.2 Roles Fijos Más Importantes</h3>
        <table class="data-table">
          <thead><tr><th>Nivel</th><th>Rol</th><th>Privilegios</th></tr></thead>
          <tbody>
            <tr><td>Servidor</td><td><strong>sysadmin</strong></td><td>Control total del servidor SQL (equivalente a <code>sa</code>).</td></tr>
            <tr><td>Servidor</td><td><strong>dbcreator / securityadmin</strong></td><td>Crear bases de datos / gestionar logins.</td></tr>
            <tr><td>Base de Datos</td><td><strong>db_owner</strong></td><td>Control absoluto dentro de esa base de datos.</td></tr>
            <tr><td>Base de Datos</td><td><strong>db_datareader</strong></td><td>Solo lectura (<code>SELECT</code>) en todas las tablas.</td></tr>
            <tr><td>Base de Datos</td><td><strong>db_datawriter</strong></td><td>Escritura (<code>INSERT, UPDATE, DELETE</code>).</td></tr>
            <tr><td>Base de Datos</td><td><strong>db_ddladmin</strong></td><td>Ejecutar comandos DDL (<code>CREATE, ALTER, DROP</code>).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>8.3 Script de Administración (Principio de Mínimo Privilegio)</h3>
        <pre class="sql">CREATE LOGIN analista_bi WITH PASSWORD = 'ClaveSegura!2026';
USE VentasAnalitica360;
CREATE USER analista_bi FOR LOGIN analista_bi;
ALTER ROLE db_datareader ADD MEMBER analista_bi;
GRANT SELECT ON dbo.Fact_Ventas TO analista_bi;
DENY DELETE ON dbo.Fact_Ventas TO analista_bi; -- DENY siempre prevalece</pre>
      </div>
    `
  },
  {
    id: 9,
    label: "Página 9/30",
    html: `
      <div class="page-header">
        <span class="page-kicker">Masterclass de JOINs • Parte 1</span>
        <span class="page-num-pill">Página 9 / 30</span>
      </div>
      <h2 class="chapter-title">9. Masterclass de JOINs: Venn, LEGO y VentasAnalitica360</h2>

      <div class="sec">
        <img src="assets/joins_lego_venn.jpg" alt="Ilustración SQL JOINs con Bloques LEGO y Diagramas de Venn" style="width:100%;border-radius:8px;border:1px solid #cbd5e1;margin-bottom:8px;">
      </div>

      <div class="sec">
        <h3>9.1 Los 4 JOINs Fundamentales con Casos Reales</h3>
        <table class="data-table">
          <thead><tr><th>Tipo de JOIN</th><th>Teoría de Conjuntos</th><th>Caso Real en VentasAnalitica360</th></tr></thead>
          <tbody>
            <tr><td><strong>INNER JOIN</strong></td><td>Intersección (<code>A ∩ B</code>)</td><td>Solo ventas con cliente y producto válidos (excluye huérfanas).</td></tr>
            <tr><td><strong>LEFT JOIN</strong></td><td>Todo <code>A</code> + coincidencias de <code>B</code></td><td>Todos los 2,000 clientes, tengan o no compras registradas.</td></tr>
            <tr><td><strong>RIGHT JOIN</strong></td><td>Todo <code>B</code> + coincidencias de <code>A</code></td><td>Todos los 50 productos, incluyendo los 5 nunca vendidos (IDs 46–50).</td></tr>
            <tr><td><strong>FULL OUTER JOIN</strong></td><td>Unión total (<code>A ∪ B</code>)</td><td>Auditoría completa: clientes sin compras + ventas sin cliente (<code>NULL</code>).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>9.2 Consulta Real: Ventas Netas por Cliente (INNER JOIN)</h3>
        <pre class="sql">SELECT TOP 5 c.Nombre, c.TipoCliente, p.Producto,
       v.Cantidad, (v.Cantidad * p.PrecioVenta) AS TotalBruto
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Clientes c  ON v.ClienteID  = c.ClienteID
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
WHERE v.EstatusEntrega = 'Entregado';</pre>
      </div>
    `
  },
  {
    id: 10,
    label: "Página 10/30",
    html: `
      <div class="page-header">
        <span class="page-kicker">Masterclass de JOINs • Parte 2</span>
        <span class="page-num-pill">Página 10 / 30</span>
      </div>
      <h2 class="chapter-title">10. JOINs Avanzados: ANTI-JOIN, SELF JOIN y Auditoría</h2>

      <div class="sec grid-2">
        <div>
          <h3>10.1 LEFT ANTI JOIN (Clientes Sin Compras)</h3>
          <p>Detecta el <strong>5% de clientes inactivos</strong> (IDs 1901–2000) para campañas de reactivación.</p>
          <pre class="sql">SELECT c.ClienteID, c.Nombre, c.Ciudad
FROM dbo.Dim_Clientes c
LEFT JOIN dbo.Fact_Ventas v
  ON c.ClienteID = v.ClienteID
WHERE v.VentaID IS NULL;</pre>
        </div>
        <div>
          <h3>10.2 RIGHT ANTI JOIN (Stock Estancado)</h3>
          <p>Detecta los <strong>productos 46–50</strong> (HoloLens 2, Formlabs 3D, etc.) con cero ventas.</p>
          <pre class="sql">SELECT p.ProductoID, p.Producto, p.Stock
FROM dbo.Fact_Ventas v
RIGHT JOIN dbo.Dim_Productos p
  ON v.ProductoID = p.ProductoID
WHERE v.VentaID IS NULL;</pre>
        </div>
      </div>

      <div class="sec">
        <h3>10.3 SELF JOIN (Jerarquía de Vendedores y Supervisores)</h3>
        <p>Une <code>Dim_Vendedores</code> consigo misma usando <code>SupervisorID</code> para construir el organigrama comercial.</p>
        <pre class="sql">SELECT e.Vendedor AS Empleado, e.Zona,
       COALESCE(s.Vendedor, 'Director General (Cima)') AS Supervisor
FROM dbo.Dim_Vendedores e
LEFT JOIN dbo.Dim_Vendedores s
  ON e.SupervisorID = s.VendedorID;</pre>
      </div>

      <div class="takeaways">
        <h4>Resumen de Auditoría con JOINs</h4>
        <ul>
          <li><strong>ANTI-JOIN</strong> (<code>LEFT/RIGHT JOIN ... WHERE IS NULL</code>) es el patrón #1 para detectar registros huérfanos, clientes inactivos e inventario sin rotación.</li>
          <li><strong>SELF JOIN</strong> resuelve jerarquías organizacionales (empleado → jefe) en una sola tabla.</li>
        </ul>
      </div>
    `
  }
];

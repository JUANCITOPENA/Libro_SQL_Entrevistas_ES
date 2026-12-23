// VOLUMEN 5: TIPOS DE DATOS, DDL Y DOMINIO ABSOLUTO DEL CRUD EN T-SQL (Páginas 41 a 50 de 100)
window.SQL_VOL05 = [
  // PÁGINA 41
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 5 • Ingeniería T-SQL • Básico • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Tipos de Datos T-SQL: Precisión, Bytes y Almacenamiento</h2>

      <div class="sec">
        <h3>📘 Definición Formal: El Contrato Físico de Cada Columna</h3>
        <p>Elegir el <strong>tipo de dato</strong> correcto define cuántos bytes ocupa cada fila en las páginas de 8 KB del <em>Buffer Pool</em>, cómo se ordenan los índices B+Tree y si tus cálculos financieros pierden centavos. Usar <code>NVARCHAR(MAX)</code> o <code>FLOAT</code> por comodidad multiplica el I/O en disco y corrompe cierres contables por errores de punto flotante binario (IEEE 754).</p>
      </div>

      <div class="sec">
        <h3>📊 Matriz de Tipos Críticos en SQL Server (Estándar Producción)</h3>
        <table class="data-table">
          <thead><tr><th>Tipo T-SQL</th><th>Tamaño</th><th>Uso Profesional en <code>VentasAnalitica360</code></th><th>Evitar / Trampa</th></tr></thead>
          <tbody>
            <tr><td><code>INT</code> / <code>BIGINT</code></td><td>4 / 8 B</td><td><code>VentaID</code>, <code>ClienteID</code> (<code>INT</code> hasta 2,147M; <code>BIGINT</code> logs masivos).</td><td>No usar <code>BIGINT</code> si basta <code>INT</code> (duplica tamaño de FKs).</td></tr>
            <tr><td><code>DECIMAL(12,2)</code></td><td>5–9 B</td><td><code>PrecioVenta</code>, <code>PrecioCompra</code>, totales monetarios exactos.</td><td><strong>Jamás usar <code>FLOAT/REAL</code> para dinero</strong> (imprecisión).</td></tr>
            <tr><td><code>VARCHAR</code> / <code>NVARCHAR</code></td><td>1 / 2 B×car</td><td><code>VARCHAR</code> códigos ASCII; <code>NVARCHAR</code> tildes, ñ, Unicode.</td><td>Evitar <code>CHAR(200)</code> (rellena espacios) o <code>(MAX)</code> sin necesidad.</td></tr>
            <tr><td><code>DATE</code> / <code>DATETIME2(0)</code></td><td>3 / 6 B</td><td><code>Dim_Tiempo.Fecha</code> y auditorías precisas sin zona horaria.</td><td>Evitar el obsoleto <code>DATETIME</code> (8 B, redondea a .003 s).</td></tr>
            <tr><td><code>UNIQUEIDENTIFIER</code></td><td>16 B</td><td>Tokens externos o sincronización offline (UUIDv7 secuencial).</td><td><code>NEWID()</code> aleatorio fragmenta el índice Clustered.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Inspeccionar Tipos y Precisión Financiera</h3>
        <pre class="sql">-- Comparar precisión exacta DECIMAL vs error binario FLOAT en márgenes
SELECT TOP 2 Producto,
       CAST(PrecioVenta AS DECIMAL(12,2)) AS VentaExacta,
       CAST(PrecioVenta AS FLOAT) * 0.18   AS ITBIS_Float_Riesgo,
       CAST(PrecioVenta * 0.18 AS DECIMAL(12,2)) AS ITBIS_Exacto
FROM dbo.Dim_Productos WHERE ProductoID IN (1, 2);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Producto</th><th>VentaExacta</th><th>ITBIS_Float_Riesgo</th><th>ITBIS_Exacto</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>MacBook Pro 14 M3 Pro</td><td>128000.00</td><td>23040.000000000004</td><td>23040.00</td></tr>
              <tr><td class="rn">2</td><td>Laptop Lenovo ThinkPad T14</td><td>74900.00</td><td>13481.999999999998</td><td>13482.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>DECIMAL garantiza aritmética base-10 exacta en facturación.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (SARGability de Tipos)</div>
          <p>En parámetros y filtros <code>WHERE</code> usa exactamente el mismo tipo de la columna. Comparar un <code>VARCHAR</code> contra un parámetro <code>NVARCHAR</code> provoca <em>Implicit Conversion</em> y anula el <em>Index Seek</em>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Consulta <code>INFORMATION_SCHEMA.COLUMNS</code> en <code>VentasAnalitica360</code> para listar el <code>DATA_TYPE</code> y longitud máxima de todas las columnas de <code>Dim_Productos</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuál es la diferencia práctica entre <code>VARCHAR(100)</code> y <code>NVARCHAR(100)</code> en SQL Server?</strong><br>
        <strong>R:</strong> <code>VARCHAR</code> almacena 1 byte por carácter (ASCII/Code Page); <code>NVARCHAR</code> usa UTF-16 (2 bytes por carácter) para soportar cualquier idioma/emoji, duplicando el espacio si no se usa compresión Unicode.</p>
      </div>
    `
  },
  // PÁGINA 42
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 5 • Integridad Declarativa • Básico • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Restricciones (Constraints) y Columnas Calculadas PERSISTED</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Reglas de Negocio Blindadas en el Motor</h3>
        <p>Las <strong>Restricciones (Constraints)</strong> trasladan la validación crítica desde el código de aplicación hacia el motor de base de datos, impidiendo datos corruptos sin importar si la inserción llega desde una API, un script ETL o SSMS. Complementariamente, las <strong>Columnas Calculadas</strong> derivan valores dinámicos a partir de otras columnas de la misma fila.</p>
      </div>

      <div class="sec">
        <h3>📊 Catálogo de Constraints y Columnas Calculadas</h3>
        <table class="data-table">
          <thead><tr><th>Mecanismo</th><th>Función de Integridad</th><th>Detalle Técnico Bajo el Capó</th></tr></thead>
          <tbody>
            <tr><td><code>NOT NULL</code></td><td>Prohíbe valores ausentes (desconocidos).</td><td>Reduce sobrecarga de validación 3VL en consultas y joins.</td></tr>
            <tr><td><code>UNIQUE</code></td><td>Impide duplicados (ej. SKU o Email).</td><td>Crea automáticamente un <code>NONCLUSTERED UNIQUE INDEX</code>.</td></tr>
            <tr><td><code>CHECK</code></td><td>Valida expresiones booleanas por fila.</td><td>Si evalúa <code>UNKNOWN</code> (<code>NULL</code>), <strong>permite</strong> la fila salvo <code>NOT NULL</code>.</td></tr>
            <tr><td><code>DEFAULT</code></td><td>Asigna un valor si se omite en <code>INSERT</code>.</td><td>Ideal para <code>SYSDATETIME()</code>, estado inicial o banderas <code>EsActivo = 1</code>.</td></tr>
            <tr><td><code>AS (...) PERSISTED</code></td><td>Guarda físicamente el resultado calculado.</td><td>Se recalcula solo al insertar/actualizar y <strong>permite crear índices</strong>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Tabla con Constraints y Margen PERSISTED</h3>
        <pre class="sql">CREATE TABLE dbo.CatalogoPromociones (
    PromoID      INT IDENTITY(1,1) CONSTRAINT PK_Promos PRIMARY KEY,
    CodigoSKU    VARCHAR(20) NOT NULL CONSTRAINT UQ_Promos_SKU UNIQUE,
    PrecioBase   DECIMAL(12,2) NOT NULL CONSTRAINT CK_Promos_Precio CHECK (PrecioBase &gt; 0),
    DescuentoPct DECIMAL(5,2)  NOT NULL CONSTRAINT DF_Promos_Desc DEFAULT (0.00)
                                        CONSTRAINT CK_Promos_Desc CHECK (DescuentoPct BETWEEN 0 AND 50),
    PrecioFinal  AS CAST(PrecioBase * (1 - DescuentoPct / 100.0) AS DECIMAL(12,2)) PERSISTED,
    CreadoEn     DATETIME2(0) NOT NULL CONSTRAINT DF_Promos_Fecha DEFAULT SYSDATETIME()
);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (Simulación tras INSERT)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>PromoID</th><th>CodigoSKU</th><th>PrecioBase</th><th>DescuentoPct</th><th>PrecioFinal</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1</td><td>LAP-M3-PRO</td><td>128000.00</td><td>10.00</td><td>115200.00</td></tr>
              <tr><td class="rn">2</td><td>2</td><td>SRV-DELL-01</td><td>95000.00</td><td>0.00</td><td>95000.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>PrecioFinal es PERSISTED: listo para ser indexado sin costo CPU en lectura.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Nombra Tus Constraints)</div>
          <p>Nunca dejes que SQL Server genere nombres aleatorios como <code>CK__Dim_Produ__3A81B327</code>. Nómbralos explícitamente (<code>CK_Tabla_Regla</code>, <code>DF_Tabla_Col</code>) para poder modificarlos en despliegues CI/CD.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Crea la tabla <code>dbo.CatalogoPromociones</code>, inserta 2 filas omitiendo <code>DescuentoPct</code> y <code>CreadoEn</code>, e intenta luego insertar un descuento de <code>75</code> para provocar el Error 547.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuándo conviene marcar una columna calculada como <code>PERSISTED</code> y qué requisito exige para indexarla?</strong><br>
        <strong>R:</strong> Conviene cuando la fórmula se lee con mucha frecuencia o se filtra en <code>WHERE</code>. Exige que la expresión sea <strong>determinista</strong> (ej. no puede usar <code>GETDATE()</code>).</p>
      </div>
    `
  },
  // PÁGINA 43
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 5 • Lenguaje de Definición (DDL) • Básico • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. DDL (CREATE, ALTER, DROP) y Comparativa DELETE vs TRUNCATE vs DROP</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Estructura del Esquema y Borrado de Datos</h3>
        <p>El sublenguaje <strong>DDL (Data Definition Language)</strong> crea, evoluciona y destruye los objetos estructurales de la base de datos (<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>TRUNCATE</code>). En entrevistas técnicas es un clásico distinguir cómo operan internamente <code>DELETE</code> (DML), <code>TRUNCATE</code> (DDL) y <code>DROP</code> (DDL) sobre el Transaction Log, el contador <code>IDENTITY</code> y los permisos.</p>
      </div>

      <div class="sec">
        <h3>📊 Comparativa Definitiva: DELETE vs. TRUNCATE vs. DROP</h3>
        <table class="data-table">
          <thead><tr><th>Criterio Interno</th><th><code>DELETE FROM Tabla</code></th><th><code>TRUNCATE TABLE Tabla</code></th><th><code>DROP TABLE Tabla</code></th></tr></thead>
          <tbody>
            <tr><td><strong>Categoría</strong></td><td>DML (Manipulación)</td><td>DDL (Definición)</td><td>DDL (Definición)</td></tr>
            <tr><td><strong>Filtro <code>WHERE</code></strong></td><td><strong>Sí</strong> (borra filas específicas).</td><td><strong>No</strong> (vacía toda la tabla).</td><td><strong>No</strong> (destruye tabla + datos).</td></tr>
            <tr><td><strong>Transaction Log</strong></td><td>Registra <strong>cada fila borrada</strong> (lento en millones).</td><td>Solo registra <strong>desasignación de páginas/extents</strong> (instantáneo).</td><td>Solo libera metadatos y páginas en el catálogo.</td></tr>
            <tr><td><strong>Reinicia <code>IDENTITY</code></strong></td><td>No (mantiene el último contador).</td><td><strong>Sí</strong> (vuelve al valor semilla inicial).</td><td>N/A (el objeto deja de existir).</td></tr>
            <tr><td><strong>Triggers / Rollback</strong></td><td>Dispara Triggers <code>DELETE</code> • <strong>Sí</strong> hace <code>ROLLBACK</code>.</td><td>No dispara Triggers • <strong>Sí</strong> hace <code>ROLLBACK</code> dentro de <code>BEGIN TRAN</code>.</td><td>No dispara Triggers • <strong>Sí</strong> hace <code>ROLLBACK</code> en SQL Server.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Ciclo de Vida DDL Seguro con Verificación</h3>
        <pre class="sql">-- 1. Crear tabla temporal física de auditoría
CREATE TABLE dbo.LogAuditoria (LogID INT IDENTITY(1,1) PRIMARY KEY, Evento NVARCHAR(100));
-- 2. Evolucionar estructura sin perder datos existentes
ALTER TABLE dbo.LogAuditoria ADD FechaEvento DATETIME2(0) NOT NULL DEFAULT SYSDATETIME();
-- 3. Vaciar tabla ultrarrápido reiniciando IDENTITY (requiere no tener FKs apuntándole)
TRUNCATE TABLE dbo.LogAuditoria;
-- 4. Eliminar objeto de forma idempotente (SQL Server 2016+)
DROP TABLE IF EXISTS dbo.LogAuditoria;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span>Results</span><span class="ssms-tab-active">Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Mensaje de Ejecución DDL en SSMS</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Commands completed successfully. (CREATE → ALTER → TRUNCATE → DROP IF EXISTS)</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Nota: En SQL Server, TRUNCATE y DROP SÍ son transaccionales (pueden revertirse con ROLLBACK).</span><span>0 errors</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Mito de TRUNCATE)</div>
          <p>En Oracle, los DDL emiten commit implícito; en <strong>SQL Server NO</strong>. Si ejecutas <code>BEGIN TRAN; TRUNCATE TABLE Fact_Ventas;</code> por error, un <code>ROLLBACK</code> recupera el 100% de las filas.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Crea una copia <code>SELECT * INTO dbo.TmpProductos FROM dbo.Dim_Productos;</code>, borra todo con <code>DELETE</code> e inserta 1 fila (mira su ID), luego haz <code>TRUNCATE</code> y observa cómo reinicia.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué SQL Server bloquea <code>TRUNCATE TABLE Dim_Clientes</code> cuando existe una Foreign Key desde <code>Fact_Ventas</code>, aunque <code>Fact_Ventas</code> esté vacía?</strong><br>
        <strong>R:</strong> Porque <code>TRUNCATE</code> no escanea filas para validar integridad referencial (como sí hace <code>DELETE</code>); por seguridad prohíbe truncar cualquier tabla referenciada por una FK activa.</p>
      </div>
    `
  },
  // PÁGINA 44
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 5 • CRUD: Operación CREATE • Básico • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. INSERT Maestro: Simple, Múltiple, INSERT...SELECT y OUTPUT</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Ingesta Atómica de Registros</h3>
        <p>La sentencia <strong>INSERT</strong> agrega nuevas filas a una tabla. Especificar siempre la lista explícita de columnas protege tus aplicaciones contra fallos cuando se añaden columnas nuevas mediante <code>ALTER TABLE</code>. Además, usar inserciones multi-fila y la cláusula <code>OUTPUT INSERTED</code> reduce drásticamente los viajes de red entre tu backend y SQL Server.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Patrones de Inserción</h3>
        <div class="flow">
          <div class="flow-node blue">1. INSERT Simple<br><small>1 fila + OUTPUT ID</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">2. Multi-Row VALUES<br><small>Hasta 1,000 filas/lote</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">3. INSERT ... SELECT<br><small>Carga masiva Set-Based</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">4. SELECT ... INTO<br><small>Crea tabla + copia</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 3 Ejemplos Reales en VentasAnalitica360</h3>
        <pre class="sql">-- EJEMPLO 1: INSERT Simple capturando ID autogenerado en la misma consulta con OUTPUT
INSERT INTO dbo.Dim_Productos (Producto, Categoria, PrecioCompra, PrecioVenta, Stock)
OUTPUT INSERTED.ProductoID, INSERTED.Producto, INSERTED.PrecioVenta
VALUES ('Router MikroTik RB5009', 'Redes', 9800.00, 14500.00, 12);

-- EJEMPLO 2: INSERT Múltiple atómico (1 solo round-trip de red)
INSERT INTO dbo.Dim_Vendedores (Vendedor, Zona, SupervisorID)
VALUES ('Camila Méndez', 'Este', 2), ('Rafael Ortiz', 'Sur', 3);

-- EJEMPLO 3: INSERT ... SELECT para poblar tabla de campaña VIP
INSERT INTO dbo.Clientes_VIP_Log (ClienteID, Nombre, Ciudad)
SELECT ClienteID, Nombre, Ciudad FROM dbo.Dim_Clientes WHERE TipoCliente = 'Enterprise';</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (OUTPUT Ejemplo 1)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ProductoID</th><th>Producto</th><th>PrecioVenta</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>51</td><td>Router MikroTik RB5009</td><td>14500.00</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>OUTPUT INSERTED devuelve el IDENTITY real antes de cualquier trigger posterior.</span><span>(1 row affected)</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (SELECT MAX(id)+1 Prohibido)</div>
          <p>Jamás calcules el próximo ID con <code>SELECT MAX(ID)+1</code>: bajo concurrencia dos usuarios obtienen el mismo número (Error 2627). Usa siempre <code>IDENTITY(1,1)</code> + <code>OUTPUT INSERTED</code> o <code>SCOPE_IDENTITY()</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Crea una tabla temporal <code>#TopLaptops</code> y usa <code>INSERT INTO #TopLaptops ... SELECT</code> para copiar los 5 productos más caros de la categoría <code>Computadoras</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué diferencia crítica existe entre <code>@@IDENTITY</code>, <code>SCOPE_IDENTITY()</code> y <code>OUTPUT INSERTED</code>?</strong><br>
        <strong>R:</strong> <code>@@IDENTITY</code> devuelve el último ID generado en cualquier ámbito (si hay un trigger que inserta en otra tabla, devuelve el ID del trigger). <code>SCOPE_IDENTITY()</code> se limita al ámbito actual; <code>OUTPUT INSERTED</code> funciona incluso con múltiples filas.</p>
      </div>
    `
  },
  // PÁGINA 45
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 5 • CRUD: Operación READ • Básico • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. SELECT y WHERE Avanzado: Proyecciones, NULLs y Cortocircuito</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Recuperación Precisa sin Desperdiciar I/O</h3>
        <p>La dupla <strong>SELECT / WHERE</strong> define <em>qué columnas</em> proyectas y <em>qué filas</em> sobreviven al filtro. Usar <code>SELECT *</code> en producción obliga al motor a leer columnas pesadas innecesarias e impide aprovechar índices de cobertura (<em>Covering Indexes</em>). Asimismo, dominar el comportamiento de <code>NULL</code> (lógica trivaluada) evita errores silenciosos en filtros y cálculos.</p>
      </div>

      <div class="sec">
        <h3>📊 Reglas de Oro en Proyecciones y Filtros WHERE</h3>
        <table class="data-table">
          <thead><tr><th>Patrón T-SQL</th><th>Comportamiento en SQL Server</th><th>Recomendación</th></tr></thead>
          <tbody>
            <tr><td><code>IS NULL</code> / <code>IS NOT NULL</code></td><td>Única forma válida de filtrar valores ausentes.</td><td>Jamás uses <code>= NULL</code> o <code>&lt;&gt; NULL</code> (siempre dan <code>UNKNOWN</code>).</td></tr>
            <tr><td><code>COALESCE(a, b, 'N/A')</code></td><td>Estándar ANSI; evalúa argumentos en orden hasta hallar el primer no-NULL.</td><td><code>ISNULL(a, b)</code> es más corto pero específico de T-SQL (hereda tipo de <code>a</code>).</td></tr>
            <tr><td>Cortocircuito lógico</td><td>SQL Server <strong>NO garantiza</strong> orden de evaluación izquierda→derecha en <code>WHERE</code>.</td><td>El optimizador reordena predicados por costo; protege divisiones con <code>NULLIF(x, 0)</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 3 Ejemplos Reales en VentasAnalitica360</h3>
        <pre class="sql">-- EJEMPLO 1: Proyección con expresiones calculadas y alias de negocio
SELECT TOP 2 Producto, Categoria, (PrecioVenta - PrecioCompra) AS GananciaRD
FROM dbo.Dim_Productos WHERE Stock &gt; 0;

-- EJEMPLO 2: Manejo seguro de NULLs en ventas huérfanas con COALESCE
SELECT TOP 2 VentaID, COALESCE(CAST(ClienteID AS VARCHAR(10)), 'SIN CLIENTE') AS ClienteRef, EstatusEntrega
FROM dbo.Fact_Ventas WHERE ClienteID IS NULL;

-- EJEMPLO 3: Evitar error de división por cero con NULLIF en WHERE/SELECT
SELECT TOP 2 Producto, PrecioVenta / NULLIF(Stock, 0) AS ValorPorUnidadStock
FROM dbo.Dim_Productos WHERE Categoria = 'Software' AND Stock &gt; 0;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (Ejemplo 2)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VentaID</th><th>ClienteRef</th><th>EstatusEntrega</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>5188</td><td>SIN CLIENTE</td><td>Entregado</td></tr>
              <tr><td class="rn">2</td><td>5194</td><td>SIN CLIENTE</td><td>Entregado</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>IS NULL detectó las ventas huérfanas y COALESCE las etiquetó limpiamente.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Trampa del Cortocircuito)</div>
          <p>En C#/JS <code>if (x != 0 &amp;&amp; 10/x &gt; 2)</code> es seguro; en SQL Server el optimizador puede evaluar <code>10/x</code> primero y lanzar Error 8134. Usa siempre <code>NULLIF(x, 0)</code> o <code>CASE</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Cuenta cuántas filas en <code>Fact_Ventas</code> tienen <code>ProductoID IS NULL</code> o <code>ClienteID IS NULL</code> usando un único <code>SELECT</code> con <code>WHERE</code> compuesto.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué diferencia técnica hay entre <code>ISNULL(col, 'valor')</code> y <code>COALESCE(col, 'valor')</code> en T-SQL?</strong><br>
        <strong>R:</strong> <code>ISNULL</code> toma el tipo/longitud del primer argumento (puede truncar si es <code>VARCHAR(3)</code>) y solo acepta 2 parámetros; <code>COALESCE</code> es estándar ANSI, acepta N argumentos y usa el tipo de mayor precedencia.</p>
      </div>
    `
  },
  // PÁGINA 46
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 5 • Expresiones y Filtros • Básico • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Operadores T-SQL: Aritméticos, Lógicos, BETWEEN, IN y LIKE</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Precedencia y Búsqueda por Rangos y Patrones</h3>
        <p>Los <strong>operadores</strong> permiten construir predicados complejos en <code>WHERE</code> y métricas en <code>SELECT</code>. Entender la <strong>precedencia lógica</strong> (<code>NOT</code> &gt; <code>AND</code> &gt; <code>OR</code>) y la diferencia entre comodines al inicio vs. al final en <code>LIKE</code> marca la línea entre una consulta de 2 ms y un escaneo completo de tabla.</p>
      </div>

      <div class="sec">
        <h3>📊 Mapa de Operadores y Comodines en SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Familia</th><th>Operadores / Comodines</th><th>Comportamiento y Regla Clave</th></tr></thead>
          <tbody>
            <tr><td><strong>Aritméticos</strong></td><td><code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code> (módulo)</td><td>Dividir <code>INT / INT</code> devuelve <code>INT</code> (<code>5/2 = 2</code>; usa <code>5.0/2</code> para decimales).</td></tr>
            <tr><td><strong>Comparación</strong></td><td><code>=</code>, <code>&lt;&gt;</code> (ó <code>!=</code>), <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code></td><td><code>&lt;&gt;</code> es estándar ANSI-92; evita aplicar funciones a la columna izquierda.</td></tr>
            <tr><td><strong>Rangos/Listas</strong></td><td><code>BETWEEN a AND b</code> • <code>IN (v1, v2)</code></td><td><code>BETWEEN</code> es <strong>inclusivo</strong> (<code>&gt;= a AND &lt;= b</code>). Cuidado con fechas con hora.</td></tr>
            <tr><td><strong>Patrones <code>LIKE</code></strong></td><td><code>%</code> (0+ cars) • <code>_</code> (1 car) • <code>[A-C]</code> • <code>[^A]</code></td><td><code>LIKE 'Mac%'</code> usa índice (SARGable); <code>LIKE '%Pro'</code> fuerza Index Scan.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplos T-SQL: Precedencia, BETWEEN y Comodines Avanzados</h3>
        <pre class="sql">-- 1. Paréntesis obligatorios al mezclar AND y OR (evita traer otras categorías)
SELECT TOP 3 Producto, Categoria, PrecioVenta
FROM dbo.Dim_Productos
WHERE (Categoria = 'Redes' OR Categoria = 'Servidores')
  AND PrecioVenta BETWEEN 15000 AND 100000
  AND Producto LIKE '[A-S]%'; -- Productos cuyo nombre empieza entre A y S</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Producto</th><th>Categoria</th><th>PrecioVenta</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Switch Cisco Catalyst 24P</td><td>Redes</td><td>42500.00</td></tr>
              <tr><td class="rn">2</td><td>Firewall Fortinet FortiGate 60F</td><td>Redes</td><td>58000.00</td></tr>
              <tr><td class="rn">3</td><td>Servidor HPE ProLiant ML30</td><td>Servidores</td><td>92000.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Comodín [A-S]% es exclusivo de T-SQL y permite rangos de caracteres por posición.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Trampa BETWEEN en Fechas)</div>
          <p>Si usas <code>WHERE Fecha BETWEEN '2025-01-01' AND '2025-01-31'</code> sobre un <code>DATETIME2</code>, perderás las ventas del 31 después de medianoche (00:00:00). Usa el patrón semiabierto: <code>&gt;= '2025-01-01' AND &lt; '2025-02-01'</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Busca en <code>Dim_Clientes</code> todos los clientes cuyo <code>Nombre</code> empiece con vocal (<code>[AEIOU]%</code>) y su <code>TipoCliente</code> esté <code>IN ('Corporativo', 'Enterprise')</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué devuelve <code>SELECT 7 / 2</code> en SQL Server y cómo evitas errores silenciosos al calcular porcentajes?</strong><br>
        <strong>R:</strong> Devuelve <code>3</code> (división entera truncada). Para obtener <code>3.5</code> debes convertir al menos un operando a decimal: <code>7 * 1.0 / 2</code> o <code>CAST(col AS DECIMAL(12,2))</code>.</p>
      </div>
    `
  },
  // PÁGINA 47
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 5 • Presentación y Paginación • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Ordenamiento y Paginación: ORDER BY, DISTINCT, TOP WITH TIES y OFFSET-FETCH</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Sin ORDER BY el Orden No Existe</h3>
        <p>En el modelo relacional una tabla es un conjunto matemático sin orden garantizado. SQL Server solo garantiza el orden de salida si especificas <strong>ORDER BY</strong> en la consulta externa. Además, controlar empates con <code>WITH TIES</code> y paginar APIs con <code>OFFSET ... FETCH NEXT</code> es esencial para backends modernos.</p>
      </div>

      <div class="sec">
        <h3>📊 Técnicas de Dedup, Límites y Paginación</h3>
        <table class="data-table">
          <thead><tr><th>Cláusula</th><th>Comportamiento</th><th>Consideración de Rendimiento</th></tr></thead>
          <tbody>
            <tr><td><code>SELECT DISTINCT</code></td><td>Elimina filas duplicadas de la proyección final.</td><td>Requiere operador <code>Sort</code> o <code>Hash Match</code>; no lo uses para tapar un mal JOIN.</td></tr>
            <tr><td><code>TOP (N) WITH TIES</code></td><td>Si el puesto N empata en el <code>ORDER BY</code>, incluye los empatados.</td><td>Exige obligatoriamente <code>ORDER BY</code>; ideal para rankings justos.</td></tr>
            <tr><td><code>OFFSET x ROWS FETCH NEXT y ROWS ONLY</code></td><td>Salta <code>x</code> filas y devuelve las siguientes <code>y</code> (SQL 2012+).</td><td>En páginas muy profundas (<code>OFFSET 500000</code>) se vuelve lento; usa <em>Keyset Pagination</em> (<code>WHERE ID &gt; @UltimoID</code>).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Paginación Real de Catálogo en VentasAnalitica360</h3>
        <pre class="sql">-- Página 2 del catálogo ordenado por mayor precio (10 productos por página)
DECLARE @Pagina INT = 2, @Tamano INT = 3;

SELECT ProductoID, Producto, Categoria, PrecioVenta
FROM dbo.Dim_Productos
ORDER BY PrecioVenta DESC, ProductoID ASC -- Desempate determinista obligatorio
OFFSET (@Pagina - 1) * @Tamano ROWS
FETCH NEXT @Tamano ROWS ONLY;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (Página 2: filas 4–6)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ProductoID</th><th>Producto</th><th>Categoria</th><th>PrecioVenta</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>12</td><td>Servidor HPE ProLiant ML30</td><td>Servidores</td><td>92000.00</td></tr>
              <tr><td class="rn">2</td><td>3</td><td>Laptop Lenovo ThinkPad T14</td><td>Computadoras</td><td>74900.00</td></tr>
              <tr><td class="rn">3</td><td>18</td><td>Firewall Fortinet FortiGate 60F</td><td>Redes</td><td>58000.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Desempate por ProductoID garantiza que ningún producto se repita entre páginas.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Orden Determinista)</div>
          <p>En <code>OFFSET-FETCH</code> agrega siempre la PK al final del <code>ORDER BY</code> (ej. <code>ORDER BY PrecioVenta DESC, ProductoID ASC</code>). Si hay precios empatados sin desempate, las páginas pueden repetir filas.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta <code>SELECT TOP (3) WITH TIES Producto, Stock FROM dbo.Dim_Productos ORDER BY Stock DESC;</code> y verifica si devuelve más de 3 filas cuando el máximo stock se repite.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué falla <code>OFFSET 1000000 ROWS FETCH NEXT 20 ROWS ONLY</code> en tablas gigantes y cómo se resuelve?</strong><br>
        <strong>R:</strong> Porque SQL Server igual tiene que leer y descartar 1,000,000 de filas en cada salto. Se resuelve con <strong>Keyset Pagination</strong> (<code>WHERE VentaID &lt; @UltimoVentaID ORDER BY VentaID DESC</code>) con un <em>Index Seek</em> en O(log n).</p>
      </div>
    `
  },
  // PÁGINA 48
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 5 • CRUD: Operación UPDATE • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. UPDATE Maestro: Condicional CASE, UPDATE con JOIN y OUTPUT</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Mutación Segura y Trazable de Datos</h3>
        <p>La sentencia <strong>UPDATE</strong> modifica columnas existentes. Todo ingeniero Senior sigue una regla sagrada: <strong>probar primero la cláusula <code>WHERE</code> con un <code>SELECT</code></strong> y envolver actualizaciones críticas en <code>BEGIN TRAN</code>. Con la sintaxis T-SQL de <code>UPDATE ... FROM ... JOIN</code> y <code>OUTPUT DELETED/INSERTED</code> puedes cruzar dimensiones y auditar el "antes y después" en una sola operación atómica.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Tablas Virtuales DELETED e INSERTED</h3>
        <div class="flow">
          <div class="flow-node blue">1. Lock Update (U)<br><small>Ubica filas en B+Tree</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">2. DELETED (RAM)<br><small>Guarda valor antiguo</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">3. INSERTED (RAM)<br><small>Guarda valor nuevo</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">4. OUTPUT / WAL<br><small>Log .ldf + Auditoría</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 3 Ejemplos Reales en VentasAnalitica360</h3>
        <pre class="sql">-- EJEMPLO 1: UPDATE Condicional con CASE en una sola pasada
UPDATE dbo.Dim_Productos
SET PrecioVenta = CASE WHEN Categoria = 'Software' THEN PrecioVenta * 1.08 ELSE PrecioVenta * 1.03 END;

-- EJEMPLO 2: UPDATE con JOIN (aplicar 10% descuento a clientes Corporativos)
UPDATE v SET v.Descuento = 10.00
FROM dbo.Fact_Ventas v INNER JOIN dbo.Dim_Clientes c ON v.ClienteID = c.ClienteID
WHERE c.TipoCliente = 'Corporativo' AND v.EstatusEntrega = 'Entregado';

-- EJEMPLO 3: UPDATE auditando valor anterior y nuevo en vivo con OUTPUT
UPDATE dbo.Dim_Productos SET PrecioVenta = PrecioVenta + 1500.00
OUTPUT INSERTED.ProductoID, DELETED.PrecioVenta AS Antes, INSERTED.PrecioVenta AS Despues
WHERE ProductoID = 1;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (OUTPUT Ejemplo 3)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ProductoID</th><th>Antes</th><th>Despues</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>1</td><td>128000.00</td><td>129500.00</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>DELETED e INSERTED permiten auditar precios sin escribir triggers pesados.</span><span>(1 row affected)</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Intercambio de Valores)</div>
          <p>En SQL Server <code>UPDATE T SET A = B, B = A;</code> funciona atómicamente sin variable auxiliar: todas las expresiones del lado derecho leen el estado <strong>previo</strong> al <code>UPDATE</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Dentro de un <code>BEGIN TRAN</code>, usa <code>UPDATE ... OUTPUT</code> para subir 5% el <code>PrecioVenta</code> de la categoría <code>Redes</code>, verifica el resultado y ejecuta <code>ROLLBACK</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué en un <code>UPDATE</code> con <code>JOIN</code> es obligatorio usar un alias después de <code>UPDATE</code> (ej. <code>UPDATE v SET ... FROM Fact_Ventas v</code>)?</strong><br>
        <strong>R:</strong> Porque si repites el nombre completo de la tabla en ambos sitios, SQL Server puede lanzar ambigüedad o intentar un self-join inválido; el alias deja inequívoco qué tabla recibe la escritura.</p>
      </div>
    `
  },
  // PÁGINA 49
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 5 • CRUD: Operación DELETE • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. DELETE Maestro: Borrado por Lotes TOP(N), JOIN y Soft Delete</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Eliminación Segura sin Congelar Producción</h3>
        <p>Ejecutar un <code>DELETE</code> masivo sobre millones de filas llena el Transaction Log (<code>.ldf</code>) y dispara <strong>Lock Escalation</strong> (bloqueo exclusivo de toda la tabla a partir de 5,000 locks). En entornos enterprise se aplican tres técnicas: borrado incremental por lotes (<code>TOP (N)</code>), eliminación cruzada mediante <code>JOIN</code> y borrado lógico (<strong>Soft Delete</strong>).</p>
      </div>

      <div class="sec">
        <h3>📊 Estrategias de Eliminación en Entornos Reales</h3>
        <table class="data-table">
          <thead><tr><th>Patrón</th><th>Cuándo Usarlo</th><th>Impacto en Auditoría y Concurrencia</th></tr></thead>
          <tbody>
            <tr><td><strong>Borrado por Lotes <code>TOP (4000)</code></strong></td><td>Purgar millones de registros históricos sin tumbar el sistema.</td><td>Mantiene cada transacción bajo el umbral de 5,000 locks y libera el Log.</td></tr>
            <tr><td><strong><code>DELETE ... FROM ... JOIN</code></strong></td><td>Borrar hechos basados en atributos de otra tabla dimensional.</td><td>Más claro y rápido que subconsultas correlacionadas fila por fila.</td></tr>
            <tr><td><strong>Soft Delete (<code>EsActivo = 0</code>)</strong></td><td>Entidades con historial legal/contable (clientes, facturas).</td><td>Preserva integridad referencial; exige filtrar <code>WHERE EsActivo = 1</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 3 Ejemplos Reales en VentasAnalitica360</h3>
        <pre class="sql">-- EJEMPLO 1: Borrado por lotes seguros (evita Lock Escalation y llena menos el .ldf)
WHILE 1 = 1
BEGIN
    DELETE TOP (4000) FROM dbo.Fact_Ventas WHERE EstatusEntrega = 'Cancelado' AND FechaID &lt; 100;
    IF @@ROWCOUNT = 0 BREAK;
END

-- EJEMPLO 2: DELETE con JOIN (eliminar ventas de prueba de clientes específicos)
DELETE v FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Clientes c ON v.ClienteID = c.ClienteID
WHERE c.Nombre LIKE 'TEST_%';

-- EJEMPLO 3: Soft Delete con auditoría (en vez de DELETE físico)
UPDATE dbo.Dim_Clientes SET TipoCliente = 'Inactivo' WHERE ClienteID BETWEEN 1995 AND 2000;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span>Results</span><span class="ssms-tab-active">Messages (Lotes)</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Salida del Bucle por Lotes en SSMS</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>(104 rows affected) → @@ROWCOUNT &gt; 0 → Siguiente iteración</td></tr>
              <tr><td class="rn">2</td><td>(0 rows affected) → @@ROWCOUNT = 0 → BREAK ✔</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Cero bloqueos globales de tabla durante la depuración.</span><span>Completed</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (SELECT Before DELETE)</div>
          <p>Escribe primero <code>SELECT * FROM ... WHERE ...</code>, sombrea y ejecuta en SSMS para ver exactamente cuántas filas coinciden, y recién entonces cambia <code>SELECT *</code> por <code>DELETE</code> dentro de <code>BEGIN TRAN</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Dentro de <code>BEGIN TRAN</code>, elimina usando <code>DELETE ... OUTPUT DELETED.VentaID</code> las ventas con <code>Cantidad = 0</code> o <code>ClienteID IS NULL</code>, revisa cuántos IDs salieron y haz <code>ROLLBACK</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cómo borrarías 20 millones de filas de una tabla de logs en producción sin bloquear a los usuarios activos?</strong><br>
        <strong>R:</strong> Con un bucle <code>WHILE</code> usando <code>DELETE TOP (4000)</code> (debajo del umbral de 5,000 de Lock Escalation), haciendo pausas breves si es necesario y respaldando el Transaction Log en modo FULL.</p>
      </div>
    `
  },
  // PÁGINA 50
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 5 • CRUD: Sincronización Atómica • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. MERGE (UPSERT) Maestro: WHEN MATCHED, NOT MATCHED y HOLDLOCK</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Insertar, Actualizar y Borrar en Una Sola Sentencia</h3>
        <p>La sentencia <strong>MERGE</strong> (estándar ANSI SQL:2003) sincroniza una tabla destino (<em>Target</em>) contra un origen (<em>Source</em>, tabla o CTE) comparando una llave de cruce: si coincide actualiza (<code>WHEN MATCHED</code>), si falta en destino inserta (<code>WHEN NOT MATCHED BY TARGET</code>) y si sobra en destino puede borrarlo (<code>WHEN NOT MATCHED BY SOURCE</code>).</p>
      </div>

      <div class="sec">
        <h3>⚙️ Flujo de Decisión del Motor MERGE</h3>
        <div class="flow">
          <div class="flow-node blue">Source vs Target<br><small>ON T.ID = S.ID</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">WHEN MATCHED<br><small>UPDATE cambios</small></div><span class="flow-arrow">•</span>
          <div class="flow-node green">NOT MATCHED TARGET<br><small>INSERT nuevos</small></div><span class="flow-arrow">•</span>
          <div class="flow-node rose">NOT MATCHED SOURCE<br><small>DELETE / Desactivar</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Sincronización ETL Segura con HOLDLOCK y $action</h3>
        <pre class="sql">MERGE INTO dbo.Dim_Productos WITH (HOLDLOCK) AS T
USING (VALUES
    (1,  'MacBook Pro 14 M3 Pro', 'Computadoras', 96000.00, 129900.00, 48),
    (52, 'Monitor LG UltraWide 34', 'Monitores',  19500.00,  28900.00, 20)
) AS S (ProductoID, Producto, Categoria, PrecioCompra, PrecioVenta, Stock)
ON T.ProductoID = S.ProductoID
WHEN MATCHED AND (T.PrecioVenta &lt;&gt; S.PrecioVenta OR T.Stock &lt;&gt; S.Stock) THEN
    UPDATE SET T.PrecioVenta = S.PrecioVenta, T.Stock = S.Stock
WHEN NOT MATCHED BY TARGET THEN
    INSERT (Producto, Categoria, PrecioCompra, PrecioVenta, Stock)
    VALUES (S.Producto, S.Categoria, S.PrecioCompra, S.PrecioVenta, S.Stock)
OUTPUT $action AS AccionEjecutada, INSERTED.Producto, INSERTED.PrecioVenta;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (OUTPUT $action)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>AccionEjecutada</th><th>Producto</th><th>PrecioVenta</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>UPDATE</td><td>MacBook Pro 14 M3 Pro</td><td>129900.00</td></tr>
              <tr><td class="rn">2</td><td>INSERT</td><td>Monitor LG UltraWide 34</td><td>28900.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Nota: Punto y coma (;) obligatorio al final de toda sentencia MERGE en T-SQL.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Race Conditions en MERGE)</div>
          <p>Bajo alta concurrencia, <code>MERGE</code> sin hint puede sufrir duplicados de PK (Error 2627). Agrega siempre <code>WITH (HOLDLOCK)</code> en la tabla destino o usa el patrón clásico <code>UPDATE</code> + <code>INSERT</code> dentro de <code>SERIALIZABLE</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>En <code>WHEN MATCHED</code>, agrega el filtro <code>AND T.PrecioVenta &lt;&gt; S.PrecioVenta</code> para comprobar que SQL Server evita escrituras inútiles cuando el precio no cambió.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué precaución crítica de concurrencia debes tomar al usar <code>MERGE</code> en SQL Server en sistemas transaccionales (OLTP)?</strong><br>
        <strong>R:</strong> Usar <code>WITH (HOLDLOCK)</code> en el Target (equivale a aislamiento <code>SERIALIZABLE</code> sobre las llaves buscadas) para evitar que dos hilos concurrentes evalúen <code>NOT MATCHED</code> al mismo tiempo y choquen en el <code>INSERT</code>.</p>
      </div>
    `
  }
];

// VOLUMEN 2: MODELADO DE DATOS Y NORMALIZACIÓN PROFUNDA (Páginas 11 a 20 de 100)
window.SQL_VOL02 = [
  // PÁGINA 11
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 2 • Modelado de Datos • Básico • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Modelado Conceptual, Lógico y Físico (Cardinalidades)</h2>

      <div class="sec">
        <h3>📘 Las 3 Capas del Diseño de Bases de Datos</h3>
        <p>Antes de escribir un solo <code>CREATE TABLE</code>, un arquitecto diseña en 3 niveles progresivos de abstracción para alinear a negocio, desarrolladores y DBAs sin retrabajo:</p>
        <div class="flow">
          <div class="flow-node blue">1. Conceptual<br><small>Entidades de negocio (ERD)</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">2. Lógico<br><small>Atributos, PK, FK, 3FN</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">3. Físico (SQL Server)<br><small>Tipos T-SQL, Índices, Filegroups</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>🔗 Cardinalidades y Resolución de Relaciones N:M (Tabla Puente)</h3>
        <table class="data-table">
          <thead><tr><th>Cardinalidad</th><th>Regla de Negocio</th><th>Implementación Física en SQL Server</th></tr></thead>
          <tbody>
            <tr><td><strong>1 : 1</strong></td><td>Un usuario tiene exactamente un perfil extendido.</td><td>FK con restricción <code>UNIQUE</code> (o misma PK).</td></tr>
            <tr><td><strong>1 : N</strong></td><td>Un cliente realiza muchas ventas (<code>Dim_Clientes → Fact_Ventas</code>).</td><td>La FK siempre vive en el lado <strong>N (muchos)</strong>.</td></tr>
            <tr><td><strong>N : M</strong></td><td>Un pedido tiene muchos productos y un producto está en muchos pedidos.</td><td><strong>Tabla Puente</strong> (<code>PedidoProducto</code>) con 2 FKs + PK compuesta.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Implementación Física de una Tabla Puente (N:M)</h3>
        <pre class="sql">CREATE TABLE dbo.PedidoProducto (
    PedidoID   INT NOT NULL,
    ProductoID INT NOT NULL REFERENCES dbo.Dim_Productos(ProductoID),
    Cantidad   INT NOT NULL CHECK (Cantidad > 0),
    CONSTRAINT PK_PedidoProducto PRIMARY KEY (PedidoID, ProductoID)
);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>PedidoID</th><th>ProductoID</th><th>Cantidad</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>9001</td><td>1</td><td>2</td></tr>
              <tr><td class="rn">2</td><td>9001</td><td>40</td><td>5</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>PK compuesta impide repetir el mismo producto dos veces en el mismo pedido.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Diseño Físico)</div>
          <p>En el modelo físico, ordena las columnas fijas (<code>INT, DATE</code>) antes que las variables (<code>NVARCHAR</code>) y nombra siempre tus constraints explícitamente (<code>PK_</code>, <code>FK_</code>, <code>CK_</code>).</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Diseña la tabla puente <code>VendedorZona</code> para permitir que un vendedor atienda múltiples zonas simultáneamente (relación N:M).</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué las bases de datos relacionales no permiten implementar una relación N:M directamente sin tabla puente?</strong><br>
        <strong>R:</strong> Porque obligaría a almacenar múltiples IDs en una sola celda (violando 1FN) o repetir columnas (<code>Prod1, Prod2...</code>), destruyendo la integridad referencial y los índices.</p>
      </div>
    `
  },
  // PÁGINA 12
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 2 • Llaves e Identidad • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Llaves Primarias (PK): IDENTITY, SEQUENCE y UUIDv7</h2>

      <div class="sec">
        <h3>🔑 Llave Natural vs. Llave Surrogada (Subrogada)</h3>
        <p>Una <strong>Llave Natural</strong> tiene significado de negocio (ej. Cédula, RNC, Código SKU), pero si cambia obliga a actualizar millones de filas hijas. Una <strong>Llave Surrogada</strong> es un entero artificial inmutable (<code>ClienteID INT IDENTITY(1,1)</code>) que acelera <code>JOINs</code> e índices B+Tree.</p>
        <table class="data-table">
          <thead><tr><th>Estrategia</th><th>Tamaño</th><th>Ordenado (B+Tree)</th><th>Cuándo Usarla</th></tr></thead>
          <tbody>
            <tr><td><code>INT IDENTITY(1,1)</code></td><td>4 bytes</td><td>✔ Secuencial (0 frag.)</td><td>Estándar OLTP/BI (hasta 2,147 millones de filas).</td></tr>
            <tr><td><code>SEQUENCE</code></td><td>4–8 bytes</td><td>✔ Secuencial</td><td>Cuando necesitas compartir un contador entre varias tablas.</td></tr>
            <tr><td><code>NEWID()</code> (UUIDv4)</td><td>16 bytes</td><td>✖ Aleatorio (Alta frag.)</td><td>Evitar como Clustered PK; causa <em>Page Splits</em> masivos.</td></tr>
            <tr><td><code>UUIDv7 / NEWSEQUENTIALID()</code></td><td>16 bytes</td><td>✔ Cronológico</td><td>Apps distribuidas / offline-first (Flutter + SQLite → SQL Server).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Por qué SELECT MAX(ID)+1 Falla en Producción</h3>
        <p>En alta concurrencia, dos sesiones ejecutan <code>MAX(ID)+1</code> al mismo microsegundo, leen el mismo número (ej. <code>2001</code>) y la segunda falla con error de <em>Primary Key Violation</em>. Usa siempre <code>IDENTITY(1,1)</code> + <code>OUTPUT INSERTED</code>.</p>
        <pre class="sql">INSERT INTO dbo.Dim_Clientes (Nombre, TipoCliente, CondicionPago, MetodoPagoHabitual, Ciudad)
OUTPUT INSERTED.ClienteID, INSERTED.Nombre
VALUES ('Inversiones Caribe SRL', 'Corporativo', 'Crédito 30 días', 'Transferencia', 'Santo Domingo');</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteID</th><th>Nombre</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>2001</td><td>Inversiones Caribe SRL</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Atómico y libre de condiciones de carrera.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuál es la diferencia entre <code>SCOPE_IDENTITY()</code> y <code>@@IDENTITY</code>?</strong><br>
        <strong>R:</strong> <code>SCOPE_IDENTITY()</code> devuelve el último ID generado en tu ámbito actual; <code>@@IDENTITY</code> puede devolver el ID insertado por un <em>Trigger</em> en otra tabla de auditoría, causando bugs silenciosos.</p>
      </div>
    `
  },
  // PÁGINA 13
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 2 • Integridad Referencial • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Llaves Foráneas (FK) y Acciones Referenciales</h2>

      <div class="sec">
        <h3>🔗 Garantizando que Nunca Existan Datos Huérfanos</h3>
        <p>Una <strong>Foreign Key (FK)</strong> impone un contrato estricto en el motor: no puedes insertar una venta para el <code>ClienteID = 99999</code> si ese cliente no existe en <code>Dim_Clientes</code>. Además, define qué ocurre si alguien intenta borrar o modificar el registro padre.</p>
        <table class="data-table">
          <thead><tr><th>Acción Referencial</th><th>Efecto al Borrar/Actualizar Padre</th><th>Escenario Real</th></tr></thead>
          <tbody>
            <tr><td><strong>NO ACTION</strong> (Defecto)</td><td>Rechaza la operación con error 547 si hay hijos.</td><td>Facturación y contabilidad (nunca borrar clientes con facturas).</td></tr>
            <tr><td><strong>CASCADE</strong></td><td>Borra o actualiza automáticamente todos los hijos.</td><td><code>Carrito → DetalleCarrito</code> (si borras el carrito, borras sus ítems).</td></tr>
            <tr><td><strong>SET NULL</strong></td><td>Cambia la FK del hijo a <code>NULL</code> (requiere columna nullable).</td><td>Si se elimina un supervisor, sus vendedores quedan con <code>SupervisorID = NULL</code>.</td></tr>
            <tr><td><strong>SET DEFAULT</strong></td><td>Asigna el valor <code>DEFAULT</code> de la columna FK.</td><td>Reasignar tickets a un agente por defecto.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: ¡SQL Server NO Crea Índices Automáticos en FKs!</h3>
        <p>A diferencia de la <code>PRIMARY KEY</code> (que crea un índice automático), crear una <code>FOREIGN KEY</code> <strong>NO crea índice</strong>. Si borras una fila padre o haces <code>JOIN</code> por una FK sin índice, SQL Server hace un <em>Table Scan</em> completo en la tabla hija.</p>
        <pre class="sql">-- Buena práctica Senior: crear la FK y su índice Non-Clustered acompañante
ALTER TABLE dbo.Fact_Ventas ADD CONSTRAINT FK_FactVentas_Cliente
    FOREIGN KEY (ClienteID) REFERENCES dbo.Dim_Clientes(ClienteID) ON DELETE NO ACTION;

CREATE NONCLUSTERED INDEX IX_FactVentas_ClienteID ON dbo.Fact_Ventas (ClienteID);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (sys.foreign_keys)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ConstraintName</th><th>TablaHija</th><th>DeleteAction</th><th>IsNotTrusted</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>FK_FactVentas_Cliente</td><td>Fact_Ventas</td><td>NO_ACTION</td><td>0 (Confiable ✔)</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>FK + Índice Non-Clustered evita Table Scans al borrar o hacer JOIN.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Peligro de CASCADE)</div>
          <p>Evita <code>ON DELETE CASCADE</code> en tablas maestras (<code>Clientes</code>, <code>Productos</code>): un borrado accidental eliminaría silenciosamente años de historial contable.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Consulta <code>sys.foreign_keys</code> en <code>VentasAnalitica360</code> y verifica qué columnas FK todavía no tienen un índice Non-Clustered creado.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué indexar las columnas de Foreign Key mejora el rendimiento incluso en operaciones <code>DELETE</code>?</strong><br>
        <strong>R:</strong> Porque al borrar una fila en la tabla padre, SQL Server debe verificar si existen filas hijas en la tabla relacionada; sin índice en la FK, escanea toda la tabla hija.</p>
      </div>
    `
  },
  // PÁGINA 14
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 2 • Normalización • Básico • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Primera Forma Normal (1FN): Atomicidad de Datos</h2>

      <div class="sec">
        <h3>📘 Definición Formal y Anomalías que Elimina</h3>
        <p>Una tabla está en <strong>Primera Forma Normal (1FN)</strong> si y solo si: (1) cada columna contiene <strong>valores atómicos</strong> (indivisibles, un solo valor por celda), (2) no existen grupos repetitivos de columnas (<code>Telefono1, Telefono2, Telefono3</code>) y (3) cada fila es identificable mediante una <code>PRIMARY KEY</code>.</p>
      </div>

      <div class="sec grid-2">
        <div class="card card-rose">
          <div class="card-title">✖ ANTES (Viola 1FN — Lista en una celda)</div>
          <table class="data-table">
            <thead><tr><th>VentaID</th><th>Cliente</th><th>Productos</th></tr></thead>
            <tbody>
              <tr><td>1001</td><td>Juan Peña</td><td><code>Laptop Dell, Mouse MX</code></td></tr>
            </tbody>
          </table>
          <p style="font-size:0.74rem;margin-top:4px;">Imposible sumar ventas por producto o crear una FK hacia <code>Dim_Productos</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">✔ DESPUÉS (Cumple 1FN — Celdas Atómicas)</div>
          <table class="data-table">
            <thead><tr><th>VentaID</th><th>Linea</th><th>Cliente</th><th>Producto</th></tr></thead>
            <tbody>
              <tr><td>1001</td><td>1</td><td>Juan Peña</td><td>Laptop Dell</td></tr>
              <tr><td>1001</td><td>2</td><td>Juan Peña</td><td>Mouse MX</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Normalizando Texto Separado por Comas con STRING_SPLIT</h3>
        <pre class="sql">-- Transformar una lista no-atómica a filas 1FN usando STRING_SPLIT
SELECT 1001 AS VentaID, TRIM(value) AS Producto
FROM STRING_SPLIT('Laptop Dell, Mouse MX, Teclado Logitech', ',');</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VentaID</th><th>Producto</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1001</td><td>Laptop Dell</td></tr>
              <tr><td class="rn">2</td><td>1001</td><td>Mouse MX</td></tr>
              <tr><td class="rn">3</td><td>1001</td><td>Teclado Logitech</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>1FN alcanzada: cada celda almacena exactamente 1 valor atómico.</span><span>3 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (JSON vs 1FN)</div>
          <p>Guardar un arreglo JSON en una columna para atributos secundarios variables es válido, pero <strong>nunca</strong> guardes llaves foráneas críticas dentro de un JSON o perderás integridad referencial.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Usa <code>STRING_SPLIT('Santo Domingo|Santiago|La Vega', '|')</code> en SSMS para descomponer una lista de ciudades en filas atómicas 1FN.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué una tabla con columnas <code>Telefono1, Telefono2, Telefono3</code> viola la 1FN?</strong><br>
        <strong>R:</strong> Porque contiene <strong>grupos repetitivos</strong>: limita arbitrariamente a 3 teléfonos, desperdicia espacio con <code>NULL</code> y obliga a buscar con <code>OR</code> en 3 columnas distintas.</p>
      </div>
    `
  },
  // PÁGINA 15
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 2 • Normalización • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Segunda Forma Normal (2FN): Sin Dependencias Parciales</h2>

      <div class="sec">
        <h3>📘 Definición Formal</h3>
        <p>Una tabla está en <strong>Segunda Forma Normal (2FN)</strong> si cumple <strong>1FN</strong> y además <strong>todo atributo no-clave depende de la llave primaria COMPLETA</strong> (no solo de una parte de ella). La 2FN aplica específicamente cuando la tabla tiene una <strong>llave primaria compuesta</strong>.</p>
      </div>

      <div class="sec grid-2">
        <div class="card card-rose">
          <div class="card-title">✖ ANTES (Viola 2FN)</div>
          <p style="font-size:0.76rem;">PK Compuesta: <code>(VentaID, ProductoID)</code></p>
          <ul>
            <li><code>Cantidad</code> → depende de <code>(VentaID, ProductoID)</code> ✔</li>
            <li><code>NombreProducto</code> → solo depende de <code>ProductoID</code> ✖ (Dependencia parcial)</li>
          </ul>
          <p style="font-size:0.74rem;margin-top:4px;"><strong>Anomalía:</strong> Si renombras un producto, debes actualizar 5,000 filas de ventas.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">✔ DESPUÉS (Cumple 2FN)</div>
          <ul>
            <li><strong>DetalleVenta:</strong> <code>(VentaID, ProductoID) PK</code>, <code>Cantidad</code>.</li>
            <li><strong>Dim_Productos:</strong> <code>ProductoID PK</code>, <code>Producto</code>, <code>Categoria</code>, <code>PrecioVenta</code>.</li>
          </ul>
          <p style="font-size:0.74rem;margin-top:4px;"><strong>Beneficio:</strong> El nombre del producto vive en 1 solo lugar.</p>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Consulta Uniendo Tablas en 2FN</h3>
        <pre class="sql">SELECT TOP 2 v.VentaID, p.Producto, v.Cantidad
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VentaID</th><th>Producto</th><th>Cantidad</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1</td><td>Laptop Dell Latitude 5540</td><td>2</td></tr>
              <tr><td class="rn">2</td><td>2</td><td>Monitor Dell UltraSharp 27 4K</td><td>1</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Cero redundancia de nombres de productos en Fact_Ventas.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Atajo Mental de 2FN)</div>
          <p>Si una tabla ya está en 1FN y su llave primaria es de <strong>una sola columna</strong> (ej. <code>ClienteID</code>), cumple automáticamente la 2FN porque es imposible tener dependencias parciales.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Revisa una tabla <code>(CursoID, EstudianteID, NombreEstudiante, Calificacion)</code> e identifica qué columna viola 2FN y a qué tabla debe moverse.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué anomalía de actualización ocurre si violas la 2FN?</strong><br>
        <strong>R:</strong> Al duplicar un atributo que solo depende de parte de la PK (ej. <code>NombreProducto</code> en cada línea de venta), cambiar ese dato obliga a actualizar miles de filas con riesgo de inconsistencia.</p>
      </div>
    `
  },
  // PÁGINA 16
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 2 • Normalización • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Tercera Forma Normal (3FN): Sin Dependencias Transitivas</h2>

      <div class="sec">
        <h3>📘 Definición Formal</h3>
        <p>Una tabla está en <strong>Tercera Forma Normal (3FN)</strong> si cumple <strong>2FN</strong> y <strong>no existen dependencias transitivas</strong>: ninguna columna no-clave debe depender de otra columna no-clave (<code>PK → A → B</code>). Toda columna debe depender de <em>la llave, toda la llave y nada más que la llave</em>.</p>
      </div>

      <div class="sec grid-2">
        <div class="card card-rose">
          <div class="card-title">✖ ANTES (Viola 3FN — Dependencia Transitiva)</div>
          <p style="font-size:0.76rem;"><code>ClienteID → CiudadID → NombreCiudad → Provincia</code></p>
          <p style="font-size:0.75rem;">Si cambia el código postal o provincia de <em>Santiago</em>, tendrías que modificar cientos de clientes.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">✔ DESPUÉS (Cumple 3FN)</div>
          <ul>
            <li><strong>Clientes:</strong> <code>ClienteID (PK), Nombre, CiudadID (FK)</code></li>
            <li><strong>Ciudades:</strong> <code>CiudadID (PK), Ciudad, Provincia</code></li>
          </ul>
        </div>
      </div>

      <div class="sec">
        <h3>⚙️ Atributos Calculados y 3FN</h3>
        <p>Guardar <code>TotalLinea = Cantidad * PrecioVenta</code> como columna editable viola 3FN (riesgo de inconsistencia si cambias <code>Cantidad</code>). En SQL Server, usa una <strong>columna calculada</strong> o calcúlalo en consulta/vista:</p>
        <pre class="sql">SELECT TOP 2 v.VentaID, v.Cantidad, p.PrecioVenta,
       CAST(v.Cantidad * p.PrecioVenta * (1 - v.Descuento/100.0) AS DECIMAL(12,2)) AS TotalNeto
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VentaID</th><th>Cantidad</th><th>PrecioVenta</th><th>TotalNeto</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1</td><td>2</td><td>68500.00</td><td>137000.00</td></tr>
              <tr><td class="rn">2</td><td>2</td><td>1</td><td>28500.00</td><td>27075.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Cálculo consistente garantizado sin inconsistencias de actualización.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Regla de Oro 3FN)</div>
          <p>Recuerda el juramento de Codd: <em>"Cada columna no-clave debe depender de la llave (1FN), toda la llave (2FN) y nada más que la llave (3FN)."</em></p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>En <code>Dim_Clientes</code>, identifica qué columnas serían candidatas a separarse en catálogos propios (<code>Cat_Ciudades</code>, <code>Cat_TiposCliente</code>) si estuvieras diseñando un OLTP estricto en 3FN.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuál es la diferencia exacta entre una violación de 2FN y una de 3FN?</strong><br>
        <strong>R:</strong> En 2FN un atributo depende de <em>una parte de la PK compuesta</em>; en 3FN un atributo no-clave depende de <em>otro atributo no-clave</em> (dependencia transitiva).</p>
      </div>
    `
  },
  // PÁGINA 17
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 2 • Normalización Avanzada • Avanzado • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. BCNF, 4FN y 5FN: Más Allá de la 3FN</h2>

      <div class="sec">
        <h3>📘 Formas Normales de Alta Precisión Matemática</h3>
        <table class="data-table">
          <thead><tr><th>Forma Normal</th><th>Regla Estricta</th><th>Ejemplo de Violación y Solución</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>BCNF</strong><br><small>Boyce-Codd</small></td>
              <td>Para toda dependencia funcional no trivial <code>X → Y</code>, <strong><code>X</code> debe ser una superclave</strong>.</td>
              <td>En <code>(Estudiante, Curso, Profesor)</code> donde cada Profesor solo dicta 1 Curso: <code>Profesor → Curso</code> viola BCNF porque Profesor no es superclave. Solución: separar <code>(Profesor, Curso)</code>.</td>
            </tr>
            <tr>
              <td><strong>4FN</strong><br><small>Multivaluadas</small></td>
              <td>BCNF + sin <strong>dependencias multivaluadas independientes</strong> (<code>A ↠ B</code> y <code>A ↠ C</code>).</td>
              <td>Un consultor domina 3 <code>Lenguajes</code> y tiene 2 <code>Certificaciones</code>. Poner ambos en 1 tabla crea 3×2 = 6 filas redundantes. Solución: <code>ConsultorLenguajes</code> y <code>ConsultorCerts</code>.</td>
            </tr>
            <tr>
              <td><strong>5FN</strong><br><small>Join Dependency</small></td>
              <td>4FN + la tabla no puede descomponerse en proyecciones más pequeñas sin pérdida al hacer <code>JOIN</code>.</td>
              <td>Relaciones ternarias <code>(Proveedor, Producto, Proyecto)</code> con reglas cruzadas independientes.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Resolviendo una Violación de 4FN</h3>
        <p>En lugar de guardar <code>(VendedorID, Idioma, Certificacion)</code> en una sola tabla (generando duplicados cartesianos), separamos en dos tablas independientes en 4FN:</p>
        <pre class="sql">-- 4FN: Dos relaciones multivaluadas independientes en tablas separadas
CREATE TABLE dbo.VendedorIdiomas (
    VendedorID INT NOT NULL REFERENCES dbo.Dim_Vendedores(VendedorID),
    Idioma     NVARCHAR(30) NOT NULL,
    PRIMARY KEY (VendedorID, Idioma)
);
CREATE TABLE dbo.VendedorCertificaciones (
    VendedorID    INT NOT NULL REFERENCES dbo.Dim_Vendedores(VendedorID),
    Certificacion NVARCHAR(60) NOT NULL,
    PRIMARY KEY (VendedorID, Certificacion)
);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Tabla</th><th>FilasPara1Vendedor</th><th>Redundancia</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Sin 4FN (3 Idiomas × 2 Certs)</td><td>6 filas (Producto cartesiano)</td><td>Alta ✖</td></tr>
              <tr><td class="rn">2</td><td>Con 4FN (2 Tablas separadas)</td><td>3 + 2 = 5 filas independientes</td><td>Cero ✔</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>4FN elimina explosiones combinatorias innecesarias.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (BCNF vs 3FN)</div>
          <p>Toda tabla en BCNF está en 3FN, pero no toda tabla en 3FN está en BCNF. La diferencia solo aparece cuando existen <strong>dos claves candidatas compuestas que se solapan</strong>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Inserta 2 idiomas y 2 certificaciones para el <code>VendedorID = 1</code> en las tablas 4FN anteriores y únelos en una consulta con <code>STRING_AGG</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista Senior</h4>
        <p><strong>P: ¿Hasta qué forma normal se normaliza normalmente en la industria?</strong><br>
        <strong>R:</strong> En sistemas OLTP el estándar práctico es <strong>3FN / BCNF</strong>. Llegar a 4FN/5FN solo se aplica cuando existen dependencias multivaluadas claras; sobre-normalizar genera demasiados <code>JOINs</code> y penaliza la latencia.</p>
      </div>
    `
  },
  // PÁGINA 18
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 2 • Arquitectura Práctica • Avanzado • ⏱️ 4 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Desnormalización Estratégica: Cuándo Romper la 3FN</h2>

      <div class="sec">
        <h3>📘 Normalizar por Defecto, Desnormalizar con Evidencia</h3>
        <p>La <strong>desnormalización</strong> consiste en introducir redundancia controlada de forma deliberada para acelerar lecturas críticas, reducir <code>JOINs</code> de 8+ tablas o congelar valores históricos fiscales.</p>
        <div class="grid-2">
          <div class="card card-green">
            <div class="card-title">✔ Casos Válidos para Desnormalizar</div>
            <ul>
              <li><strong>Foto fiscal inmutable:</strong> Guardar <code>PrecioUnitarioFacturado</code> en <code>DetalleFactura</code> (si el precio sube mañana, la factura de ayer NO puede cambiar).</li>
              <li><strong>Dimensiones de BI:</strong> Poner <code>Ciudad</code> y <code>TipoCliente</code> directo en <code>Dim_Clientes</code> (Esquema Estrella).</li>
              <li><strong>Contadores pre-calculados:</strong> Vistas indexadas o tablas resumen mensuales.</li>
            </ul>
          </div>
          <div class="card card-rose">
            <div class="card-title">✖ Riesgos a Controlar</div>
            <ul>
              <li>Mayor complejidad en <code>INSERT/UPDATE</code> (hay que sincronizar copias).</li>
              <li>Mayor consumo de almacenamiento y memoria en Buffer Pool.</li>
              <li>Riesgo de datos desincronizados si no usas transacciones o triggers.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Desnormalización Controlada con Columna Persistida</h3>
        <p>En SQL Server puedes obtener lo mejor de ambos mundos (cero inconsistencias + lectura instantánea) usando una columna calculada <code>PERSISTED</code> e indexable:</p>
        <pre class="sql">ALTER TABLE dbo.Dim_Productos
ADD MargenUnitario AS (PrecioVenta - PrecioCompra) PERSISTED;

SELECT TOP 2 Producto, PrecioCompra, PrecioVenta, MargenUnitario
FROM dbo.Dim_Productos ORDER BY MargenUnitario DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Producto</th><th>PrecioCompra</th><th>PrecioVenta</th><th>MargenUnitario</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>Servidor Rack Blade HPE Synergy</td><td>255000.00</td><td>340000.00</td><td>85000.00</td></tr>
              <tr><td class="rn">2</td><td>Gafas Realidad Mixta HoloLens 2</td><td>158000.00</td><td>210000.00</td><td>52000.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>PERSISTED calcula al escribir y permite crear índices sobre el resultado.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Mide Antes de Desnormalizar)</div>
          <p>Nunca desnormalices "por si acaso". Primero normaliza a 3FN, mide con <code>SET STATISTICS IO ON</code> y solo desnormaliza si un <code>JOIN</code> probado es un cuello de botella real.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Agrega la columna calculada <code>MargenUnitario</code> a una copia de <code>Dim_Productos</code> y crea un índice Non-Clustered sobre ella.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: Si diseñas un e-commerce, ¿debes leer el precio de una factura histórica haciendo JOIN con la tabla Productos o guardarlo en DetalleFactura?</strong><br>
        <strong>R:</strong> Siempre se guarda <code>PrecioUnitario</code> en <code>DetalleFactura</code> (desnormalización obligatoria por regla contable/fiscal).</p>
      </div>
    `
  },
  // PÁGINA 19
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 2 • Business Intelligence • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Modelado Dimensional: Estrella, Copo de Nieve y Constelación</h2>
      <div class="sec editorial-figure-sec">
        <img src="coleccion_arte_30/02_Modelo_VentasAnalitica360/imagen_05_tabla_hechos.webp" alt="Anatomía 3D de una Tabla de Hechos — FACT_VENTAS" class="editorial-figure-img">
        <div class="editorial-figure-caption">Figura 05 • Anatomía tridimensional de FACT_VENTAS: capa de PK, claves foráneas dimensionales y medidas de negocio.</div>
      </div>

      <div class="sec">
        <img src="assets/modelado_dimensional.jpg" alt="Comparación Esquema Estrella, Copo de Nieve y Constelación" style="width:100%;border-radius:8px;border:1px solid #cbd5e1;margin-bottom:6px;">
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Consulta Estrella sobre VentasAnalitica360</h3>
        <pre class="sql">SELECT TOP 2 t.Anio, c.TipoCliente, SUM(v.Cantidad * p.PrecioVenta) AS VentaBruta
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Tiempo t    ON v.FechaID    = t.FechaID
INNER JOIN dbo.Dim_Clientes c  ON v.ClienteID  = c.ClienteID
INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
GROUP BY t.Anio, c.TipoCliente ORDER BY VentaBruta DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Anio</th><th>TipoCliente</th><th>VentaBruta</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>2025</td><td>Corporativo</td><td>48250000.00</td></tr>
              <tr><td class="rn">2</td><td>2025</td><td>Enterprise</td><td>36120000.00</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Esquema Estrella: 1 solo salto desde Fact_Ventas a cada Dimensión.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Power BI / DAX)</div>
          <p>El motor VertiPaq de <strong>Power BI</strong> está diseñado específicamente para <strong>Esquema Estrella</strong>: relaciones <code>1:*</code> unidireccionales desde Dimensiones hacia Hechos.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta la consulta anterior en <code>VentasAnalitica360</code> agregando <code>Dim_Vendedores</code> para ver la venta bruta por <code>Zona</code> y <code>Anio</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué en Power BI y Data Warehouses preferimos Esquema Estrella sobre Copo de Nieve?</strong><br>
        <strong>R:</strong> Porque reduce la cantidad de <code>JOINs</code> en cada consulta, simplifica las medidas DAX y mejora la compresión columnar del motor analítico.</p>
      </div>
    `
  },
  // LÁMINA 2 — PÁGINA 1: ARQUITECTURA DEL MODELO ESTRELLA AL 100% (VentasAnalitica360)
  {
    isFullPlate: true,
    volMeta: "Vol. 2 • Modelado Dimensional • Lámina Visual",
    html: `
      <div class="full-plate-page">
        <img
          src="assets/lamina_modelo_estrella_ventasanalitica360.jpg"
          alt="Arquitectura del Modelo Estrella: VentasAnalitica360 — Diagrama Entidad-Relación Dimensional en SQL Server (5 Tablas)"
          class="full-plate-img"
        >
      </div>
    `
  },
  // LÁMINA 2 — PÁGINA 2: LECTURA GUIADA Y ANÁLISIS VISUAL DEL MODELO ESTRELLA
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 2 • Modelado Dimensional • Lectura Guiada • ⏱️ 4 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Análisis Visual: Anatomía del Modelo Estrella en VentasAnalitica360</h2>

      <div class="sec">
        <h3>🔭 Vista General de la Lámina</h3>
        <p>La infografía anterior —<em>"ARQUITECTURA DEL MODELO ESTRELLA: VENTASANALITICA360"</em>— presenta el Diagrama Entidad-Relación (ERD) dimensional bajo el esquema <code>dbo</code>, compuesto por <strong>1 tabla de hechos central</strong> rodeada por <strong>4 tablas de dimensión</strong>, conectadas mediante notación de pata de gallo (<em>Crow's Foot</em>) con cardinalidad <strong>Uno a Muchos (<code>1:*</code>)</strong>.</p>
      </div>

      <div class="sec">
        <h3>🧩 Núcleo de Hechos y Dimensiones Comerciales</h3>
        <ul class="clean-list">
          <li><strong>Centro — <code>Fact_Ventas</code> (5,200 registros • 2024–2026):</strong> Núcleo transaccional con <code>PK VentaID (INT IDENTITY)</code>, cuatro llaves foráneas (<code>ClienteID</code>, <code>ProductoID</code>, <code>VendedorID</code>, <code>FechaID</code>) y métricas <code>Cantidad</code> y <code>Descuento</code>. <code>ClienteID</code> y <code>ProductoID</code> permiten <code>NULL</code> para alojar los <strong>25 registros huérfanos</strong> de auditoría.</li>
          <li><strong>Superior Izquierda — <code>Dim_Clientes</code> (2,000 filas):</strong> Almacena <code>PK ClienteID</code>, <code>Nombre</code>, <code>Segmento</code> y <code>Ciudad</code>. Su nota técnica advierte que los <strong>IDs 1951–2000 (50 clientes)</strong> no tienen transacciones en <code>Fact_Ventas</code>.</li>
          <li><strong>Superior Derecha — <code>Dim_Productos</code> (50 filas):</strong> Contiene <code>PK ProductoID</code>, <code>Producto</code>, <code>Categoria</code> y <code>PrecioUnitario (DECIMAL(12,2))</code>. Señala que los <strong>IDs 46–50 (5 productos)</strong> no registran ventas.</li>
        </ul>
      </div>

      <div class="sec">
        <h3>🧭 Jerarquía, Tiempo y Pilares Técnicos</h3>
        <ul class="clean-list">
          <li><strong>Inferior Izquierda — <code>Dim_Vendedores</code> (20 filas):</strong> Incluye <code>PK VendedorID</code>, <code>Vendedor</code>, <code>Zona</code> y <code>FK SupervisorID (INT NULL)</code>, más una <strong>flecha recursiva externa etiquetada <code>SELF JOIN Jerárquico (Supervisor ↔ Vendedor)</code></strong> que modela la estructura de mando.</li>
          <li><strong>Inferior Derecha — <code>Dim_Tiempo</code> (1,086 días • 36 meses):</strong> Cobertura diaria continua desde <code>2024-01-01</code> hasta <code>2026-12-21</code> con <code>PK FechaID</code>, <code>Fecha</code>, <code>NumMes</code>, <code>Mes</code>, <code>Trimestre</code> y <code>Anio</code>.</li>
          <li><strong>Bloque Inferior (Tres Pilares Técnicos):</strong> Resume las tres decisiones clave del diseño: <strong>Integridad Referencial (<code>PK/FK</code>)</strong>, <strong>Nulabilidad en Auditoría (<code>ClienteID NULL</code>)</strong> y <strong>Granularidad Transaccional</strong> por línea de venta individual.</li>
        </ul>
      </div>

      <div class="takeaways">
        <h4>🎯 Cierre Pedagógico — Antes de Escribir tu Consulta</h4>
        <p>Observa siempre las líneas de cardinalidad <code>1</code> hacia <code>*</code> antes de redactar cualquier consulta analítica: comprender qué columnas permiten <code>NULL</code> en <code>Fact_Ventas</code> determina directamente cuándo usar un <code>INNER JOIN</code> (reportes financieros limpios) frente a un <code>LEFT</code> o <code>FULL OUTER JOIN</code> (auditoría de calidad de datos).</p>
      </div>
    `
  },
  // PÁGINA 20
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 2 • Data Warehousing • Avanzado • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Slowly Changing Dimensions (SCD Tipo 1, 2 y 3)</h2>

      <div class="sec">
        <h3>📘 Gestionando el Cambio Histórico en Dimensiones</h3>
        <p>Si un cliente cambia de <em>PyME</em> a <em>Enterprise</em> o se muda de ciudad, ¿cómo preservamos la precisión histórica de las ventas pasadas? Mediante <strong>SCD</strong>:</p>
        <table class="data-table">
          <thead><tr><th>Tipo SCD</th><th>Mecanismo</th><th>Conserva Historia</th><th>Caso de Uso</th></tr></thead>
          <tbody>
            <tr><td><strong>Tipo 1</strong></td><td>Sobrescribe (<code>UPDATE</code> directo).</td><td>No</td><td>Corregir errores de ortografía en un nombre.</td></tr>
            <tr><td><strong>Tipo 2</strong></td><td>Cierra fila vieja (<code>EsActual=0, FechaFin</code>) e inserta fila nueva con nuevo <code>SurrogateKey</code>.</td><td><strong>Sí (100% completa)</strong></td><td>Cambios de ciudad, zona o segmento de cliente.</td></tr>
            <tr><td><strong>Tipo 3</strong></td><td>Agrega columna <code>CiudadAnterior</code> junto a <code>CiudadActual</code>.</td><td>Solo 1 cambio previo</td><td>Comparación simple antes vs. después.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Actualización Atómica SCD Tipo 2</h3>
        <pre class="sql">-- 1. Cerrar versión anterior del cliente 45
UPDATE dbo.Dim_Clientes_SCD SET FechaFin = '2025-06-30', EsActual = 0
WHERE ClienteID = 45 AND EsActual = 1;
-- 2. Insertar nueva versión vigente con nueva Surrogate Key
INSERT INTO dbo.Dim_Clientes_SCD (ClienteID, Nombre, Ciudad, FechaInicio, FechaFin, EsActual)
VALUES (45, 'Carlos Méndez', 'Santo Domingo', '2025-07-01', NULL, 1);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteSK</th><th>ClienteID</th><th>Ciudad</th><th>FechaInicio</th><th>FechaFin</th><th>EsActual</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>101</td><td>45</td><td>La Vega</td><td>2024-01-01</td><td>2025-06-30</td><td>0</td></tr>
              <tr><td class="rn">2</td><td>892</td><td>45</td><td>Santo Domingo</td><td>2025-07-01</td><td class="null-val">NULL</td><td>1</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Fin del Volumen 2 (Págs. 11–20). Siguiente: Vol. 3 Seguridad y Cifrado.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Surrogate Key en SCD2)</div>
          <p>En SCD Tipo 2, <code>Fact_Ventas</code> debe apuntar a la <strong>Surrogate Key (<code>ClienteSK</code>)</strong> y nunca a la llave natural, para que las ventas pasadas conserven la ciudad histórica.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Escribe una consulta sobre <code>Dim_Clientes_SCD</code> que devuelva únicamente el registro vigente de todos los clientes usando <code>WHERE EsActual = 1</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué SCD Tipo 2 es el estándar de oro en Business Intelligence financiero?</strong><br>
        <strong>R:</strong> Porque permite responder con 100% precisión <em>"¿cuánto vendimos en La Vega en 2024?"</em> incluso si un cliente grande se mudó a Santo Domingo en 2025.</p>
      </div>
    `
  }
];

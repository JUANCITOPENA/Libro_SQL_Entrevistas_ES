// VOLUMEN 2: PK/FK/UUIDv7, Integridad Referencial, Normalización Completa (1FN–5FN), Modelado Dimensional BI y SCD
window.SQL_VOL2 = [
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen II • Llaves e Identidad de Datos</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Llaves Primarias (PK), IDENTITY y UUIDv7</h2>

      <div class="sec">
        <h3>Tipos de Llaves en el Modelo Relacional</h3>
        <table class="data-table">
          <thead><tr><th>Tipo de Llave</th><th>Definición Conceptual</th><th>Ejemplo en VentasAnalitica360</th></tr></thead>
          <tbody>
            <tr><td><strong>Primary Key (PK)</strong></td><td>Identificador único y obligatorio (<code>UNIQUE + NOT NULL</code>) de cada fila.</td><td><code>ClienteID</code> en <code>Dim_Clientes</code></td></tr>
            <tr><td><strong>Clave Candidata</strong></td><td>Cualquier columna capaz de identificar filas unívocamente.</td><td><code>ClienteID</code> o <code>RNC/Email</code></td></tr>
            <tr><td><strong>Clave Alterna</strong></td><td>Clave candidata no elegida como PK (se protege con <code>UNIQUE</code>).</td><td><code>Email UNIQUE</code></td></tr>
            <tr><td><strong>Clave Compuesta</strong></td><td>PK formada por 2 o más columnas combinadas.</td><td><code>(PedidoID, ProductoID)</code></td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec grid-2">
        <div class="card card-green">
          <div class="card-title">✔ Estándar Pro: INT IDENTITY(1,1)</div>
          <p>Atómico, seguro bajo concurrencia masiva, ocupa solo 4 bytes y mantiene el índice Clustered ordenado secuencialmente (cero fragmentación).</p>
        </div>
        <div class="card card-rose">
          <div class="card-title">✖ Antipatrón Prohibido: MAX(id)+1</div>
          <p><code>SELECT MAX(id)+1</code> provoca <strong>condiciones de carrera (race conditions)</strong> y errores de llave duplicada cuando dos usuarios insertan al mismo milisegundo.</p>
        </div>
      </div>

      <div class="sec">
        <h3>IDENTITY vs UUIDv4 vs UUIDv7 / NEWSEQUENTIALID()</h3>
        <pre class="sql">-- Creación segura con IDENTITY(1,1) y captura atómica del ID insertado
INSERT INTO dbo.Dim_Clientes (Nombre, TipoCliente, CondicionPago, MetodoPagoHabitual, Ciudad)
OUTPUT INSERTED.ClienteID, INSERTED.Nombre
VALUES ('Tech Solutions RD', 'Corporativo', 'Crédito 30 días', 'Transferencia', 'Santo Domingo');</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteID</th><th>Nombre</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>2001</td><td>Tech Solutions RD</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Query executed successfully.</span><span>1 row</span></div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen II • Integridad Referencial</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Llaves Foráneas (FK) y Acciones en Cascada</h2>

      <div class="sec">
        <h3>¿Qué Garantiza una Foreign Key (FK)?</h3>
        <p>Una <strong>Llave Foránea (FK)</strong> vincula una columna de la tabla hija con la <code>PRIMARY KEY</code> (o <code>UNIQUE</code>) de la tabla padre, impidiendo que existan referencias inválidas (<em>integridad referencial</em>).</p>
      </div>

      <div class="sec">
        <h3>Acciones Referenciales (ON DELETE / ON UPDATE)</h3>
        <table class="data-table">
          <thead><tr><th>Acción</th><th>Comportamiento al Borrar/Actualizar Padre</th><th>Uso Recomendado</th></tr></thead>
          <tbody>
            <tr><td><strong>NO ACTION</strong> (Defecto)</td><td>Bloquea la operación y lanza error si existen hijos.</td><td>Tablas financieras y contables (protege historial).</td></tr>
            <tr><td><strong>CASCADE</strong></td><td>Borra o actualiza automáticamente todos los hijos.</td><td>Detalles dependientes (ej. <code>DetalleCarrito</code>).</td></tr>
            <tr><td><strong>SET NULL</strong></td><td>Pone la FK del hijo en <code>NULL</code> (requiere columna nullable).</td><td>Cuando un empleado se va pero conservas sus tickets.</td></tr>
            <tr><td><strong>SET DEFAULT</strong></td><td>Asigna el valor <code>DEFAULT</code> definido en la columna.</td><td>Reasignación automática a categoría genérica.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>Cardinalidades: 1:1, 1:N y N:M (Tabla Puente)</h3>
        <div class="flow">
          <div class="flow-node blue">1 : 1<br><small>Usuario ↔ Perfil</small></div>
          <div class="flow-node green">1 : N<br><small>Cliente → Fact_Ventas</small></div>
          <div class="flow-node purple">N : M (Tabla Puente)<br><small>Pedido ↔ PedidoProducto ↔ Producto</small></div>
        </div>
        <pre class="sql">ALTER TABLE dbo.Fact_Ventas
ADD CONSTRAINT FK_Ventas_Clientes
FOREIGN KEY (ClienteID) REFERENCES dbo.Dim_Clientes(ClienteID)
ON DELETE NO ACTION ON UPDATE CASCADE;</pre>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen II • Normalización (Parte 1)</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Normalización: 1FN, 2FN y 3FN Paso a Paso</h2>

      <div class="sec">
        <h3>¿Qué Problema Resuelve la Normalización?</h3>
        <p>Evita la <strong>redundancia de datos</strong> y las <strong>3 anomalías destructivas</strong>: (1) <em>Inserción</em>: no poder registrar un producto sin tener una venta; (2) <em>Actualización</em>: tener que actualizar el precio de una laptop en 1,500 filas distintas; (3) <em>Borrado</em>: perder los datos del cliente al cancelar su única compra.</p>
      </div>

      <div class="sec">
        <h3>Transformación Real: De Tabla Plana a 3FN</h3>
        <table class="data-table">
          <thead><tr><th>Forma Normal</th><th>Regla Matemática</th><th>Antes (Mal Diseño)</th><th>Después (Normalizado)</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>1FN</strong><br><small>Atomicidad</small></td>
              <td>Cada celda tiene 1 solo valor atómico; sin listas ni columnas repetidas (<code>Prod1, Prod2</code>).</td>
              <td><code>Productos: 'Laptop, Mouse'</code></td>
              <td>2 filas separadas en <code>DetalleVenta</code> (1 producto por fila).</td>
            </tr>
            <tr>
              <td><strong>2FN</strong><br><small>Sin dep. parcial</small></td>
              <td>1FN + toda columna no-clave depende de la <strong>PK completa</strong> (en PKs compuestas).</td>
              <td><code>(VentaID, ProdID) → NombreProd</code> (solo depende de <code>ProdID</code>).</td>
              <td>Mover <code>NombreProd</code> y <code>Precio</code> a <code>Dim_Productos</code>.</td>
            </tr>
            <tr>
              <td><strong>3FN</strong><br><small>Sin dep. transitiva</small></td>
              <td>2FN + ninguna columna no-clave depende de otra columna no-clave.</td>
              <td><code>ClienteID → Ciudad → Pais</code></td>
              <td>Separar <code>Ciudades(CiudadID, Ciudad, Pais)</code>.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="takeaways">
        <h4>Regla Mnemotécnica Clásica de 3FN</h4>
        <ul>
          <li>Toda columna no-clave debe depender de <strong>la llave</strong> (1FN), <strong>toda la llave</strong> (2FN) y <strong>nada más que la llave</strong> (3FN).</li>
        </ul>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen II • Normalización Avanzada (Parte 2)</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. BCNF, 4FN, 5FN y Desnormalización Estratégica</h2>

      <div class="sec">
        <h3>Más Allá de la 3FN: Formas Normales Avanzadas</h3>
        <table class="data-table">
          <thead><tr><th>Forma Normal</th><th>Definición Técnica</th><th>Ejemplo Práctico</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>BCNF</strong><br><small>Boyce-Codd</small></td>
              <td>Para toda dependencia funcional <code>X → Y</code>, <code>X</code> debe ser una <strong>superclave</strong>.</td>
              <td>Un profesor dicta una sola materia, pero varios profesores dictan la misma materia: separar <code>(Profesor, Materia)</code>.</td>
            </tr>
            <tr>
              <td><strong>4FN</strong><br><small>Multivaluadas</small></td>
              <td>BCNF + sin <strong>dependencias multivaluadas independientes</strong> en la misma tabla.</td>
              <td>Un empleado tiene múltiples <code>Idiomas</code> y múltiples <code>Certificaciones</code>: separar en 2 tablas (<code>EmpIdiomas</code> y <code>EmpCerts</code>) para evitar producto cartesiano.</td>
            </tr>
            <tr>
              <td><strong>5FN</strong><br><small>Join Dependency</small></td>
              <td>4FN + la tabla no puede descomponerse en tablas menores sin pérdida de información al hacer <code>JOIN</code>.</td>
              <td>Relaciones ternarias complejas <code>(Proveedor, Producto, Proyecto)</code> con restricciones combinadas.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="sec grid-2">
        <div class="card card-blue">
          <div class="card-title">Cuándo Normalizar (3FN/BCNF)</div>
          <ul>
            <li>Sistemas transaccionales <strong>OLTP</strong> (ERPs, Banca, APIs REST).</li>
            <li>Prioridad: consistencia, cero duplicados y escrituras rápidas.</li>
          </ul>
        </div>
        <div class="card card-amber">
          <div class="card-title">Cuándo Desnormalizar</div>
          <ul>
            <li>Reportes masivos <strong>OLAP / BI</strong> (Esquema Estrella).</li>
            <li>Guardar <code>PrecioUnitarioHistorico</code> en <code>Fact_Ventas</code> (foto fiscal inmutable).</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen II • Modelado Dimensional BI</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Estrella, Copo de Nieve y Constelación</h2>

      <div class="sec">
        <img src="assets/modelado_dimensional.jpg" alt="Comparación Esquema Estrella, Copo de Nieve y Constelación" style="width:100%;border-radius:8px;border:1px solid #cbd5e1;margin-bottom:6px;">
      </div>

      <div class="sec">
        <h3>Comparativa Arquitectónica (Metodología Ralph Kimball)</h3>
        <table class="data-table">
          <thead><tr><th>Esquema</th><th>Estructura</th><th>Rendimiento</th><th>Uso en Industria</th></tr></thead>
          <tbody>
            <tr><td><strong>Estrella (Star)</strong></td><td>1 tabla de Hechos central + Dimensiones desnormalizadas directas.</td><td><strong>Máximo</strong> (menos JOINs).</td><td>Estándar oficial de <strong>Power BI</strong> y Data Marts.</td></tr>
            <tr><td><strong>Copo de Nieve</strong></td><td>Dimensiones normalizadas en sub-tablas (<code>Producto → Subcat → Cat</code>).</td><td>Medio (más JOINs).</td><td>Catálogos jerárquicos gigantes con mucho ahorro de espacio.</td></tr>
            <tr><td><strong>Constelación</strong></td><td>Varias tablas de Hechos (<code>Ventas</code>, <code>Compras</code>, <code>Stock</code>) compartiendo dimensiones conformadas.</td><td>Alto (escala corporativa).</td><td>Data Warehouses Enterprise 360°.</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen II • Historial en Data Warehouses</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Dimensiones Lentamente Cambiantes (SCD 1, 2 y 3)</h2>

      <div class="sec">
        <h3>¿Qué Pasa Cuando un Cliente Cambia de Ciudad o Categoría?</h3>
        <p>En Business Intelligence, si un cliente se muda de <em>La Vega</em> a <em>Santo Domingo</em>, debemos decidir cómo conservar (o sobrescribir) su historia mediante <strong>Slowly Changing Dimensions (SCD)</strong>:</p>
        <table class="data-table">
          <thead><tr><th>Tipo SCD</th><th>Estrategia</th><th>Ventaja / Impacto</th></tr></thead>
          <tbody>
            <tr><td><strong>SCD Tipo 1</strong></td><td><strong>Sobrescribe</strong> el valor anterior (<code>UPDATE</code> directo).</td><td>Simple, sin historial (ideal para corregir errores tipográficos).</td></tr>
            <tr><td><strong>SCD Tipo 2</strong></td><td><strong>Inserta una nueva fila</strong> con <code>FechaInicio</code>, <code>FechaFin</code> y <code>EsActual = 1</code>.</td><td><strong>Historial 100% exacto</strong> (estándar en auditoría y BI).</td></tr>
            <tr><td><strong>SCD Tipo 3</strong></td><td>Agrega columna <code>CiudadAnterior</code> junto a <code>CiudadActual</code>.</td><td>Guarda solo el cambio inmediatamente previo.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>Ejemplo Visual de SCD Tipo 2 (Resultado en SSMS)</h3>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteSK</th><th>ClienteID</th><th>Nombre</th><th>Ciudad</th><th>FechaInicio</th><th>FechaFin</th><th>EsActual</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>101</td><td>45</td><td>Carlos Méndez</td><td>La Vega</td><td>2024-01-01</td><td>2025-06-30</td><td>0</td></tr>
              <tr><td class="rn">2</td><td>892</td><td>45</td><td>Carlos Méndez</td><td>Santo Domingo</td><td>2025-07-01</td><td class="null-val">NULL</td><td>1</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>SCD Tipo 2: Ventas 2024 apuntan a SK 101; Ventas 2025+ a SK 892.</span><span>2 rows</span></div>
        </div>
      </div>
    `
  }
];

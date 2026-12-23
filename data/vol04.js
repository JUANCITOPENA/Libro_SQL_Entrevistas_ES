// VOLUMEN 4: TRANSACCIONES, ACID, BLOQUEOS Y CONCURRENCIA (Páginas 31 a 40 de 100) — 7 BLOQUES COMPLETOS
window.SQL_VOL04 = [
  // PÁGINA 31
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 4 • Propiedades ACID • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Propiedad Atomicidad (A) y Write-Ahead Logging (WAL)</h2>

      <div class="sec">
        <h3>📘 Definición Formal: El Principio de "Todo o Nada"</h3>
        <p>La <strong>Atomicidad</strong> garantiza que una transacción compuesta por múltiples operaciones (ej. descontar stock en <code>Dim_Productos</code> e insertar el pedido en <code>Fact_Ventas</code>) se ejecute como una <strong>unidad indivisible</strong>. Si la energía se corta o ocurre un error de restricción en el paso 2, SQL Server revierte automáticamente el paso 1 para que la base de datos jamás quede en un estado corrupto a medias.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Write-Ahead Logging (WAL)</h3>
        <p>SQL Server logra la atomicidad escribiendo <strong>primero en el Transaction Log (<code>.ldf</code>)</strong> en disco antes de modificar la página de datos (<code>.mdf</code>). Cada registro de log guarda la imagen anterior (<em>Before-Image</em> para <code>UNDO/ROLLBACK</code>) y la nueva (<em>After-Image</em> para <code>REDO</code>).</p>
        <div class="flow">
          <div class="flow-node blue">1. DML en RAM<br><small>Buffer Pool</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">2. Log Buffer<br><small>Before / After</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">3. Flush a .ldf<br><small>WAL Obligatorio</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">4. COMMIT / UNDO<br><small>100% Atómico</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Venta Atómica en VentasAnalitica360</h3>
        <pre class="sql">BEGIN TRANSACTION;
    UPDATE dbo.Dim_Productos SET Stock = Stock - 1 WHERE ProductoID = 1;
    INSERT INTO dbo.Fact_Ventas (ClienteID, ProductoID, VendedorID, FechaID, Cantidad, MetodoPago, EstatusEntrega)
    VALUES (10, 1, 2, 100, 1, 'Transferencia', 'Entregado');
COMMIT TRANSACTION;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Paso</th><th>Operacion</th><th>EstadoWAL</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1</td><td>UPDATE Dim_Productos (Stock 45 → 44)</td><td>Registrado en .ldf</td></tr>
              <tr><td class="rn">2</td><td>2</td><td>INSERT Fact_Ventas (VentaID 5201)</td><td>COMMIT Confirmado ✔</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Si el paso 2 falla, el paso 1 se revierte automáticamente (Stock vuelve a 45).</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Auto-Commit)</div>
          <p>En SQL Server, cada <code>INSERT/UPDATE/DELETE</code> suelto es una transacción implícita (<em>Auto-Commit</em>). Cuando necesites atomicidad entre 2+ sentencias, envuélvelas siempre en <code>BEGIN TRAN</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Abre una transacción, resta 5 al stock del <code>ProductoID = 1</code>, verifica el cambio con <code>SELECT</code> y luego ejecuta <code>ROLLBACK</code> para confirmar que el stock regresó a su valor original.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué SQL Server escribe primero en el archivo <code>.ldf</code> y no directamente en el <code>.mdf</code>?</strong><br>
        <strong>R:</strong> Por el protocolo <strong>WAL</strong>: escribir secuencialmente en el log es mucho más rápido que escrituras aleatorias en páginas de 8 KB y garantiza poder hacer <code>UNDO</code> (atomicidad) o <code>REDO</code> (durabilidad) tras un apagón.</p>
      </div>
    `
  },
  // PÁGINA 32
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 4 • Propiedades ACID • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Propiedad Consistencia (C): Invariantes y Reglas</h2>

      <div class="sec">
        <h3>📘 Definición Formal: De un Estado Válido a Otro Estado Válido</h3>
        <p>La <strong>Consistencia</strong> asegura que ninguna transacción pueda dejar la base de datos violando sus reglas de integridad declarativas (<code>PRIMARY KEY</code>, <code>FOREIGN KEY</code>, <code>UNIQUE</code>, <code>NOT NULL</code>, <code>CHECK</code>) ni las reglas contables del negocio (invariantes, como que el stock nunca sea negativo o que los débitos igualen a los créditos).</p>
      </div>

      <div class="sec">
        <h3>📊 Mecanismos que Garantizan la Consistencia en SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Mecanismo</th><th>Qué Protege</th><th>Ejemplo en VentasAnalitica360</th></tr></thead>
          <tbody>
            <tr><td><strong>CHECK Constraint</strong></td><td>Dominios y rangos de valores válidos.</td><td><code>CHECK (Stock &gt;= 0 AND PrecioVenta &gt;= PrecioCompra)</code></td></tr>
            <tr><td><strong>FOREIGN KEY</strong></td><td>Integridad referencial entre tablas.</td><td>Impide asignar un <code>VendedorID</code> inexistente.</td></tr>
            <tr><td><strong>UNIQUE / PK</strong></td><td>Unicidad de entidades sin duplicados.</td><td>Impide duplicar el mismo RNC/Email de cliente.</td></tr>
            <tr><td><strong>Trigger AFTER</strong></td><td>Invariantes complejas entre varias tablas.</td><td>Validar límite de crédito acumulado del cliente.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Protegiendo el Stock Negativo con CHECK</h3>
        <pre class="sql">-- Agregar invariante de negocio: jamás permitir stock negativo ni precios en cero
ALTER TABLE dbo.Dim_Productos
ADD CONSTRAINT CK_Productos_StockYPrecio CHECK (Stock >= 0 AND PrecioVenta > 0);

-- Intento ilegal (SQL Server lo rechaza con Error 547 manteniendo consistencia):
UPDATE dbo.Dim_Productos SET Stock = -5 WHERE ProductoID = 1;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span>Results</span><span class="ssms-tab-active">Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Mensaje del Motor SQL Server</th></tr></thead>
            <tbody><tr><td class="rn">!</td><td style="color:#b91c1c;">Msg 547: The UPDATE statement conflicted with the CHECK constraint "CK_Productos_StockYPrecio". The statement has been terminated.</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Consistencia preservada a nivel de motor, sin depender solo del frontend.</span><span>Error 547</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Doble Validación)</div>
          <p>Validar en la API (C#/Node) es buena UX, pero <strong>la integridad real vive en la BD</strong>: un script ETL o un reporte manual puede saltarse tu API, pero nunca un <code>CHECK</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Crea una restricción <code>CHECK</code> en <code>Fact_Ventas</code> que garantice que <code>Descuento</code> esté siempre entre <code>0.00</code> y <code>50.00</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué pasa si deshabilitas una restricción con <code>NOCHECK</code> y luego la vuelves a activar sin <code>WITH CHECK</code>?</strong><br>
        <strong>R:</strong> Queda marcada como <code>is_not_trusted = 1</code>; el Query Optimizer dejará de confiar en ella y no podrá usarla para simplificar planes de ejecución.</p>
      </div>
    `
  },
  // PÁGINA 33
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 4 • Propiedades ACID • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Propiedad Aislamiento (I): Pesimista vs. Optimista</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Concurrencia sin Interferencias</h3>
        <p>El <strong>Aislamiento (Isolation)</strong> define hasta qué punto los cambios intermedios de una transacción en curso son visibles para otras sesiones concurrentes. Sin aislamiento, dos cajeros vendiendo la última unidad de una <em>MacBook Pro</em> leerían <code>Stock = 1</code> al mismo tiempo y venderían inventario fantasma.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Los Dos Paradigmas de SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Enfoque</th><th>Mecanismo Interno</th><th>Comportamiento Lectores vs Escritores</th><th>Impacto</th></tr></thead>
          <tbody>
            <tr><td><strong>Pesimista</strong><br><small>(Por defecto)</small></td><td>Bloqueos (<strong>Locks</strong> S/X/U) gestionados por el Lock Manager.</td><td>Lectores bloquean escritores; escritores bloquean lectores.</td><td>Cero costo en <code>tempdb</code>, pero mayor contención/esperas.</td></tr>
            <tr><td><strong>Optimista</strong><br><small>(RCSI / SNAPSHOT)</small></td><td>Versionado de filas (<strong>MVCC</strong>) en el <em>Version Store</em> de <code>tempdb</code>.</td><td><strong>Lectores NO bloquean escritores</strong> ni viceversa (leen la última versión confirmada).</td><td>Altísima concurrencia; exige <code>tempdb</code> bien dimensionado.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Consultar el Modo de Aislamiento de VentasAnalitica360</h3>
        <pre class="sql">SELECT name, is_read_committed_snapshot_on AS RCSI_Activo,
       snapshot_isolation_state_desc AS EstadoSnapshot
FROM sys.databases
WHERE name = 'VentasAnalitica360';</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>name</th><th>RCSI_Activo</th><th>EstadoSnapshot</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>VentasAnalitica360</td><td>0</td><td>OFF</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>En Azure SQL Database, RCSI viene activado (1) por defecto.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Adiós NOLOCK)</div>
          <p>En lugar de plagar tus consultas con el peligroso <code>WITH (NOLOCK)</code>, habilita <strong>RCSI</strong> (<code>READ_COMMITTED_SNAPSHOT ON</code>) para eliminar bloqueos de lectura con datos 100% consistentes.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Abre 2 pestañas en SSMS: en la 1 inicia <code>BEGIN TRAN; UPDATE Dim_Productos SET Stock=99 WHERE ProductoID=1;</code> (sin COMMIT) y en la 2 haz <code>SELECT * FROM Dim_Productos WHERE ProductoID=1;</code>. Observa el bloqueo.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Dónde almacena SQL Server las versiones anteriores de las filas cuando usas concurrencia optimista (RCSI)?</strong><br>
        <strong>R:</strong> En el <strong>Version Store</strong> dentro de <code>tempdb</code> (agregando un puntero de 14 bytes por fila modificada).</p>
      </div>
    `
  },
  // PÁGINA 34
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 4 • Propiedades ACID • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Propiedad Durabilidad (D), Buffer Pool y Checkpoints</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Datos que Sobreviven a Apagones</h3>
        <p>La <strong>Durabilidad</strong> garantiza que, en el instante exacto en que SQL Server responde <code>COMMIT</code> exitoso al cliente, esos cambios sobrevivirán a un corte de luz, caída del servidor o reinicio abrupto del sistema operativo.</p>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Buffer Pool, Dirty Pages, Checkpoint y Lazy Writer</h3>
        <p>SQL Server <strong>no modifica el archivo <code>.mdf</code> en cada <code>UPDATE</code></strong> porque el disco es 1,000× más lento que la RAM. Modifica la página en el <strong>Buffer Pool</strong> (marcándola como <em>Dirty Page</em>) y solo vacía el <em>Log Buffer</em> al <code>.ldf</code> al hacer <code>COMMIT</code>. Luego, un proceso en segundo plano llamado <strong>CHECKPOINT</strong> vuelca periódicamente las <em>Dirty Pages</em> al <code>.mdf</code>.</p>
        <div class="flow">
          <div class="flow-node blue">Buffer Pool (RAM)<br><small>Dirty Pages 8 KB</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">CHECKPOINT<br><small>Vuelca a disco</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">Archivo .mdf<br><small>Páginas limpias</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Auditar Páginas Sucias (Dirty Pages) en Memoria</h3>
        <pre class="sql">-- Ver cuántas páginas limpias vs sucias tiene VentasAnalitica360 en RAM
SELECT COUNT(*) AS TotalPaginas8KB,
       SUM(CASE WHEN is_modified = 1 THEN 1 ELSE 0 END) AS PaginasSucias
FROM sys.dm_os_buffer_descriptors
WHERE database_id = DB_ID('VentasAnalitica360');</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>TotalPaginas8KB</th><th>PaginasSucias</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>420</td><td>18</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Al ejecutar CHECKPOINT manual, PaginasSucias baja inmediatamente a 0.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Crash Recovery)</div>
          <p>Al encender SQL Server tras un apagón, ejecuta automáticamente 3 fases usando el <code>.ldf</code>: <strong>Analysis → Redo</strong> (reaplica commits) → <strong>Undo</strong> (revierte transacciones abiertas).</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta un <code>UPDATE</code>, corre la consulta de <code>dm_os_buffer_descriptors</code>, luego ejecuta <code>CHECKPOINT;</code> y vuelve a medir <code>PaginasSucias</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué diferencia hay entre <code>CHECKPOINT</code> y <code>Lazy Writer</code>?</strong><br>
        <strong>R:</strong> <code>CHECKPOINT</code> escribe páginas sucias al disco para acortar el tiempo de recuperación tras un fallo (sin sacarlas de RAM); <code>Lazy Writer</code> libera páginas frías de RAM cuando hay presión de memoria.</p>
      </div>
    `
  },
  // PÁGINA 35
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 4 • Control Transaccional • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Control Transaccional T-SQL: TRY/CATCH, SAVEPOINT y XACT_ABORT</h2>

      <div class="sec">
        <h3>📘 Plantilla Profesional de Transacciones en Producción</h3>
        <p>En T-SQL, un error en tiempo de ejecución <strong>no siempre revierte automáticamente</strong> una transacción abierta a menos que actives <code>SET XACT_ABORT ON</code>. Además, las transacciones anidadas en SQL Server son un mito común: <code>COMMIT</code> solo decrementa <code>@@TRANCOUNT</code> en 1, pero un solo <code>ROLLBACK</code> revierte <strong>todo</strong> hasta <code>@@TRANCOUNT = 0</code> (salvo que uses un <code>SAVE TRANSACTION</code>).</p>
        <div class="flow">
          <div class="flow-node blue">BEGIN TRAN<br><small>@@TRANCOUNT = 1</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">SAVE TRAN<br><small>Punto Parcial</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">COMMIT<br><small>Confirma Todo</small></div><span class="flow-arrow">/</span>
          <div class="flow-node rose">ROLLBACK<br><small>@@TRANCOUNT = 0</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Patrón Oro de Producción (XACT_ABORT + TRY/CATCH + SAVEPOINT)</h3>
        <pre class="sql">SET XACT_ABORT ON; -- Garantiza rollback automático ante errores graves
BEGIN TRY
    BEGIN TRANSACTION;
        UPDATE dbo.Dim_Productos SET Stock = Stock - 2 WHERE ProductoID = 1;
        SAVE TRANSACTION PuntoSeguro; -- Permite rollback parcial si falla solo un paso opcional
        INSERT INTO dbo.Fact_Ventas (ClienteID, ProductoID, VendedorID, FechaID, Cantidad, MetodoPago, EstatusEntrega)
        VALUES (10, 1, 2, 100, 2, 'Transferencia', 'Entregado');
    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    SELECT ERROR_NUMBER() AS NumError, ERROR_MESSAGE() AS Detalle;
END CATCH;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (En caso de error)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>NumError</th><th>Detalle</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>547</td><td>The INSERT statement conflicted with the FOREIGN KEY constraint...</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>@@TRANCOUNT volvió limpiamente a 0 sin dejar bloqueos huérfanos.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (THROW vs RAISERROR)</div>
          <p>En SQL Server 2012+ prefiere siempre <code>THROW;</code> dentro del bloque <code>CATCH</code>: conserva el número de línea y error original exacto con menos código que <code>RAISERROR</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta el bloque anterior cambiando <code>ClienteID = 999999</code> (inexistente) y verifica que el stock del <code>ProductoID = 1</code> no se haya descontado.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué hace <code>SET XACT_ABORT ON</code> y por qué es obligatorio en Stored Procedures críticos?</strong><br>
        <strong>R:</strong> Fuerza a SQL Server a abortar y revertir toda la transacción automáticamente ante cualquier error de ejecución o timeout del cliente, evitando transacciones "zombis" abiertas bloqueando tablas.</p>
      </div>
    `
  },
  // PÁGINA 36
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 4 • Concurrencia • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Fenómenos de Concurrencia: Dirty, Non-Repeatable y Phantom</h2>

      <div class="sec">
        <h3>📘 Los 4 Problemas Clásicos Cuando Múltiples Usuarios Operan a la Vez</h3>
        <p>El estándar ANSI SQL define los niveles de aislamiento según qué anomalías de concurrencia previenen. Comprender cada fenómeno te permite elegir el balance exacto entre velocidad y exactitud financiera:</p>
        <table class="data-table">
          <thead><tr><th>Fenómeno</th><th>Qué Ocurre Exactamente</th><th>Consecuencia Real en Negocio</th></tr></thead>
          <tbody>
            <tr><td><strong>Dirty Read</strong><br><small>(Lectura Sucia)</small></td><td>Sesión B lee un dato modificado por Sesión A que luego hace <code>ROLLBACK</code>.</td><td>Un reporte financiero suma una venta de RD$ 500,000 que jamás existió.</td></tr>
            <tr><td><strong>Non-Repeatable Read</strong></td><td>Sesión A lee una fila dos veces y en el medio Sesión B la actualiza y hace <code>COMMIT</code>.</td><td>Un mismo reporte muestra dos precios distintos para la misma laptop.</td></tr>
            <tr><td><strong>Phantom Read</strong><br><small>(Lectura Fantasma)</small></td><td>Sesión A cuenta filas de un rango y Sesión B inserta una nueva fila en ese rango.</td><td>El total de facturas del mes cambia entre el encabezado y el pie del reporte.</td></tr>
            <tr><td><strong>Lost Update</strong><br><small>(Act. Perdida)</small></td><td>Sesiones A y B leen <code>Stock=10</code>, ambas restan 1 y escriben <code>9</code> (debió ser <code>8</code>).</td><td>Descuadre de inventario o saldo bancario duplicado.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Cómo Prevenir Lost Update Atómicamente</h3>
        <pre class="sql">-- MAL (Lee en app Stock=10 y luego manda UPDATE SET Stock=9 → Lost Update)
-- BIEN (Actualización atómica en el motor con condición de seguridad):
UPDATE dbo.Dim_Productos
SET Stock = Stock - 1
OUTPUT INSERTED.ProductoID, DELETED.Stock AS StockAntes, INSERTED.Stock AS StockDespues
WHERE ProductoID = 1 AND Stock >= 1;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ProductoID</th><th>StockAntes</th><th>StockDespues</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>1</td><td>45</td><td>44</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Operación atómica inmune a Lost Updates bajo alta concurrencia.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (ROWVERSION)</div>
          <p>Para concurrencia optimista en formularios web/móvil, agrega una columna <code>ROWVERSION</code> (timestamp binario) y verifica <code>WHERE ID=@Id AND Version=@VerOriginal</code> en el <code>UPDATE</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Simula una <em>Dirty Read</em> en 2 ventanas de SSMS usando <code>SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED</code> en la ventana lectora mientras la otra hace <code>UPDATE</code> sin <code>COMMIT</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuál es la diferencia exacta entre Non-Repeatable Read y Phantom Read?</strong><br>
        <strong>R:</strong> <em>Non-Repeatable</em> ocurre por un <code>UPDATE/DELETE</code> sobre filas ya existentes; <em>Phantom</em> ocurre por un <code>INSERT</code> de filas nuevas que cumplen el filtro <code>WHERE</code>.</p>
      </div>
    `
  },
  // PÁGINA 37
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 4 • Niveles de Aislamiento • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Niveles de Aislamiento Pesimistas (NOLOCK a SERIALIZABLE)</h2>

      <div class="sec">
        <h3>📊 Matriz Completa de Niveles Pesimistas (Basados en Locks)</h3>
        <table class="data-table">
          <thead><tr><th>Nivel</th><th>Dirty Read</th><th>Non-Repeatable</th><th>Phantom</th><th>Comportamiento de Locks</th></tr></thead>
          <tbody>
            <tr><td><strong>READ UNCOMMITTED</strong></td><td>Sí ⚠️</td><td>Sí</td><td>Sí</td><td>No solicita Shared Locks (equivalente a <code>WITH (NOLOCK)</code>).</td></tr>
            <tr><td><strong>READ COMMITTED</strong> (Defecto)</td><td>No ✔</td><td>Sí</td><td>Sí</td><td>Libera Shared Locks apenas termina de leer cada fila/página.</td></tr>
            <tr><td><strong>REPEATABLE READ</strong></td><td>No ✔</td><td>No ✔</td><td>Sí</td><td>Mantiene Shared Locks hasta el <code>COMMIT/ROLLBACK</code>.</td></tr>
            <tr><td><strong>SERIALIZABLE</strong></td><td>No ✔</td><td>No ✔</td><td>No ✔</td><td>Usa <strong>Key-Range Locks</strong>: bloquea rangos completos (máxima contención).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Los Peligros Reales de WITH (NOLOCK)</h3>
        <p>Muchos desarrolladores usan <code>NOLOCK</code> pensando "solo lee un dato viejo". Falso: durante un <em>Page Split</em> de un índice B+Tree, <code>NOLOCK</code> puede <strong>leer la misma fila dos veces</strong>, <strong>omitir filas confirmadas</strong> o lanzar el error fatal 601 (<em>Could not continue scan with NOLOCK due to data movement</em>).</p>
        <pre class="sql">-- Cambiar nivel de aislamiento solo para la sesión actual
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
BEGIN TRANSACTION;
    SELECT ProductoID, Stock FROM dbo.Dim_Productos WHERE ProductoID = 1; -- Bloquea cambios a esta fila
COMMIT TRANSACTION;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ProductoID</th><th>Stock</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>1</td><td>45</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Shared Lock retenido hasta el COMMIT: nadie puede alterar Stock en medio.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (SERIALIZABLE)</div>
          <p>Usa <code>SERIALIZABLE</code> solo en operaciones ultra-cortas donde un fantasma sea inaceptable (ej. generación de secuencias fiscales NCF/e-CF).</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Prueba <code>SERIALIZABLE</code> en una pestaña haciendo <code>SELECT * FROM Dim_Productos WHERE ProductoID BETWEEN 1 AND 5</code> dentro de <code>BEGIN TRAN</code> e intenta insertar en ese rango desde otra pestaña.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué <code>WITH (NOLOCK)</code> puede devolver totales incorrectos incluso si nadie hace <code>ROLLBACK</code>?</strong><br>
        <strong>R:</strong> Porque los <em>Page Splits</em> mueven filas mientras el escaneo sin bloqueo avanza, causando lecturas duplicadas o filas saltadas.</p>
      </div>
    `
  },
  // PÁGINA 38
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 4 • Niveles de Aislamiento • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Niveles Optimistas: RCSI y SNAPSHOT (Version Store)</h2>

      <div class="sec">
        <h3>📘 Concurrencia Moderna sin Bloqueos entre Lectores y Escritores</h3>
        <p>SQL Server ofrece dos niveles basados en versionado de filas (<strong>MVCC</strong>) que eliminan los bloqueos de lectura sin sacrificar exactitud: <strong>RCSI</strong> (<em>Read Committed Snapshot Isolation</em>, a nivel de sentencia) y <strong>SNAPSHOT</strong> (a nivel de toda la transacción).</p>
        <table class="data-table">
          <thead><tr><th>Característica</th><th>RCSI</th><th>SNAPSHOT</th></tr></thead>
          <tbody>
            <tr><td><strong>Foto consistente</strong></td><td>Al inicio de cada <strong>sentencia</strong> <code>SELECT</code>.</td><td>Al inicio de toda la <strong>transacción</strong>.</td></tr>
            <tr><td><strong>Cambios en app</strong></td><td>Ninguno (reemplaza el comportamiento de <code>READ COMMITTED</code>).</td><td>Requiere <code>SET TRANSACTION ISOLATION LEVEL SNAPSHOT</code>.</td></tr>
            <tr><td><strong>Conflicto de escritura</strong></td><td>No lanza error 3960 (usa bloqueos normales al escribir).</td><td>Si dos sesiones modifican la misma fila, lanza <strong>Error 3960</strong> (Update Conflict).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Habilitar RCSI en VentasAnalitica360 (T-SQL)</h3>
        <pre class="sql">-- Habilitar RCSI (requiere acceso exclusivo momentáneo)
ALTER DATABASE VentasAnalitica360
SET READ_COMMITTED_SNAPSHOT ON WITH ROLLBACK IMMEDIATE;

-- Habilitar también SNAPSHOT explícito:
ALTER DATABASE VentasAnalitica360 SET ALLOW_SNAPSHOT_ISOLATION ON;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (sys.databases)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>name</th><th>is_read_committed_snapshot_on</th><th>snapshot_isolation_state_desc</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>VentasAnalitica360</td><td>1 (Activo ✔)</td><td>ON</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Lectores ya no bloquean escritores ni viceversa.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Monitoreo TempDB)</div>
          <p>Al activar RCSI, vigila el tamaño del Version Store en <code>sys.dm_tran_version_store_space_usage</code> y evita transacciones abiertas durante horas (impiden limpiar versiones viejas).</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Activa RCSI en tu base local <code>VentasAnalitica360</code> y repite el experimento de la Pág. 33: verás que la segunda ventana ya <strong>no se bloquea</strong> y lee el stock anterior confirmado.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista Senior</h4>
        <p><strong>P: ¿Por qué Azure SQL Database activa RCSI por defecto mientras SQL Server On-Premises no?</strong><br>
        <strong>R:</strong> On-Premises mantiene <code>READ COMMITTED</code> clásico por compatibilidad con apps legacy de 20 años; Azure SQL prioriza máxima concurrencia moderna sin bloqueos de lectura.</p>
      </div>
    `
  },
  // PÁGINA 39
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 4 • Motor de Bloqueos • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Jerarquía de Locks, Modos (S, X, U, IS, IX) y Lock Escalation</h2>

      <div class="sec">
        <h3>📘 Granularidad y Modos de Bloqueo en SQL Server</h3>
        <p>El <em>Lock Manager</em> equilibra concurrencia y memoria eligiendo la granularidad óptima: <code>RID/KEY</code> (fila) → <code>PAGE</code> (8 KB) → <code>TABLE</code>. Para evitar que un usuario bloquee una tabla entera sin saber que alguien ya bloqueó una fila dentro, SQL Server usa <strong>Intent Locks</strong> (<code>IS</code>, <code>IX</code>) en los niveles superiores.</p>
        <table class="data-table">
          <thead><tr><th>Modo Lock</th><th>Nombre</th><th>Uso</th><th>Compatible con</th></tr></thead>
          <tbody>
            <tr><td><strong>S</strong></td><td>Shared (Compartido)</td><td>Lecturas (<code>SELECT</code>).</td><td>Otros <code>S</code>, <code>IS</code> y <code>U</code>.</td></tr>
            <tr><td><strong>X</strong></td><td>Exclusive (Exclusivo)</td><td>Escrituras (<code>INSERT, UPDATE, DELETE</code>).</td><td><strong>Ninguno</strong> (bloquea todo).</td></tr>
            <tr><td><strong>U</strong></td><td>Update</td><td>Fase de búsqueda de un <code>UPDATE</code> (previene deadlocks de conversión).</td><td><code>S</code> e <code>IS</code> (pero no otro <code>U</code>).</td></tr>
            <tr><td><strong>IS / IX</strong></td><td>Intent Shared / Exclusive</td><td>Avisa en la tabla/página que hay locks S o X en filas hijas.</td><td>Compatible entre <code>IS/IX</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: Lock Escalation (El Umbral de 5,000 Locks)</h3>
        <p>Cada lock consume ~96 bytes de RAM. Si una consulta masiva (ej. <code>UPDATE Fact_Ventas</code> sin filtro) supera <strong>5,000 locks</strong> en una sola tabla, SQL Server dispara <strong>Lock Escalation</strong>: convierte los 5,000 locks de fila en <strong>1 solo lock Exclusivo de TABLA completa</strong>, congelando a todos los demás usuarios.</p>
        <pre class="sql">-- Ver locks activos en tiempo real en tu base de datos
SELECT request_session_id, resource_type, request_mode, request_status
FROM sys.dm_tran_locks
WHERE resource_database_id = DB_ID('VentasAnalitica360');</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>request_session_id</th><th>resource_type</th><th>request_mode</th><th>request_status</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>54</td><td>OBJECT</td><td>IX</td><td>GRANT</td></tr>
              <tr><td class="rn">2</td><td>54</td><td>KEY</td><td>X</td><td>GRANT</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Lock X en fila (KEY) protegido por Intent Exclusive (IX) en tabla.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Borrado por Lotes)</div>
          <p>Para evitar Lock Escalation al borrar o actualizar millones de filas, hazlo en <strong>lotes de 4,000 filas</strong> (<code>DELETE TOP (4000)</code> en un bucle <code>WHILE</code>).</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta un <code>UPDATE</code> dentro de <code>BEGIN TRAN</code> sobre 10 filas y consulta <code>sys.dm_tran_locks</code> para ver los locks <code>KEY</code> (X) y <code>PAGE/OBJECT</code> (IX).</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿A partir de cuántos bloqueos suele dispararse <em>Lock Escalation</em> en SQL Server?</strong><br>
        <strong>R:</strong> Al superar <strong>5,000 locks</strong> sobre un mismo índice/tabla en una sola sentencia, convirtiéndolos en un bloqueo de tabla completa.</p>
      </div>
    `
  },
  // PÁGINA 40
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 4 • Diagnóstico Crítico • Senior / DBA • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Deadlocks (Interbloqueos): Anatomía y 5 Reglas de Erradicación</h2>

      <div class="sec">
        <h3>🚨 Anatomía de un Abrazo Mortal (Error 1205)</h3>
        <p>Un <strong>Deadlock</strong> ocurre cuando la Sesión A bloquea el Recurso 1 y pide el Recurso 2, mientras la Sesión B bloquea el Recurso 2 y pide el Recurso 1. Ninguna puede avanzar. Cada 5 segundos, el <em>Lock Monitor</em> detecta el ciclo, elige una <strong>víctima</strong> (la transacción más barata de revertir), la mata con <strong>Error 1205</strong> y permite continuar a la ganadora.</p>
        <div class="flow">
          <div class="flow-node blue">Sesión A<br><small>Tiene Lock Tabla 1</small></div><span class="flow-arrow">⇄</span>
          <div class="flow-node rose">CICLO DEADLOCK<br><small>Error 1205</small></div><span class="flow-arrow">⇄</span>
          <div class="flow-node purple">Sesión B<br><small>Tiene Lock Tabla 2</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>🛡️ Las 5 Reglas de Oro para Erradicar Deadlocks</h3>
        <table class="data-table">
          <thead><tr><th>#</th><th>Regla Arquitectónica</th><th>Por Qué Funciona</th></tr></thead>
          <tbody>
            <tr><td>1</td><td><strong>Mismo orden de acceso</strong></td><td>Si todos los SPs actualizan primero <code>Dim_Productos</code> y luego <code>Fact_Ventas</code>, el ciclo es matemáticamente imposible.</td></tr>
            <tr><td>2</td><td><strong>Transacciones cortas</strong></td><td>Jamás esperes entrada del usuario o llamadas HTTP externas dentro de un <code>BEGIN TRAN</code>.</td></tr>
            <tr><td>3</td><td><strong>Índices óptimos</strong></td><td>Menos filas escaneadas = menos locks adquiridos y menos probabilidad de cruce.</td></tr>
            <tr><td>4</td><td><strong>Activar RCSI</strong></td><td>Elimina los deadlocks clásicos entre lectores (S) y escritores (X).</td></tr>
            <tr><td>5</td><td><strong>Reintento en App</strong></td><td>Capturar Error 1205 en el backend (.NET/Polly) y reintentar 2–3 veces con backoff.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Controlar Prioridad ante Deadlocks en Jobs Batch</h3>
        <pre class="sql">-- En un proceso nocturno secundario, indícale a SQL Server que sea la víctima si choca con una venta
SET DEADLOCK_PRIORITY LOW;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span>Results</span><span class="ssms-tab-active">Messages (Víctima del Deadlock)</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Mensaje del Motor SQL Server</th></tr></thead>
            <tbody><tr><td class="rn">!</td><td style="color:#b91c1c;">Msg 1205: Transaction (Process ID 58) was deadlocked on lock resources with another process and has been chosen as the deadlock victim. Rerun the transaction.</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>La venta principal continúa sin interrupción; el job nocturno reintenta.</span><span>Error 1205</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (system_health)</div>
          <p>No necesitas activar trazas manuales para ver deadlocks pasados: SQL Server guarda automáticamente el <strong>XML Deadlock Graph</strong> en la sesión de Extended Events <code>system_health</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Provoca un deadlock controlado en 2 ventanas de SSMS (Ventana 1: Producto 1 → Producto 2; Ventana 2: Producto 2 → Producto 1) y observa el Error 1205 en vivo.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cómo decide SQL Server qué sesión matar cuando detecta un Deadlock?</strong><br>
        <strong>R:</strong> Primero respeta <code>DEADLOCK_PRIORITY</code>; si empatan, elige como víctima la transacción que haya generado <strong>menos bytes en el Transaction Log</strong> (la más rápida de revertir).</p>
      </div>
    `
  }
];

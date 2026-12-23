// VOLUMEN 3: ACID, Niveles de Aislamiento, Deadlocks, Instalación/Red, Seguridad/Cifrado, Algoritmos Internos y DBA
window.SQL_VOL3 = [
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen III • Transacciones y Confiabilidad</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Propiedades ACID, WAL y Comandos TCL</h2>

      <div class="sec">
        <h3>Los 4 Pilares ACID en Sistemas Críticos</h3>
        <div class="grid-2">
          <div class="card card-blue"><div class="card-title">A — Atomicidad (Todo o Nada)</div><p>Una transacción se ejecuta al 100% o se revierte por completo (<code>ROLLBACK</code>). Jamás queda a medias.</p></div>
          <div class="card card-green"><div class="card-title">C — Consistencia</div><p>La BD pasa de un estado válido a otro estado válido respetando PK, FK, <code>CHECK</code> y triggers.</p></div>
          <div class="card card-amber"><div class="card-title">I — Aislamiento (Isolation)</div><p>Transacciones simultáneas no se corrompen entre sí gracias a bloqueos (Locks) o MVCC.</p></div>
          <div class="card card-purple"><div class="card-title">D — Durabilidad (WAL)</div><p>Tras <code>COMMIT</code>, los cambios se escriben primero en el <strong>Transaction Log (WAL)</strong> y sobreviven a apagones.</p></div>
        </div>
      </div>

      <div class="sec">
        <h3>Transacción Segura con TRY/CATCH y SAVEPOINT en T-SQL</h3>
        <pre class="sql">BEGIN TRY
    BEGIN TRANSACTION;
        UPDATE dbo.Dim_Productos SET Stock = Stock - 2 WHERE ProductoID = 1;
        SAVE TRANSACTION PuntoStock; -- Punto de restauración parcial
        INSERT INTO dbo.Fact_Ventas (ClienteID, ProductoID, VendedorID, FechaID, Cantidad, MetodoPago, EstatusEntrega)
        VALUES (10, 1, 2, 100, 2, 'Transferencia', 'Entregado');
    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    THROW; -- Propaga el error real al cliente
END CATCH;</pre>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen III • Concurrencia Profunda</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Niveles de Aislamiento, Locks y Deadlocks</h2>

      <div class="sec">
        <h3>Matriz de Niveles de Aislamiento SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Nivel de Aislamiento</th><th>Dirty Read</th><th>Non-Repeatable</th><th>Phantom Read</th><th>Uso en Producción</th></tr></thead>
          <tbody>
            <tr><td><strong>READ UNCOMMITTED</strong> (<code>NOLOCK</code>)</td><td>Sí (peligroso)</td><td>Sí</td><td>Sí</td><td>Solo reportes aproximados sin bloqueo.</td></tr>
            <tr><td><strong>READ COMMITTED</strong> (Defecto)</td><td>No</td><td>Sí</td><td>Sí</td><td>Estándar OLTP en SQL Server.</td></tr>
            <tr><td><strong>REPEATABLE READ</strong></td><td>No</td><td>No</td><td>Sí</td><td>Lecturas consistentes de mismas filas.</td></tr>
            <tr><td><strong>SERIALIZABLE</strong></td><td>No</td><td>No</td><td>No</td><td>Máxima consistencia (más bloqueos).</td></tr>
            <tr><td><strong>SNAPSHOT / RCSI</strong></td><td>No</td><td>No</td><td>No</td><td>Versionado de filas en <code>tempdb</code> (cero bloqueos de lectura).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec grid-2">
        <div class="card card-rose">
          <div class="card-title">⚠️ ¿Qué es un Deadlock (Abrazo Mortal)?</div>
          <p>Ocurre cuando la Transacción A bloquea la Tabla 1 y espera la Tabla 2, mientras la Transacción B bloquea la Tabla 2 y espera la Tabla 1. SQL Server mata a la "víctima" (Error 1205) y revierte su transacción.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">✔ Cómo Prevenir Deadlocks</div>
          <ul>
            <li>Accede a las tablas siempre en el <strong>mismo orden</strong>.</li>
            <li>Mantén transacciones <strong>cortas y rápidas</strong>.</li>
            <li>Usa índices adecuados y habilita <strong>RCSI</strong> (<code>READ_COMMITTED_SNAPSHOT</code>).</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen III • Infraestructura y Red</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Instalación SQL Express, SSMS y Puertos Seguros</h2>

      <div class="sec grid-2">
        <div class="card card-blue">
          <div class="card-title">⚙️ Instalación SQL Express + SSMS</div>
          <ul>
            <li>Elige instalación <strong>Personalizada</strong> (control de rutas y memoria).</li>
            <li>Instancia: <code>MSSQLSERVER</code> (defecto) o <code>SQLEXPRESS</code>.</li>
            <li>Autenticación: <strong>Modo Mixto</strong> (Windows + SQL) con clave fuerte para <code>sa</code>.</li>
            <li>Intercalación: <code>Modern_Spanish_CI_AS</code>.</li>
            <li>Instala <strong>SSMS</strong> y conéctate a <code>localhost</code> o <code>.\\SQLEXPRESS</code>.</li>
          </ul>
        </div>
        <div class="card card-purple">
          <div class="card-title">🌐 Habilitar Conexiones Remotas</div>
          <ul>
            <li>1. SSMS → Propiedades → <em>Allow remote connections</em>.</li>
            <li>2. <strong>SQL Server Configuration Manager</strong> → Habilitar <strong>TCP/IP</strong>.</li>
            <li>3. En <code>IPAll</code>: borrar <em>TCP Dynamic Ports</em> y fijar <strong>1433</strong> (o puerto personalizado).</li>
            <li>4. Crear regla de entrada en <strong>Firewall de Windows</strong> y reiniciar el servicio.</li>
          </ul>
        </div>
      </div>

      <div class="sec">
        <h3>Puertos Oficiales y Seguridad de Red</h3>
        <table class="data-table">
          <thead><tr><th>Puerto</th><th>Protocolo</th><th>Servicio / Propósito</th><th>Recomendación de Seguridad</th></tr></thead>
          <tbody>
            <tr><td><strong>1433</strong></td><td>TCP</td><td>Instancia por defecto SQL Server</td><td>Nunca exponer a Internet pública; usar VPN + TLS 1.3.</td></tr>
            <tr><td><strong>1434</strong></td><td>UDP</td><td><strong>SQL Server Browser</strong> (instancias nombradas)</td><td>Deshabilitar si usas puerto estático conocido.</td></tr>
            <tr><td><strong>1434</strong></td><td>TCP</td><td><strong>DAC</strong> (Dedicated Admin Connection)</td><td>Solo acceso local para emergencias de DBA.</td></tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen III • Seguridad y Cifrado Enterprise</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Seguridad, Roles, Cifrado (TDE/AE) y SQL Injection</h2>

      <div class="sec">
        <h3>Capas de Cifrado y Protección de Datos en SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Tecnología</th><th>Qué Protege</th><th>Cómo Funciona</th></tr></thead>
          <tbody>
            <tr><td><strong>TLS / SSL</strong></td><td>Datos <strong>en tránsito</strong></td><td>Cifra el tráfico cliente ↔ servidor (<code>Encrypt=True</code>).</td></tr>
            <tr><td><strong>TDE</strong></td><td>Datos <strong>en reposo</strong> (disco y backups)</td><td>Cifra archivos <code>.mdf</code>, <code>.ldf</code> y <code>.bak</code> de forma transparente.</td></tr>
            <tr><td><strong>Always Encrypted</strong></td><td>Columnas ultracrípticas (tarjetas, cédulas)</td><td>El cliente cifra/descifra; <strong>ni siquiera el DBA</strong> puede ver el dato real.</td></tr>
            <tr><td><strong>DDM (Masking)</strong></td><td>Exposición en pantalla</td><td>Enmascara dinámicamente (ej. <code>j***@dominio.com</code>) a usuarios sin permiso.</td></tr>
            <tr><td><strong>RLS (Row-Level)</strong></td><td>Aislamiento por fila</td><td>Un vendedor solo ve las ventas de su propia <code>Zona</code> automáticamente.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>Roles, Permisos y Defensa contra SQL Injection</h3>
        <pre class="sql">-- Principio de Mínimo Privilegio (Login → User → Role → Permiso)
CREATE LOGIN app_ventas WITH PASSWORD = 'ClaveFuerte!2026';
CREATE USER app_ventas FOR LOGIN app_ventas;
ALTER ROLE db_datareader ADD MEMBER app_ventas;
DENY DELETE ON dbo.Fact_Ventas TO app_ventas; -- DENY siempre gana a GRANT

-- NUNCA concatenes strings ('SELECT ... WHERE id=' + input): usa consultas parametrizadas
EXEC sp_executesql N'SELECT Nombre FROM dbo.Dim_Clientes WHERE ClienteID = @Id',
                   N'@Id INT', @Id = 101;</pre>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen III • Motor Interno y Algoritmos</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Algoritmos del Motor: B+Tree, Seek/Scan y JOINs</h2>

      <div class="sec">
        <h3>¿Cómo Ejecuta SQL Server una Consulta Internamente?</h3>
        <div class="flow">
          <div class="flow-node blue">1. Parser<br><small>Sintaxis T-SQL</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">2. Algebrizer<br><small>Valida tablas/cols</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node amber">3. Optimizer<br><small>Estadísticas y Costos</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">4. Execution Plan<br><small>Nested/Hash/Merge</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>Los 3 Algoritmos Físicos de JOIN en SQL Server</h3>
        <table class="data-table">
          <thead><tr><th>Algoritmo</th><th>Cuándo lo Elige el Optimizador</th><th>Complejidad / Requisito</th></tr></thead>
          <tbody>
            <tr><td><strong>Nested Loops</strong></td><td>Una tabla muy pequeña y la otra con un buen índice.</td><td>Ultra rápido para pocas filas; malo sin índice.</td></tr>
            <tr><td><strong>Merge Join</strong></td><td>Ambas entradas ya están <strong>ordenadas</strong> por la llave del JOIN.</td><td>Excelente en rangos grandes ordenados (<code>O(N + M)</code>).</td></tr>
            <tr><td><strong>Hash Match</strong></td><td>Tablas grandes <strong>sin orden previo</strong> ni índices útiles.</td><td>Construye una tabla Hash en memoria (<code>tempdb</code> si desborda).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>Árboles B+Tree: Index Seek vs Table Scan y Covering Index</h3>
        <p>Un índice <strong>Clustered</strong> ordena físicamente la tabla en las hojas del B+Tree (solo 1 por tabla). Un <strong>Non-Clustered</strong> guarda punteros; si pide columnas extra ocurre un <em>Key Lookup</em> costoso, que se elimina usando <code>INCLUDE</code> (Covering Index):</p>
        <pre class="sql">-- Covering Index: resuelve la consulta 100% con Index Seek sin tocar la tabla base
CREATE NONCLUSTERED INDEX IX_FactVentas_Estatus
ON dbo.Fact_Ventas (EstatusEntrega, FechaID)
INCLUDE (ClienteID, Cantidad, Descuento);</pre>
      </div>
    `
  },
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Volumen III • Administración DBA en Producción</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Administración DBA: Backups, Restore y Mantenimiento</h2>

      <div class="sec">
        <h3>Estrategia de Backups 3-2-1 y Modelos de Recuperación</h3>
        <table class="data-table">
          <thead><tr><th>Tipo de Backup</th><th>Qué Guarda</th><th>Frecuencia Típica</th></tr></thead>
          <tbody>
            <tr><td><strong>Full Backup</strong></td><td>Toda la base de datos completa.</td><td>Diario (madrugada) o semanal.</td></tr>
            <tr><td><strong>Differential</strong></td><td>Solo las páginas modificadas desde el último <strong>Full</strong>.</td><td>Cada 4–6 horas.</td></tr>
            <tr><td><strong>Transaction Log</strong></td><td>Todas las transacciones desde el último Log Backup (permite <strong>Point-in-Time</strong>).</td><td>Cada 15 minutos (requiere modelo <code>FULL</code>).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>Comandos Esenciales de todo DBA en SQL Server</h3>
        <pre class="sql">-- 1. Backup Completo comprimido con verificación de integridad (CHECKSUM)
BACKUP DATABASE VentasAnalitica360
TO DISK = 'C:\\Backups\\VentasAnalitica360_Full.bak'
WITH COMPRESSION, CHECKSUM, STATS = 10;

-- 2. Verificar corrupción física o lógica de la base de datos
DBCC CHECKDB ('VentasAnalitica360') WITH NO_INFOMSGS;

-- 3. Mantenimiento de índices (REORGANIZE si frag 5-30%; REBUILD si >30%)
ALTER INDEX IX_FactVentas_Estatus ON dbo.Fact_Ventas REBUILD WITH (ONLINE = ON);</pre>
      </div>

      <div class="takeaways">
        <h4>RPO vs RTO (Métricas de Continuidad de Negocio)</h4>
        <ul>
          <li><strong>RPO (Recovery Point Objective):</strong> Cuántos minutos de datos puedes permitirte perder (ej. 15 min → Log Backup cada 15 min).</li>
          <li><strong>RTO (Recovery Time Objective):</strong> En cuánto tiempo máximo debes restaurar el servicio tras un desastre.</li>
        </ul>
      </div>
    `
  }
];

// VOLUMEN 10: ADMINISTRACIÓN DBA, BACKUPS, MONITOREO Y BANCO DE ENTREVISTAS (Páginas 91 a 100 + Contraportada)
window.SQL_VOL10 = [
  // PÁGINA 91
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 10 • Administración DBA • Avanzado • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Modelos de Recuperación (SIMPLE, FULL, BULK_LOGGED) y VLFs</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Gobernanza del Transaction Log (.ldf)</h3>
        <p>El <strong>Recovery Model</strong> determina cómo SQL Server registra las transacciones en el <em>Transaction Log</em> y cuándo permite truncar (reutilizar) el espacio de sus <strong>VLFs</strong> (<em>Virtual Log Files</em>). Elegir el modelo correcto define si puedes recuperar una base de datos al segundo exacto previo a un desastre o solo hasta el último backup completo/diferencial.</p>
        <table class="data-table">
          <thead><tr><th>Modelo</th><th>Retención en Log</th><th>Point-in-Time</th><th>Uso Recomendado</th></tr></thead>
          <tbody>
            <tr><td><strong>SIMPLE</strong></td><td>Se trunca en cada <code>CHECKPOINT</code></td><td>✖ No</td><td>Desarrollo, QA y Data Warehouses recargables desde cero.</td></tr>
            <tr><td><strong>FULL</strong></td><td>Retiene TODO hasta que haya <code>BACKUP LOG</code></td><td><strong>✔ Sí (al segundo)</strong></td><td>Producción crítica (ERP, Bancos, <code>VentasAnalitica360</code>).</td></tr>
            <tr><td><strong>BULK_LOGGED</strong></td><td>Log mínimo en cargas <code>BULK/INDEX</code></td><td>⚠ Limitado</td><td>Ventanas nocturnas de carga masiva (volver luego a <code>FULL</code>).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Auditando Modelo de Recuperación y VLFs</h3>
        <pre class="sql">-- Verificar modelo de recuperación actual y cantidad de Virtual Log Files (VLFs)
SELECT name, recovery_model_desc, log_reuse_wait_desc
FROM sys.databases WHERE name = 'VentasAnalitica360';

SELECT COUNT(*) AS TotalVLFs, SUM(vlf_size_mb) AS LogTotalMB
FROM sys.dm_db_log_info(DB_ID('VentasAnalitica360'));</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>name</th><th>recovery_model_desc</th><th>log_reuse_wait_desc</th><th>TotalVLFs</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>VentasAnalitica360</td><td>FULL</td><td>LOG_BACKUP</td><td>12</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Si TotalVLFs supera ~1,000, el arranque y los backups se vuelven lentos.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (El Error Clásico del Disco Lleno)</div>
          <p>Dejar una BD en <code>FULL</code> sin programar <code>BACKUP LOG</code> hace crecer el <code>.ldf</code> hasta llenar el disco. La solución jamás es <code>SHRINKFILE</code> diario: es programar backups de Log cada 15 min.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Cambia temporalmente una BD de prueba a <code>FULL</code>, revisa <code>log_reuse_wait_desc</code> en <code>sys.databases</code> y observa cómo cambia tras un <code>BACKUP LOG</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué significa <code>log_reuse_wait_desc = ACTIVE_TRANSACTION</code> o <code>LOG_BACKUP</code>?</strong><br>
        <strong>R:</strong> Indica la razón exacta por la cual SQL Server no puede reutilizar VLFs del log: o falta ejecutar un <code>BACKUP LOG</code> (en modelo <code>FULL</code>), o existe una transacción abierta sin <code>COMMIT</code> reteniendo el <em>MinLSN</em>.</p>
      </div>
    `
  },
  // PÁGINA 92
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 10 • Respaldos Empresariales • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Estrategia Integral de Backups (FULL, DIFF, LOG, COPY_ONLY)</h2>

      <div class="sec">
        <h3>📘 Definición Formal: La Cadena LSN Inquebrantable</h3>
        <p>Un plan de respaldo profesional combina tres tipos de copia encadenados mediante el <strong>LSN</strong> (<em>Log Sequence Number</em>): el <strong>FULL</strong> (línea base completa), el <strong>DIFFERENTIAL</strong> (acumula solo las <em>extents</em> modificadas desde el último FULL gracias al mapa DCM) y el <strong>TRANSACTION LOG</strong> (copia secuencial de operaciones desde el último backup de log).</p>
        <table class="data-table">
          <thead><tr><th>Tipo de Backup</th><th>Qué Copia</th><th>Rompe Cadena LSN</th><th>Frecuencia Típica</th></tr></thead>
          <tbody>
            <tr><td><strong>FULL</strong></td><td>Todas las páginas asignadas + log activo</td><td>Inicia nueva base</td><td>Diario o semanal (madrugada).</td></tr>
            <tr><td><strong>DIFFERENTIAL</strong></td><td>Solo páginas cambiadas desde último FULL</td><td>No</td><td>Cada 4 o 6 horas.</td></tr>
            <tr><td><strong>TRANSACTION LOG</strong></td><td>Registros del <code>.ldf</code> desde último LOG</td><td>No (trunca VLFs)</td><td>Cada 10–15 minutos (solo FULL/BULK).</td></tr>
            <tr><td><strong>COPY_ONLY</strong></td><td>Copia FULL puntual ad-hoc</td><td><strong>No</strong> (seguro para QA)</td><td>Antes de despliegues o exportar a Dev.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Suite de Backups con Compresión, Checksum y Verificación</h3>
        <pre class="sql">-- Backup FULL seguro con CHECKSUM y compresión nativa
BACKUP DATABASE VentasAnalitica360
TO DISK = 'C:\Backups\VentasAnalitica360_FULL.bak'
WITH COMPRESSION, CHECKSUM, STATS = 25;

-- Verificar integridad del archivo .bak sin restaurar la BD
RESTORE VERIFYONLY FROM DISK = 'C:\Backups\VentasAnalitica360_FULL.bak' WITH CHECKSUM;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span>Results</span><span class="ssms-tab-active">Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Fase</th><th>Resultado</th><th>TamanoComprimido</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>BACKUP DATABASE</td><td>100% processed (CHECKSUM validado)</td><td>42.6 MB</td></tr>
              <tr><td class="rn">2</td><td>RESTORE VERIFYONLY</td><td>The backup set on file 1 is valid.</td><td>42.6 MB</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Regla 3-2-1: 3 copias, 2 medios distintos, 1 fuera de sitio (Nube/S3/Azure).</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Usa Siempre COPY_ONLY en Ad-Hoc)</div>
          <p>Si sacas un backup <code>FULL</code> manual para copiar datos a Dev sin <code>COPY_ONLY</code>, reseteas el mapa diferencial (DCM) y rompes la cadena de los backups diferenciales nocturnos.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Consulta la tabla histórica <code>msdb.dbo.backupset</code> para listar la fecha, tipo (<code>D</code>, <code>I</code>, <code>L</code>) y tamaño comprimido de los últimos respaldos.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué <code>RESTORE VERIFYONLY</code> no garantiza al 100% que la base podrá restaurarse sin errores?</strong><br>
        <strong>R:</strong> Porque solo valida cabeceras y checksums del archivo <code>.bak</code>, pero no recrea la BD ni aplica el log. La única prueba 100% infalible es un <strong>simulacro real de restauración</strong> periódica en un servidor aislado.</p>
      </div>
    `
  },
  // PÁGINA 93
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 10 • Disaster Recovery • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Recuperación ante Desastres: STOPAT, Tail-Log, NORECOVERY y RPO/RTO</h2>

      <div class="sec">
        <h3>📘 Definición Formal: De RPO/RTO a Point-in-Time Recovery</h3>
        <p>Todo plan de continuidad se mide en dos métricas: <strong>RPO</strong> (<em>Recovery Point Objective</em>: máxima pérdida de datos tolerable en tiempo, ej. 5 minutos) y <strong>RTO</strong> (<em>Recovery Time Objective</em>: máximo tiempo tolerable con el sistema caído). Si alguien ejecuta un <code>DELETE</code> sin <code>WHERE</code> a las 14:22:00, el DBA realiza primero un <strong>Tail-Log Backup</strong> (capturando el último tramo del log vivo) y restaura la secuencia con <code>NORECOVERY</code> hasta detenerse exactamente en <code>14:21:55</code> usando <code>STOPAT</code>.</p>
        <div class="flow">
          <div class="flow-node rose">1. Tail-Log Backup<br><small>NORECOVERY (bloquea BD)</small></div><span class="flow-arrow">→</span>
          <div class="flow-node blue">2. Restore FULL<br><small>WITH NORECOVERY</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">3. Restore DIFF<br><small>WITH NORECOVERY</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">4. Restore LOGs<br><small>STOPAT + RECOVERY</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Secuencia Real Point-in-Time con STOPAT</h3>
        <pre class="sql">-- 1. Respaldar la cola del log vivo dejando la BD en estado Restoring
BACKUP LOG VentasAnalitica360 TO DISK = 'C:\Backups\Tail.trn' WITH NO_TRUNCATE, NORECOVERY;
-- 2. Restaurar FULL + último DIFF dejando la BD abierta a más archivos (NORECOVERY)
RESTORE DATABASE VentasAnalitica360 FROM DISK = 'C:\Backups\FULL.bak' WITH NORECOVERY, REPLACE;
RESTORE DATABASE VentasAnalitica360 FROM DISK = 'C:\Backups\DIFF.bak' WITH NORECOVERY;
-- 3. Aplicar LOG deteniéndose 5 segundos antes del accidente y poner ONLINE (RECOVERY)
RESTORE LOG VentasAnalitica360 FROM DISK = 'C:\Backups\Tail.trn'
WITH RECOVERY, STOPAT = '2026-12-22T14:21:55';</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span>Results</span><span class="ssms-tab-active">Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>PasoRestore</th><th>EstadoBD</th><th>DatoRecuperado</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>FULL + DIFF (NORECOVERY)</td><td>RESTORING...</td><td>Hasta las 12:00:00</td></tr>
              <tr><td class="rn">2</td><td>LOG + STOPAT (RECOVERY)</td><td>ONLINE ✔</td><td>5,200 filas intactas hasta 14:21:55</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Mientras esté en NORECOVERY nadie puede conectarse; RECOVERY ejecuta UNDO y la abre.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Olvidaste NORECOVERY en un Paso)</div>
          <p>Si restauras el <code>FULL</code> con <code>RECOVERY</code> por error, SQL Server cierra la cadena y no te dejará aplicar el <code>DIFF</code> ni los <code>LOGs</code>; tendrás que reiniciar desde el <code>FULL</code>.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>En una BD de pruebas, inserta una fila, toma un backup de log, borra la tabla por accidente y recupérala usando <code>RESTORE ... STOPAT</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Para qué sirve el Tail-Log Backup cuando el archivo de datos (.mdf) se corrompió o borró?</strong><br>
        <strong>R:</strong> Si el archivo <code>.ldf</code> sobrevivió, <code>BACKUP LOG ... WITH NO_TRUNCATE</code> extrae las transacciones confirmadas entre el último backup de log y el fallo, logrando <strong>RPO ≈ 0</strong>.</p>
      </div>
    `
  },
  // PÁGINA 94
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 10 • Salud e Integridad • Avanzado • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Integridad Física y Mantenimiento: DBCC CHECKDB, REBUILD y FILLFACTOR</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Detectar Corrupción Antes Que el Usuario</h3>
        <p>Los discos SSD/SAN pueden sufrir corrupción silenciosa (<em>bit rot</em>). <code>DBCC CHECKDB</code> valida la integridad estructural de todas las páginas, punteros B+Tree y asignación física de la base de datos. Paralelamente, las inserciones y borrados fragmentan los índices; según el porcentaje de fragmentación lógica, el DBA decide entre <code>REORGANIZE</code> (en línea, ligero) o <code>REBUILD</code> (reconstruye el B+Tree y actualiza estadísticas).</p>
        <table class="data-table">
          <thead><tr><th>Fragmentación</th><th>Acción Recomendada</th><th>Bloqueos y Log</th><th>Actualiza Estadísticas</th></tr></thead>
          <tbody>
            <tr><td><strong>&lt; 5% – 10%</strong></td><td>No hacer nada (ignorar en tablas &lt; 1,000 págs.)</td><td>Cero</td><td>No</td></tr>
            <tr><td><strong>10% – 30%</strong></td><td><code>ALTER INDEX ... REORGANIZE</code></td><td>Siempre Online · Bajo Log</td><td>No (ejecutar aparte)</td></tr>
            <tr><td><strong>&gt; 30%</strong></td><td><code>ALTER INDEX ... REBUILD</code></td><td>Offline (Online en Enterprise)</td><td><strong>✔ Sí (FULLSCAN)</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Chequeo de Corrupción y Mantenimiento Inteligente</h3>
        <pre class="sql">-- 1. Auditoría periódica de corrupción sin saturar mensajes informativos
DBCC CHECKDB ('VentasAnalitica360') WITH NO_INFOMSGS, ALL_ERRORMSGS;

-- 2. Reconstruir índice fragmentado dejando 15% libre en páginas (FILLFACTOR = 85)
ALTER INDEX PK_FactVentas ON dbo.Fact_Ventas
REBUILD WITH (FILLFACTOR = 85, SORT_IN_TEMPDB = ON);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Indice</th><th>FragAntes</th><th>FragDespues</th><th>FillFactor</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>PK_FactVentas</td><td>38.4%</td><td>0.2%</td><td>85% (15% espacio anti-Page Split)</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Commands completed successfully (0 allocation errors, 0 consistency errors).</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Usa Ola Hallengren)</div>
          <p>En producción no reinventes scripts frágiles: la industria usa la suite gratuita <em>SQL Server Maintenance Solution</em> de <strong>Ola Hallengren</strong> para <code>CHECKDB</code> e índices adaptativos.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Consulta <code>sys.dm_db_index_physical_stats(DB_ID(), NULL, NULL, NULL, 'LIMITED')</code> filtrando <code>page_count &gt; 100</code> para auditar fragmentación real.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuándo conviene usar un <code>FILLFACTOR</code> de 70–80% y cuándo dejar 100% (0)?</strong><br>
        <strong>R:</strong> En llaves secuenciales (<code>IDENTITY</code>) que siempre insertan al final deja <code>100%</code>. En tablas con <code>GUID</code> aleatorio o muchos <code>UPDATE</code> que ensanchan filas en medio del árbol, usa <code>70–85%</code> para absorber crecimientos sin <em>Page Splits</em>.</p>
      </div>
    `
  },
  // PÁGINA 95
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 10 • Telemetría y Tuning • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Monitoreo con DMVs (requests, wait_stats e index_usage_stats)</h2>

      <div class="sec">
        <h3>📘 Definición Formal: La Radiografía en Tiempo Real del Motor</h3>
        <p>Las <strong>DMVs</strong> (<em>Dynamic Management Views</em>) exponen el estado interno de memoria, hilos, bloqueos y esperas de SQL Server sin instalar agentes externos. Cuando un servidor está lento, un DBA Senior nunca adivina: revisa qué se está ejecutando ahora (<code>dm_exec_requests</code>), en qué recurso esperan los hilos (<code>dm_os_wait_stats</code>) y qué índices consumen escritura sin usarse en lecturas (<code>dm_db_index_usage_stats</code>).</p>
        <table class="data-table">
          <thead><tr><th>Wait Type Común</th><th>Qué Significa</th><th>Diagnóstico Inicial</th></tr></thead>
          <tbody>
            <tr><td><code>CXPACKET / CXCONSUMER</code></td><td>Paralelismo desbalanceado</td><td>Revisar <code>MAXDOP</code> y <em>Cost Threshold for Parallelism</em> (subir de 5 a 50).</td></tr>
            <tr><td><code>PAGEIOLATCH_SH/EX</code></td><td>Espera leyendo/escribiendo páginas de disco</td><td>Falta RAM (Buffer Pool), faltan índices o disco lento.</td></tr>
            <tr><td><code>LCK_M_X / LCK_M_S</code></td><td>Bloqueos entre sesiones</td><td>Transacciones largas sin índice o falta de <code>RCSI</code>.</td></tr>
            <tr><td><code>WRITELOG</code></td><td>Espera al vaciar Log Buffer a <code>.ldf</code></td><td>Disco del Transaction Log saturado o exceso de commits pequeños.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Top Consultas Activas y Bloqueos en Vivo</h3>
        <pre class="sql">SELECT r.session_id, r.status, r.blocking_session_id, r.wait_type,
       r.cpu_time, r.logical_reads, SUBSTRING(t.text, 1, 65) AS SQLTexto
FROM sys.dm_exec_requests r
CROSS APPLY sys.dm_exec_sql_text(r.sql_handle) t
WHERE r.session_id &gt; 50 AND r.session_id &lt;&gt; @@SPID
ORDER BY r.cpu_time DESC;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>session_id</th><th>status</th><th>blocking_session_id</th><th>wait_type</th><th>logical_reads</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>58</td><td>suspended</td><td>54</td><td>LCK_M_S</td><td>1420</td></tr>
              <tr><td class="rn">2</td><td>62</td><td>running</td><td>0</td><td class="null-val">NULL</td><td>98450</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>La sesión 54 está bloqueando a la 58; la sesión 62 devora I/O lógico.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (sp_WhoIsActive)</div>
          <p>En entornos de producción, instala el procedimiento gratuito <code>sp_WhoIsActive</code> de Adam Machanic: consolida sesiones, bloqueos, texto SQL y plan XML en una sola llamada.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Consulta <code>sys.dm_db_index_usage_stats</code> para detectar índices con <code>user_seeks = 0 AND user_scans = 0</code> y alto <code>user_updates</code> (candidatos a eliminar).</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué valor recomiendas para "Cost Threshold for Parallelism" y MAXDOP en SQL Server moderno?</strong><br>
        <strong>R:</strong> El valor de fábrica (<code>5</code>) paraleliza consultas minúsculas. Se recomienda subir <em>Cost Threshold</em> a <strong>35–50</strong> y configurar <strong>MAXDOP</strong> acorde a los núcleos NUMA (máximo 8) para evitar contención por paralelismo.</p>
      </div>
    `
  },
  // PÁGINA 96
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 10 • Automatización e Ingesta • Avanzado • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. SQL Server Agent, Jobs, Alerts, BULK INSERT y BCP</h2>

      <div class="sec">
        <h3>📘 Definición Formal: Operaciones Desatendidas e Ingesta Veloz</h3>
        <p><strong>SQL Server Agent</strong> es el servicio orquestador que ejecuta tareas programadas (<em>Jobs</em> divididos en <em>Steps</em> de T-SQL/PowerShell), dispara notificaciones por correo (<em>Database Mail</em>) ante errores de severidad alta (<strong>Alerts</strong> 17–25 o Error 823/824/825 de corrupción) y automatiza la higiene nocturna. Para ingerir millones de filas desde CSV/TSV a máxima velocidad, el motor ofrece <code>BULK INSERT</code> (desde T-SQL) y la utilidad de consola <code>bcp.exe</code>.</p>
        <div class="flow">
          <div class="flow-node blue">CSV / Feed Externo<br><small>bcp.exe / BULK INSERT</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">SQL Agent Job<br><small>Step 1: Carga · Step 2: MERGE</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">Alerts Sev. 19–25<br><small>Database Mail / Operator</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">VentasAnalitica360<br><small>100% Automatizado</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Carga Masiva con BULK INSERT y Comando BCP</h3>
        <pre class="sql">-- Ingesta rápida por lotes de 5,000 filas minimizando crecimiento de log (TABLOCK)
BULK INSERT dbo.Staging_Clientes
FROM 'C:\Imports\clientes_2026.csv'
WITH (FORMAT = 'CSV', FIRSTROW = 2, BATCHSIZE = 5000, TABLOCK, CODEPAGE = '65001');

-- Equivalente CLI desde terminal Windows/Linux (exportar/importar ultra rápido):
-- bcp VentasAnalitica360.dbo.Fact_Ventas out "C:\Exports\ventas.dat" -T -n -S "(localdb)\MSSQLLocalDB"</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span>Results</span><span class="ssms-tab-active">Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Job / Proceso</th><th>UltimoEstado</th><th>FilasProcesadas</th><th>Duracion</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>ETL_Diario_Ventas360</td><td>Succeeded ✔</td><td>50,000</td><td>00:00:02</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Nota: SQL Server Express no incluye SQL Server Agent (usar Task Scheduler + sqlcmd).</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Alertas Obligatorias de Corrupción)</div>
          <p>Configura siempre alertas en SQL Agent para los errores <strong>823, 824 y 825</strong> (errores de I/O en disco) y severidades <strong>17 a 25</strong>: te avisan antes de que la base caiga.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Exporta <code>Dim_Productos</code> a un archivo CSV usando <code>bcp</code> con formato de caracteres (<code>-c -t,</code>) y verifica el archivo generado.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué optimizaciones permiten que <code>BULK INSERT</code> logre carga mínimamente logueada?</strong><br>
        <strong>R:</strong> Tener la base en modelo <code>SIMPLE</code> o <code>BULK_LOGGED</code>, usar el hint <code>TABLOCK</code> y cargar en una tabla Heap vacía (o B+Tree vacío/ordenado con <code>ORDER</code>).</p>
      </div>
    `
  },
  // PÁGINA 97
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 10 • Banco de Entrevistas • Junior &amp; Semi-Senior • ⏱️ 7 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Banco de Entrevista Técnica: Junior y Semi-Senior (Preguntas 1 a 10)</h2>

      <div class="sec">
        <h3><span class="badge-level lvl-jr">JUNIOR</span> <span class="badge-level lvl-mid">SEMI-SENIOR</span> 10 Preguntas Clave con Respuesta Modelo</h3>
        <table class="data-table">
          <thead><tr><th>#</th><th>Pregunta Frecuente</th><th>Respuesta Modelo Directa y Precisa</th></tr></thead>
          <tbody>
            <tr><td><strong>1</strong></td><td>¿<code>DELETE</code> vs. <code>TRUNCATE</code> vs. <code>DROP</code>?</td><td><code>DELETE</code> borra fila a fila (logueado, permite <code>WHERE</code>); <code>TRUNCATE</code> desasigna páginas (resetea <code>IDENTITY</code>); <code>DROP</code> elimina la estructura.</td></tr>
            <tr><td><strong>2</strong></td><td>¿<code>WHERE</code> vs. <code>HAVING</code>?</td><td><code>WHERE</code> filtra filas <em>antes</em> del <code>GROUP BY</code>; <code>HAVING</code> filtra grupos <em>después</em> de agregar (<code>SUM/COUNT</code>).</td></tr>
            <tr><td><strong>3</strong></td><td>¿<code>UNION</code> vs. <code>UNION ALL</code>?</td><td><code>UNION</code> ordena y elimina duplicados (costoso); <code>UNION ALL</code> concatena todo tal cual (más rápido).</td></tr>
            <tr><td><strong>4</strong></td><td>¿Qué devuelve <code>COUNT(*)</code> vs. <code>COUNT(Col)</code>?</td><td><code>COUNT(*)</code> cuenta todas las filas; <code>COUNT(Col)</code> ignora los valores <code>NULL</code> de esa columna.</td></tr>
            <tr><td><strong>5</strong></td><td>¿Cómo manejar <code>NULL</code> al comparar?</td><td>Nunca uses <code>= NULL</code> (devuelve <code>UNKNOWN</code>); usa <code>IS NULL</code>, <code>IS NOT NULL</code> o <code>COALESCE()</code>.</td></tr>
            <tr><td><strong>6</strong></td><td>¿<code>INNER JOIN</code> vs. <code>LEFT JOIN</code>?</td><td><code>INNER</code> exige coincidencia en ambas tablas; <code>LEFT</code> preserva todas las filas de la izquierda rellenando con <code>NULL</code>.</td></tr>
            <tr><td><strong>7</strong></td><td>¿<code>CHAR(10)</code> vs. <code>VARCHAR(10)</code> vs. <code>NVARCHAR</code>?</td><td><code>CHAR</code> es longitud fija; <code>VARCHAR</code> variable (1B/carácter); <code>NVARCHAR</code> soporta Unicode (2B/carácter, emojis/acentos).</td></tr>
            <tr><td><strong>8</strong></td><td>¿<code>ROW_NUMBER</code> vs. <code>RANK</code> vs. <code>DENSE_RANK</code>?</td><td>Empates: <code>ROW_NUMBER</code> da 1,2,3; <code>RANK</code> da 1,1,3 (salta); <code>DENSE_RANK</code> da 1,1,2 (sin saltos).</td></tr>
            <tr><td><strong>9</strong></td><td>¿Subconsulta vs. CTE (<code>WITH</code>)?</td><td>Ambos generan planes similares, pero el <strong>CTE</strong> mejora legibilidad y permite consultas recursivas jerárquicas.</td></tr>
            <tr><td><strong>10</strong></td><td>¿<code>PRIMARY KEY</code> vs. <code>UNIQUE</code>?</td><td>Solo una PK por tabla (no admite <code>NULL</code>); puedes tener múltiples <code>UNIQUE</code> (y admite un único <code>NULL</code>).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Verificación T-SQL Rápida de Entrevista en Vivo (Top-N sin Empates Perdidos)</h3>
        <pre class="sql">WITH Ranking AS (
    SELECT Producto, Categoria, PrecioVenta,
           DENSE_RANK() OVER (PARTITION BY Categoria ORDER BY PrecioVenta DESC) AS Rnk
    FROM dbo.Dim_Productos
)
SELECT Categoria, Producto, PrecioVenta FROM Ranking WHERE Rnk = 1;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Categoria</th><th>Producto</th><th>PrecioVenta</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>Servidores</td><td>Servidor Rack Blade HPE Synergy</td><td>340000.00</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Saber escribir Top-N por grupo con CTE + DENSE_RANK aprueba el 90% de pruebas técnicas.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Nunca Digas "Depende" Sin Explicar)</div>
          <p>En entrevistas, responde primero el concepto exacto en 1 frase y luego da el caso práctico: <em>"Uso <code>UNION ALL</code> por defecto para evitar el operador Sort..."</em></p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Encuentra la <strong>segunda</strong> venta más alta por cada <code>MetodoPago</code> en <code>Fact_Ventas</code> usando CTE y <code>DENSE_RANK()</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta Filtro #1 (Eliminatoria)</h4>
        <p><strong>P: ¿En qué orden lógico procesa SQL Server una consulta SELECT?</strong><br>
        <strong>R:</strong> <code>FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → TOP / OFFSET-FETCH</code>. Por eso un alias creado en <code>SELECT</code> no puede usarse en el <code>WHERE</code>.</p>
      </div>
    `
  },
  // PÁGINA 98
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 10 • Banco de Entrevistas • Senior &amp; DBA • ⏱️ 7 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Banco de Entrevista Técnica: Senior y DBA (Preguntas 11 a 20)</h2>

      <div class="sec">
        <h3><span class="badge-level lvl-sr">SENIOR / DBA</span> 10 Preguntas de Arquitectura Interna, Concurrencia y Tuning</h3>
        <table class="data-table">
          <thead><tr><th>#</th><th>Pregunta Avanzada</th><th>Respuesta Modelo de Nivel Senior / DBA</th></tr></thead>
          <tbody>
            <tr><td><strong>11</strong></td><td>¿<code>Clustered</code> vs. <code>Non-Clustered</code>?</td><td>Clustered ordena físicamente la tabla (1 máx.); Non-Clustered es B+Tree aparte que apunta vía Clustered Key o RID.</td></tr>
            <tr><td><strong>12</strong></td><td>¿Cómo eliminas un <em>Key Lookup</em>?</td><td>Agregando las columnas proyectadas del <code>SELECT</code> en la cláusula <code>INCLUDE (...)</code> de un <em>Covering Index</em>.</td></tr>
            <tr><td><strong>13</strong></td><td>¿Qué es <em>SARGability</em>?</td><td>Escribir predicados con columnas limpias a la izquierda (sin funciones ni casts implícitos) para habilitar <em>Index Seek</em>.</td></tr>
            <tr><td><strong>14</strong></td><td>¿Cómo resuelves <em>Parameter Sniffing</em>?</td><td>Con <code>Query Store</code> (Force Plan), <code>OPTION(RECOMPILE)</code>, <code>OPTIMIZE FOR UNKNOWN</code> o PSP en SQL 2022.</td></tr>
            <tr><td><strong>15</strong></td><td>¿Cómo funcionan los <em>Deadlocks</em>?</td><td>Dos sesiones se bloquean mutuamente en orden inverso; el <em>Lock Monitor</em> mata la víctima de menor log generado (Error 1205).</td></tr>
            <tr><td><strong>16</strong></td><td>¿<code>READ COMMITTED</code> vs. <code>RCSI</code>?</td><td>En bloqueo tradicional los lectores esperan escritores; con <code>READ_COMMITTED_SNAPSHOT</code> leen versiones previas en <code>tempdb</code> sin bloquearse.</td></tr>
            <tr><td><strong>17</strong></td><td>¿<code>Nested Loops</code> vs. <code>Merge</code> vs. <code>Hash</code>?</td><td>Loops (pequeño + índice), Merge (ambos ordenados), Hash Match (grandes sin orden/índices, usa memoria/<code>tempdb</code>).</td></tr>
            <tr><td><strong>18</strong></td><td>¿Qué hace el <em>Write-Ahead Log (WAL)</em>?</td><td>Garantiza atomicidad y durabilidad escribiendo cada cambio en <code>.ldf</code> antes de tocar las páginas <code>.mdf</code>.</td></tr>
            <tr><td><strong>19</strong></td><td>¿<code>REORGANIZE</code> vs. <code>REBUILD</code>?</td><td><code>REORGANIZE</code> (10–30%) desfragmenta hojas en línea; <code>REBUILD</code> (&gt;30%) reconstruye todo el árbol y actualiza estadísticas.</td></tr>
            <tr><td><strong>20</strong></td><td>¿Cómo logras recuperación al segundo?</td><td>Modelo <code>FULL</code> + cadena intacta: <code>FULL</code> + <code>DIFF</code> + <code>LOGs</code> frecuentes + <code>Tail-Log</code> + <code>RESTORE ... STOPAT</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Prueba Técnica Senior: Detectar y Corregir Consulta No-SARGable</h3>
        <pre class="sql">-- Identificar clientes con ventas en 2025 sin escanear toda la tabla por función en fecha
SELECT DISTINCT v.ClienteID
FROM dbo.Fact_Ventas v
INNER JOIN dbo.Dim_Tiempo t ON v.FechaID = t.FechaID
WHERE t.Fecha >= '2025-01-01' AND t.Fecha < '2026-01-01';</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteID</th><th>OperadorEsperado</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>104</td><td>Index Seek (Dim_Tiempo) + Hash/Nested Join</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Un Senior siempre respalda sus respuestas con Execution Plans y STATISTICS IO.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Habla de Negocio, No Solo Bytes)</div>
          <p>Al responder sobre Backups o Tuning, conecta la técnica con <strong>RPO, RTO y costos de nube</strong> (menos IOPS y CPU = menor factura en Azure SQL / AWS RDS).</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Prepara un diagnóstico de 60 segundos explicando cómo investigarías un servidor SQL al 100% de CPU usando <code>dm_exec_requests</code> y <code>Query Store</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta Filtro Senior</h4>
        <p><strong>P: ¿Cómo encuentras índices faltantes y cómo decides si NO debes crear una sugerencia de Missing Index de SSMS?</strong><br>
        <strong>R:</strong> Revisando <code>sys.dm_db_missing_index_details</code>, pero nunca se crean a ciegas: consolidas índices similares (mismas columnas clave) para no penalizar los <code>INSERT/UPDATE</code> de producción.</p>
      </div>
    `
  },
  // PÁGINA 99
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 10 • Banco de Entrevistas • Data Engineer &amp; Architect • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Banco de Entrevista: Data Engineer y Architect (Preguntas 21 a 25)</h2>

      <div class="sec">
        <h3><span class="badge-level lvl-arch">DATA ENGINEER &amp; ARCHITECT</span> 5 Preguntas de BI, Particionamiento y Alta Disponibilidad</h3>
        <table class="data-table">
          <thead><tr><th>#</th><th>Pregunta de Arquitectura</th><th>Respuesta Modelo Nivel Principal Architect</th></tr></thead>
          <tbody>
            <tr><td><strong>21</strong></td><td>¿Por qué <strong>Esquema Estrella</strong> para Power BI?</td><td>Minimiza saltos de <code>JOIN</code>, evita ambigüedad de filtros y maximiza la compresión columnar del motor <em>VertiPaq</em> (relaciones <code>1:*</code> unidireccionales).</td></tr>
            <tr><td><strong>22</strong></td><td>¿Cómo implementas <strong>SCD Tipo 2</strong> en ETL?</td><td>Con <code>MERGE</code> o doble paso atómico: expirar registro actual (<code>FechaFin, EsActual=0</code>) e insertar nueva versión con <code>Surrogate Key</code>.</td></tr>
            <tr><td><strong>23</strong></td><td>¿Cuándo usar <strong>Table Partitioning</strong>?</td><td>No es para hacer <code>SELECT</code> más rápidos por sí solos, sino para <em>Sliding Window</em> (archivar/borrar años viejos en milisegundos vía <code>SWITCH</code>).</td></tr>
            <tr><td><strong>24</strong></td><td>¿<strong>Always On AG</strong> vs. <strong>FCI</strong> vs. <strong>Log Shipping</strong>?</td><td><em>Always On AG</em> da HA/DR a nivel de BD con réplicas de solo lectura; <em>FCI</em> protege toda la instancia con almacenamiento compartido; <em>Log Shipping</em> es DR económico.</td></tr>
            <tr><td><strong>25</strong></td><td>¿Cómo evitar duplicados en <strong>Pipelines Idempotentes</strong>?</td><td>Usar carga incremental a Staging + <code>MERGE</code> / <code>UPDLOCK, HOLDLOCK</code> o borrado particionado por ventana de fecha antes de re-insertar.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Ejemplo T-SQL: Patrón Architect de Particionamiento e Idempotencia</h3>
        <pre class="sql">-- Función y Esquema de Partición anual para Fact_Ventas (Sliding Window)
CREATE PARTITION FUNCTION PF_AnioVentas (INT) AS RANGE RIGHT FOR VALUES (20240101, 20250101, 20260101);
CREATE PARTITION SCHEME PS_AnioVentas AS PARTITION PF_AnioVentas ALL TO ([PRIMARY]);

-- Consultar en qué partición física caería una fecha dada
SELECT $PARTITION.PF_AnioVentas(20250715) AS NumeroParticion;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>NumeroParticion</th><th>RangoCubierto</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>3</td><td>2025-01-01 a 2025-12-31 (Partition Elimination)</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>ALTER TABLE ... SWITCH PARTITION archiva millones de filas en &lt; 10 ms (solo metadatos).</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Always On Readable Secondary)</div>
          <p>En <em>Always On Availability Groups</em>, configura <code>ApplicationIntent=ReadOnly</code> en las cadenas de conexión de Power BI para desviar reportes a la réplica secundaria.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Diseña en papel la arquitectura completa de ingesta desde un ERP transaccional hasta Power BI usando Staging, SCD Tipo 2 y Columnstore.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta Final de Architect</h4>
        <p><strong>P: ¿Qué diferencia a un DBA de un Data Architect ante una tabla Fact_Ventas de 500 millones de filas?</strong><br>
        <strong>R:</strong> El DBA optimiza índices, memoria y particiones; el Architect evalúa además el grano, compresión Columnstore, retención fría (<em>Data Tiering</em>), linaje, gobernanza y costos totales (FinOps).</p>
      </div>
    `
  },
  // PÁGINA 100
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 10 • Examen Práctico Final • 100% Producción • ⏱️ 10 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Examen Práctico Final: 10 Retos Reales sobre VentasAnalitica360</h2>

      <div class="sec">
        <h3>🏆 Los 10 Retos Reales de Negocio (Resueltos con T-SQL Nivel Master)</h3>
        <table class="data-table">
          <thead><tr><th>Reto</th><th>Objetivo de Negocio sobre VentasAnalitica360</th><th>Técnica T-SQL Solución</th></tr></thead>
          <tbody>
            <tr><td><strong>1</strong></td><td>Ventas netas por Categoría y Margen % excluyendo cancelados</td><td><code>JOIN + SUM(Cantidad*PrecioVenta*(1-Descuento))</code></td></tr>
            <tr><td><strong>2</strong></td><td>Top 3 productos más rentables dentro de cada Categoría</td><td><code>CTE + DENSE_RANK() OVER(PARTITION BY Categoria)</code></td></tr>
            <tr><td><strong>3</strong></td><td>Acumulado mensual YTD (<em>Year-to-Date</em>) por año</td><td><code>SUM(...) OVER(PARTITION BY Anio ORDER BY Mes)</code></td></tr>
            <tr><td><strong>4</strong></td><td>Variación MoM % (mes actual vs. mes anterior)</td><td><code>LAG(VentaMes) OVER(ORDER BY Anio, Mes)</code></td></tr>
            <tr><td><strong>5</strong></td><td>Análisis Pareto 80/20 de clientes por facturación</td><td><code>SUM() OVER(ORDER BY Venta DESC) / SUM() OVER()</code></td></tr>
            <tr><td><strong>6</strong></td><td>Clientes activos sin compras en los últimos 90 días (<em>Churn</em>)</td><td><code>NOT EXISTS</code> o <code>LEFT JOIN ... WHERE FechaMax &lt; DATEADD</code></td></tr>
            <tr><td><strong>7</strong></td><td>Matriz cruzada de Ventas por Zona × Trimestre (Q1–Q4)</td><td><code>PIVOT</code> o agregación condicional <code>SUM(CASE WHEN...)</code></td></tr>
            <tr><td><strong>8</strong></td><td>Ranking de vendedores vs. meta promedio de su Zona</td><td><code>AVG(Venta) OVER(PARTITION BY Zona)</code></td></tr>
            <tr><td><strong>9</strong></td><td>Lista separada por comas de categorías vendidas por cliente</td><td><code>STRING_AGG(DISTINCT...)</code> vía subconsulta limpia</td></tr>
            <tr><td><strong>10</strong></td><td>Procedimiento idempotente para registrar venta y descontar stock</td><td><code>BEGIN TRY + TRAN + XACT_ABORT ON + OUTPUT</code></td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Solución Maestra Combinada (Retos 2, 3, 4 y 5 en Una Sola Consulta Analítica)</h3>
        <pre class="sql">WITH VentasMes AS (
    SELECT t.Anio, t.Mes, SUM(v.Cantidad * p.PrecioVenta * (1 - v.Descuento/100.0)) AS VentaNeta
    FROM dbo.Fact_Ventas v
    INNER JOIN dbo.Dim_Tiempo t    ON v.FechaID    = t.FechaID
    INNER JOIN dbo.Dim_Productos p ON v.ProductoID = p.ProductoID
    WHERE v.EstatusEntrega = 'Entregado'
    GROUP BY t.Anio, t.Mes
)
SELECT Anio, Mes, CAST(VentaNeta AS DECIMAL(14,2)) AS VentaNeta,
       CAST(SUM(VentaNeta) OVER (PARTITION BY Anio ORDER BY Mes) AS DECIMAL(14,2)) AS AcumuladoYTD,
       CAST((VentaNeta - LAG(VentaNeta) OVER (ORDER BY Anio, Mes)) * 100.0
            / NULLIF(LAG(VentaNeta) OVER (ORDER BY Anio, Mes), 0) AS DECIMAL(6,2)) AS CrecimientoMoM_Pct
FROM VentasMes ORDER BY Anio, Mes;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Anio</th><th>Mes</th><th>VentaNeta</th><th>AcumuladoYTD</th><th>CrecimientoMoM_Pct</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>2025</td><td>1</td><td>6450200.00</td><td>6450200.00</td><td class="null-val">NULL</td></tr>
              <tr><td class="rn">2</td><td>2025</td><td>2</td><td>7125800.00</td><td>13576000.00</td><td>10.47</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>¡Felicidades! Has completado las 100 páginas de SQL Server 360°.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Portafolio GitHub + Power BI)</div>
          <p>Publica tus soluciones de estos 10 retos sobre <code>VentasAnalitica360</code> en un repositorio GitHub junto a un dashboard de Power BI: es tu mejor carta de presentación.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto Final de Graduación</div>
          <p>Encapsula los Retos 1 al 9 como Vistas con <code>SCHEMABINDING</code> y el Reto 10 en un Stored Procedure seguro con <code>THROW</code> y prueba todas las rutas.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Consejo de Oro para Tu Próxima Entrevista</h4>
        <p><strong>No memorices sintaxis sin entender el motor:</strong> quien domina el orden lógico de <code>SELECT</code>, piensa en conjuntos, entiende B+Tree/Estadísticas y protege los datos con ACID y Backups, destaca automáticamente sobre el 95% de los candidatos.</p>
      </div>
    `
  },
  // CONTRAPORTADA (1 SOLA PÁGINA CENTRADA CON FOTO OFICIAL Y DEDICATORIA DEL AUTOR)
  {
    isBackCover: true,
    label: "Contraportada",
    html: `
      <div class="cover-page" style="text-align:center;align-items:center;justify-content:space-between;padding:34px 36px 28px 46px;">
        <div class="cover-frame"></div>
        <div class="cover-top" style="display:flex;flex-direction:column;align-items:center;">
          <div class="cover-kicker" style="margin-bottom:8px;">SQL Server 360° • 10 Volúmenes • 100 Páginas</div>
          <h1 class="cover-title" style="font-size:2.1rem;margin-bottom:14px;">¡Gracias por Recorrer<br><span>Este Camino Conmigo!</span></h1>
          <img src="assets/autor_juancito.jpg" alt="Ing. Juancito Peña Vizcaíno" style="width:136px;height:136px;border-radius:50%;object-fit:cover;border:3.5px solid #fbbf24;box-shadow:0 12px 32px rgba(0,0,0,0.45);margin:6px 0 12px;">
          <div style="font-size:1.12rem;font-weight:800;color:#ffffff;margin-bottom:4px;">Ing. Juancito Peña Vizcaíno</div>
          <div style="font-size:0.78rem;color:#38bdf8;font-weight:600;margin-bottom:12px;">Ingeniero en Sistemas • Docente Universitario • Líder I+D+i • @JuancitoDevV</div>
        </div>

        <div class="cover-middle" style="max-width:92%;margin:4px 0;">
          <p style="font-size:0.88rem;line-height:1.62;color:#e2e8f0;font-style:italic;background:rgba(15,23,42,0.52);border:1px solid rgba(251,191,36,0.35);border-radius:10px;padding:14px 18px;">
            "Si llegaste hasta esta última página, ya diste un paso que muy pocos se atreven a completar. La ingeniería de datos no se trata solo de memorizar comandos, sino de <strong>entender cómo piensan los datos</strong>, resolver problemas reales con humildad y disciplina, y nunca dejar de aprender. Que cada consulta que escribas construya soluciones que ayuden a otros y te abra las puertas de la carrera que sueñas. ¡Nos vemos en el código y en tu próxima entrevista ganada!"
          </p>
        </div>

        <div class="cover-footer" style="width:100%;flex-direction:column;gap:8px;">
          <div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;font-size:0.76rem;">
            <a href="https://github.com/JUANCITOPENA" target="_blank" style="color:#fbbf24;text-decoration:none;font-weight:700;">GitHub: @JUANCITOPENA</a>
            <a href="https://www.youtube.com/@JuancitoDevV" target="_blank" style="color:#38bdf8;text-decoration:none;font-weight:700;">YouTube: @JuancitoDevV</a>
            <a href="https://www.linkedin.com/in/juancitope%C3%B1a/" target="_blank" style="color:#a7f3d0;text-decoration:none;font-weight:700;">LinkedIn Oficial</a>
          </div>
          <span class="cover-cta" style="font-size:0.76rem;">← Toca o haz clic para volver a abrir el libro</span>
        </div>
      </div>
    `
  }
];

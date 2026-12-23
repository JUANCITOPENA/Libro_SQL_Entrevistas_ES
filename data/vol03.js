// VOLUMEN 3: INSTALACIÓN, REDES, SEGURIDAD Y CIFRADO (Páginas 21 a 30 de 100) — DENSIDAD ENCICLOPÉDICA 100%
window.SQL_VOL03 = [
  // PÁGINA 21
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 3 • Infraestructura • Básico • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Instalación Profesional de SQL Server Express/Developer y SSMS</h2>

      <div class="sec">
        <h3>📘 Decisiones Críticas Durante el Asistente de Instalación</h3>
        <p>El 70% de los problemas de rendimiento y seguridad en servidores SQL nacen el día de la instalación por aceptar "Siguiente → Siguiente". Un arquitecto siempre elige <strong>Instalación Personalizada</strong> para controlar 5 parámetros inmutables: (1) <strong>Tipo de instancia</strong> (por defecto <code>MSSQLSERVER</code> vs nombrada <code>SQLEXPRESS</code>), (2) <strong>Intercalación (Collation)</strong> como <code>Modern_Spanish_CI_AS</code> (define cómo se ordenan tildes y ñ; cambiarla después exige reconstruir la BD), (3) <strong>Modo de Autenticación</strong> (Mixto: Windows + SQL con clave robusta para <code>sa</code>), (4) <strong>Rutas separadas</strong> para archivos de datos (<code>.mdf</code>), logs (<code>.ldf</code>) y <code>tempdb</code> en discos distintos, y (5) <strong>Max Server Memory</strong> para no ahogar al sistema operativo.</p>
      </div>

      <div class="sec">
        <h3>📊 Mapa de Configuración Recomendada (Producción vs Desarrollo)</h3>
        <table class="data-table">
          <thead><tr><th>Parámetro</th><th>Desarrollo Local</th><th>Servidor de Producción</th></tr></thead>
          <tbody>
            <tr><td><strong>Edición</strong></td><td>SQL Server Developer (Gratis, 100% Enterprise)</td><td>Standard / Enterprise (o Express &lt; 10 GB)</td></tr>
            <tr><td><strong>Collation</strong></td><td><code>Modern_Spanish_CI_AS</code></td><td>Idéntica a Desarrollo (evita errores en <code>tempdb</code>)</td></tr>
            <tr><td><strong>Cuenta de Servicio</strong></td><td><code>NT Service\MSSQLSERVER</code></td><td>gMSA (Group Managed Service Account) de dominio</td></tr>
            <tr><td><strong>TempDB</strong></td><td>2–4 archivos iguales</td><td>1 archivo por núcleo lógico (hasta 8 iniciales)</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Auditoría Post-Instalación en SSMS (T-SQL)</h3>
        <pre class="sql">-- Verificar intercalación, memoria máxima y cuenta de servicio tras instalar
SELECT SERVERPROPERTY('Collation') AS Intercalacion,
       SERVERPROPERTY('IsIntegratedSecurityOnly') AS SoloWindowsAuth;
SELECT name, value_in_use FROM sys.configurations WHERE name = 'max server memory (MB)';</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Intercalacion</th><th>SoloWindowsAuth</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>Modern_Spanish_CI_AS</td><td>0 (Modo Mixto Activo)</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Si max server memory dice 2147483647, ¡aún no has limitado la RAM!</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro de Producción</div>
          <p>Tras instalar, <strong>renombra y deshabilita la cuenta <code>sa</code></strong> si usas autenticación Windows, o protégela con una contraseña de 24+ caracteres en un Vault.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta la consulta anterior en tu SSMS local y verifica si tu <code>max server memory (MB)</code> está en el valor ilimitado por defecto; cámbialo al 75% de tu RAM.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué significa <code>CI_AS</code> en <code>Modern_Spanish_CI_AS</code>?</strong><br>
        <strong>R:</strong> <code>CI</code> = <em>Case-Insensitive</em> (no distingue mayúsculas de minúsculas: <code>'SQL' = 'sql'</code>); <code>AS</code> = <em>Accent-Sensitive</em> (sí distingue tildes: <code>'Peña' &lt;&gt; 'Pena'</code>).</p>
      </div>
    `
  },
  // PÁGINA 22
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 3 • Arquitectura de Red • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Arquitectura de Red, Protocolos y Puertos de SQL Server</h2>

      <div class="sec">
        <h3>📘 Cómo Viaja una Consulta desde tu App hasta el Motor</h3>
        <p>SQL Server se comunica mediante el protocolo propietario <strong>TDS (Tabular Data Stream)</strong> encapsulado sobre distintos transportes de red. Cuando una app en C#, Python o Power BI abre una conexión, el cliente negocia el transporte más eficiente disponible:</p>
        <div class="flow">
          <div class="flow-node blue">App / SSMS<br><small>Driver ODBC / SqlClient</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">Protocolo TDS<br><small>Cifrado TLS 1.3</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">TCP 1433 / UDP 1434<br><small>SQL Network Interface</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">SQL Server Engine<br><small>Parser &amp; Optimizer</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>🔌 Tabla Maestra de Puertos y Protocolos</h3>
        <table class="data-table">
          <thead><tr><th>Puerto / Protocolo</th><th>Servicio</th><th>Cuándo se Usa</th><th>Riesgo / Hardening</th></tr></thead>
          <tbody>
            <tr><td><strong>TCP 1433</strong></td><td>Instancia por defecto</td><td>Conexiones estándar remotas.</td><td>Blanco #1 de bots; cambiar puerto o aislar en VLAN/VPN.</td></tr>
            <tr><td><strong>UDP 1434</strong></td><td><strong>SQL Server Browser</strong></td><td>Traduce nombres de instancias (<code>.\SQLEXPRESS</code>) a su puerto dinámico.</td><td>Si fijas un puerto estático, apaga SQL Browser para reducir superficie.</td></tr>
            <tr><td><strong>TCP 1434</strong></td><td><strong>DAC</strong> (Admin)</td><td>Conexión de emergencia cuando el servidor está congelado al 100% CPU.</td><td>Solo accesible localmente (<code>ADMIN:localhost</code>).</td></tr>
            <tr><td><strong>Shared Memory</strong></td><td>Memoria local</td><td>App y SQL Server en la misma máquina física.</td><td>El más rápido; no atraviesa tarjeta de red.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Consultar Puertos y Protocolos Activos por T-SQL</h3>
        <pre class="sql">-- Ver qué protocolo y puerto está usando tu conexión actual
SELECT session_id, net_transport, protocol_type, local_tcp_port, encrypt_option
FROM sys.dm_exec_connections
WHERE session_id = @@SPID;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>session_id</th><th>net_transport</th><th>protocol_type</th><th>local_tcp_port</th><th>encrypt_option</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>54</td><td>TCP</td><td>TSQL</td><td>1433</td><td>TRUE</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>encrypt_option = TRUE confirma que el tráfico viaja cifrado con TLS.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro de Emergencia</div>
          <p>Si SQL Server deja de responder por agotamiento de hilos, conéctate vía <strong>DAC</strong> escribiendo <code>ADMIN:localhost</code> en SSMS para matar la sesión culpable.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Ejecuta la consulta de <code>sys.dm_exec_connections</code> en tu SSMS y comprueba si estás usando <code>Shared memory</code> o <code>TCP</code> y si <code>encrypt_option</code> es <code>TRUE</code>.</p>
        </div>
      </div>
    `
  },
  // PÁGINA 23
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 3 • Conectividad y Firewall • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Acceso Remoto Seguro, Firewall y Connection Strings</h2>

      <div class="sec">
        <h3>📘 Checklist Exacto de 5 Pasos para Habilitar Acceso Remoto</h3>
        <p>Por defecto, SQL Server Express bloquea conexiones entrantes por red. Para habilitar acceso remoto sin abrir brechas de seguridad, ejecuta exactamente esta secuencia:</p>
        <ul>
          <li><strong>1. Nivel Motor:</strong> En SSMS → Propiedades del Servidor → <em>Connections</em> → marcar <em>Allow remote connections to this server</em>.</li>
          <li><strong>2. Nivel Protocolo:</strong> Abrir <strong>SQL Server Configuration Manager</strong> → <em>SQL Server Network Configuration</em> → habilitar <strong>TCP/IP</strong>.</li>
          <li><strong>3. Puerto Estático:</strong> En Propiedades de TCP/IP → pestaña <em>IP Addresses</em> → sección <code>IPAll</code> → borrar <em>TCP Dynamic Ports</em> y escribir <strong>1433</strong> (o un puerto personalizado como <code>51433</code>).</li>
          <li><strong>4. Firewall de Windows:</strong> Crear regla de entrada TCP restringida <strong>únicamente a las IPs de tus servidores de aplicación o VPN</strong> (nunca a <code>0.0.0.0/0</code>).</li>
          <li><strong>5. Reinicio:</strong> Reiniciar el servicio <em>SQL Server</em> para aplicar el nuevo socket TCP.</li>
        </ul>
      </div>

      <div class="sec">
        <h3>💻 Connection Strings Seguras (.NET / Python) y Regla de Firewall</h3>
        <pre class="sql">-- 1. Habilitar acceso remoto por T-SQL
EXEC sp_configure 'remote access', 1; RECONFIGURE;

-- 2. Cadena segura .NET (Encrypt=True obliga TLS; nunca hardcodear en Git, usar .env)
-- Server=10.0.1.25,51433;Database=VentasAnalitica360;User Id=app_ventas;Password=...;Encrypt=True;TrustServerCertificate=False;

-- 3. Comando PowerShell para abrir puerto en Firewall solo a subred interna:
-- New-NetFirewallRule -DisplayName "SQL Server 51433" -Direction Inbound -Protocol TCP -LocalPort 51433 -RemoteAddress 10.0.1.0/24 -Action Allow</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (Verificación Puerto Activo)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Protocolo</th><th>PuertoLocal</th><th>CifradoTLS</th><th>Estado</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>TCP</td><td>51433</td><td>TRUE</td><td>Listening ✔</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Puerto estático + TLS + Firewall restringido por IP.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Error 40 / Error 26)</div>
          <p>El famoso <em>"Error 26 - Error Locating Server/Instance"</em> casi siempre significa que <strong>UDP 1434 (SQL Browser)</strong> está bloqueado o TCP/IP sigue deshabilitado.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Abre <em>SQL Server Configuration Manager</em> en tu PC, revisa la pestaña <code>IPAll</code> y anota si tu instancia usa puerto dinámico o estático.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué es peligroso dejar <code>TrustServerCertificate=True</code> en producción?</strong><br>
        <strong>R:</strong> Porque desactiva la validación de la cadena del certificado TLS, exponiendo la conexión a ataques <em>Man-in-the-Middle (MitM)</em>.</p>
      </div>
    `
  },
  // PÁGINA 24
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 3 • Identidad y Accesos • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Autenticación vs. Autorización: Logins, Users y SIDs</h2>

      <div class="sec">
        <h3>📘 La Diferencia Fundamental que Confunde a Muchos</h3>
        <p>En SQL Server la seguridad funciona en <strong>dos puertas consecutivas</strong>: la primera es la <strong>Autenticación</strong> (<em>"¿Quién eres?"</em> → gestionada por un <strong>LOGIN</strong> a nivel de servidor, almacenado en <code>master</code>). La segunda es la <strong>Autorización</strong> (<em>"¿Qué puedes hacer dentro de esta BD?"</em> → gestionada por un <strong>USER</strong> dentro de cada base de datos, vinculado al Login mediante un identificador binario llamado <strong>SID</strong>).</p>
        <div class="flow">
          <div class="flow-node blue">LOGIN (master)<br><small>SID: 0x8A4F...</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">Mapeo por SID<br><small>Autenticación ✔</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">USER (VentasAnalitica360)<br><small>Permisos en Tablas</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>⚙️ Bajo el Capó: El Problema Clásico de los Usuarios Huérfanos</h3>
        <p>Cuando restauras un backup de <code>VentasAnalitica360</code> en otro servidor, el <code>USER</code> viaja dentro del archivo <code>.bak</code> con su SID viejo, pero el <code>LOGIN</code> del servidor destino tiene un SID distinto. El usuario queda <strong>huérfano</strong> y la app falla al conectar aunque la contraseña sea correcta.</p>
        <pre class="sql">-- 1. Crear Login + User enlazados correctamente
CREATE LOGIN dev_analitica WITH PASSWORD = 'ClaveFuerte!2026', CHECK_POLICY = ON;
USE VentasAnalitica360;
CREATE USER dev_analitica FOR LOGIN dev_analitica;

-- 2. Reparar un usuario huérfano tras restaurar un backup en otro servidor:
ALTER USER dev_analitica WITH LOGIN = dev_analitica;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>UsuarioBD</th><th>Tipo</th><th>EstadoSID</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>dev_analitica</td><td>SQL_USER</td><td>Sincronizado con master ✔</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>ALTER USER ... WITH LOGIN reemplaza al obsoleto sp_change_users_login.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro: Contained Databases</div>
          <p>En entornos multi-servidor o Azure SQL, usa <strong>Contained Database Users</strong> (usuarios que se autentican directo en la BD sin depender de un Login en <code>master</code>).</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Consulta <code>sys.database_principals</code> en <code>VentasAnalitica360</code> para listar todos los usuarios y roles creados actualmente.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué es un usuario huérfano en SQL Server y cómo se repara?</strong><br>
        <strong>R:</strong> Es un <code>USER</code> cuyo <code>SID</code> ya no coincide con el <code>LOGIN</code> en <code>master</code> tras restaurar un backup en otro servidor. Se repara con <code>ALTER USER usuario WITH LOGIN = login;</code>.</p>
      </div>
    `
  },
  // PÁGINA 25
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 3 • Gobierno de Permisos • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Roles, Permisos Granulares y Precedencia de DENY</h2>

      <div class="sec">
        <h3>📘 Principio de Mínimo Privilegio (PoLP)</h3>
        <p>Jamás conectes una aplicación web o Power BI usando <code>sa</code> o <code>db_owner</code>: si la app sufre una vulnerabilidad, el atacante tendría control total del servidor. Agrupa permisos en <strong>Roles</strong> y asigna a cada servicio solo lo estrictamente necesario.</p>
        <table class="data-table">
          <thead><tr><th>Nivel</th><th>Rol Fijo</th><th>Alcance Real</th></tr></thead>
          <tbody>
            <tr><td>Servidor</td><td><code>sysadmin</code></td><td>Dios del servidor (ignora todos los <code>DENY</code>).</td></tr>
            <tr><td>Servidor</td><td><code>securityadmin / dbcreator</code></td><td>Administra logins / crea y restaura BDs.</td></tr>
            <tr><td>Base Datos</td><td><code>db_owner</code></td><td>Control total dentro de esa única BD.</td></tr>
            <tr><td>Base Datos</td><td><code>db_datareader / db_datawriter</code></td><td><code>SELECT</code> en todo / <code>INSERT, UPDATE, DELETE</code> en todo.</td></tr>
            <tr><td>Base Datos</td><td><code>db_ddladmin</code></td><td>Puede ejecutar <code>CREATE, ALTER, DROP</code>.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 GRANT vs. REVOKE vs. DENY (Regla de Oro)</h3>
        <pre class="sql">-- Crear rol personalizado para analistas de BI (solo lectura + ejecutar SPs de reporte)
CREATE ROLE rol_analista_bi;
GRANT SELECT ON SCHEMA::dbo TO rol_analista_bi;
DENY SELECT ON dbo.Dim_Productos (PrecioCompra) TO rol_analista_bi; -- Ocultar costo real
ALTER ROLE rol_analista_bi ADD MEMBER dev_analitica;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>Rol</th><th>Objeto</th><th>Permiso</th><th>Estado</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>rol_analista_bi</td><td>SCHEMA::dbo</td><td>SELECT</td><td>GRANT</td></tr>
              <tr><td class="rn">2</td><td>rol_analista_bi</td><td>Dim_Productos.PrecioCompra</td><td>SELECT</td><td><strong>DENY (Prevalece)</strong></td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>DENY siempre vence a GRANT (excepto para sysadmin).</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro: REVOKE no bloquea</div>
          <p><code>REVOKE</code> solo quita un permiso otorgado previamente (si el usuario hereda el permiso por otro rol, sigue teniendo acceso). <code>DENY</code> bloquea explícitamente sin importar otros roles.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Crea un rol <code>rol_solo_ventas</code> que solo permita <code>SELECT</code> en <code>Fact_Ventas</code> y <code>Dim_Clientes</code>, pero bloquee <code>DELETE</code> explícitamente.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: Si un usuario pertenece a <code>db_datareader</code> (GRANT SELECT) y también a otro rol que tiene <code>DENY SELECT</code> en <code>Dim_Productos</code>, ¿puede leerla?</strong><br>
        <strong>R:</strong> <strong>NO.</strong> En SQL Server un <code>DENY</code> explícito siempre prevalece sobre cualquier <code>GRANT</code> heredado (la única excepción es el rol <code>sysadmin</code>).</p>
      </div>
    `
  },
  // PÁGINA 26
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 3 • Cifrado en Reposo • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Cifrado en Reposo: TDE (Transparent Data Encryption)</h2>

      <div class="sec">
        <h3>🛡️ ¿Qué Protege TDE y Qué NO Protege?</h3>
        <p><strong>TDE (Transparent Data Encryption)</strong> cifra en tiempo real las páginas de datos (<code>.mdf</code>, <code>.ndf</code>), el registro de transacciones (<code>.ldf</code>) y todos los <strong>backups (<code>.bak</code>)</strong> en disco usando AES-256. Si alguien roba el disco duro o un backup en la nube, no podrá restaurarlo sin el certificado original. <strong>Importante:</strong> TDE es <em>transparente</em> para la app, pero <strong>NO</strong> protege contra un DBA o usuario con permiso <code>SELECT</code> (los datos se descifran al subir al Buffer Pool).</p>
        <div class="flow">
          <div class="flow-node blue">Service Master Key<br><small>(Instancia / DPAPI)</small></div><span class="flow-arrow">→</span>
          <div class="flow-node purple">Database Master Key<br><small>(master)</small></div><span class="flow-arrow">→</span>
          <div class="flow-node amber">Certificado TDE<br><small>(¡Hacer Backup!)</small></div><span class="flow-arrow">→</span>
          <div class="flow-node green">DEK (AES_256)<br><small>(VentasAnalitica360)</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>💻 Habilitar TDE Paso a Paso en SQL Server</h3>
        <pre class="sql">USE master;
CREATE MASTER KEY ENCRYPTION BY PASSWORD = 'MasterKeyUltraSegura!2026';
CREATE CERTIFICATE Cert_TDE_Ventas WITH SUBJECT = 'Certificado TDE VentasAnalitica360';

USE VentasAnalitica360;
CREATE DATABASE ENCRYPTION KEY WITH ALGORITHM = AES_256
ENCRYPTION BY SERVER CERTIFICATE Cert_TDE_Ventas;
ALTER DATABASE VentasAnalitica360 SET ENCRYPTION ON;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (sys.dm_database_encryption_keys)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>BaseDatos</th><th>encryption_state</th><th>Algoritmo</th><th>Porcentaje</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>VentasAnalitica360</td><td>3 (Encrypted)</td><td>AES_256</td><td>100%</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Archivos .mdf, .ldf, .bak y tempdb cifrados transparentemente.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-rose">
          <div class="card-title">💡 Tip Pro CRÍTICO (Pérdida Total)</div>
          <p><strong>Si pierdes el backup del Certificado TDE y su clave privada, tus backups <code>.bak</code> son 100% irrecuperables para siempre.</strong> Guarda el certificado fuera del servidor inmediatamente.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Consulta <code>sys.dm_database_encryption_keys</code> para verificar el estado (<code>encryption_state = 3</code> significa cifrado completo) y qué algoritmo usa tu instancia.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista Senior</h4>
        <p><strong>P: ¿Por qué activar TDE en una sola base de datos cifra también <code>tempdb</code> automáticamente?</strong><br>
        <strong>R:</strong> Porque las consultas sobre la BD cifrada pueden derramar páginas temporales o tablas <code>#temp</code> hacia <code>tempdb</code>; SQL Server cifra <code>tempdb</code> para evitar fugas de texto plano.</p>
      </div>
    `
  },
  // PÁGINA 27
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 3 • Cifrado Extremo a Extremo • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Always Encrypted y Cifrado en Tránsito (TLS)</h2>

      <div class="sec">
        <h3>🛡️ Protegiendo Datos Sensibles Incluso Frente al DBA</h3>
        <p>Mientras TDE protege el disco, <strong>Always Encrypted</strong> separa a quienes <em>administran</em> la base de datos (DBAs, proveedores cloud) de quienes <em>poseen</em> los datos. El driver del cliente (.NET/ODBC/JDBC) cifra columnas sensibles (cédulas, tarjetas, salarios) <strong>antes de enviarlas por la red</strong>; SQL Server solo almacena y procesa bytes cifrados y <strong>nunca posee la clave maestra (CMK)</strong>.</p>
        <table class="data-table">
          <thead><tr><th>Tipo de Cifrado</th><th>Comportamiento</th><th>Consultas Permitidas</th></tr></thead>
          <tbody>
            <tr><td><strong>Determinístico</strong></td><td>El mismo valor plano produce siempre el mismo texto cifrado.</td><td>Permite <code>WHERE =</code>, <code>JOIN</code>, <code>GROUP BY</code> e índices.</td></tr>
            <tr><td><strong>Aleatorio (Randomized)</strong></td><td>El mismo valor produce un texto cifrado distinto cada vez (más seguro).</td><td>No permite búsquedas ni índices (salvo con Secure Enclaves).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Definición de Columna con Always Encrypted</h3>
        <pre class="sql">CREATE TABLE dbo.ClientesConfidenciales (
    ClienteID INT PRIMARY KEY,
    Cedula NVARCHAR(20) COLLATE Latin1_General_BIN2
        ENCRYPTED WITH (COLUMN_ENCRYPTION_KEY = CEK_Auto1,
                        ENCRYPTION_TYPE = DETERMINISTIC,
                        ALGORITHM = 'AEAD_AES_256_CBC_HMAC_SHA_256') NOT NULL
);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (Vista de un DBA sin clave CMK)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteID</th><th>Cedula</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>101</td><td>0x01A8F93B2C77E1049B8C... (Ilegible)</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Con Column Encryption Setting=Enabled + CMK, la app ve '001-1234567-8'.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Collation BIN2)</div>
          <p>Las columnas de texto con Always Encrypted determinístico <strong>exigen intercalación binaria (<code>_BIN2</code>)</strong> para que las comparaciones de igualdad sean exactas.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Diseña qué columnas de un sistema hospitalario usarían cifrado <em>Determinístico</em> (ej. Cédula para buscar pacientes) y cuáles <em>Aleatorio</em> (ej. Diagnóstico médico).</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuál es la diferencia fundamental entre TDE y Always Encrypted?</strong><br>
        <strong>R:</strong> <strong>TDE</strong> cifra archivos en disco (el DBA sigue viendo los datos en claro al hacer <code>SELECT</code>); <strong>Always Encrypted</strong> cifra en el cliente y ni siquiera el DBA puede leer las columnas cifradas.</p>
      </div>
    `
  },
  // PÁGINA 28
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 3 • Privacidad Dinámica • Intermedio • ⏱️ 5 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Dynamic Data Masking (DDM): Enmascaramiento en Tiempo Real</h2>

      <div class="sec">
        <h3>📘 Ocultar Datos Sensibles sin Cambiar el Código de la App</h3>
        <p><strong>Dynamic Data Masking (DDM)</strong> ofusca datos sensibles en los resultados de <code>SELECT</code> para usuarios no privilegiados (ej. soporte técnico, analistas externos) sin modificar el valor real almacenado en disco ni tocar la aplicación. Los usuarios con permiso <code>UNMASK</code> ven el dato original.</p>
        <table class="data-table">
          <thead><tr><th>Función de Máscara</th><th>Sintaxis</th><th>Valor Real → Valor Enmascarado</th></tr></thead>
          <tbody>
            <tr><td><strong>default()</strong></td><td><code>MASKED WITH (FUNCTION = 'default()')</code></td><td><code>'Juan Peña'</code> → <code>'xxxx'</code> | <code>75000</code> → <code>0</code></td></tr>
            <tr><td><strong>email()</strong></td><td><code>MASKED WITH (FUNCTION = 'email()')</code></td><td><code>'juancito@empresa.com'</code> → <code>'jXXX@XXXX.com'</code></td></tr>
            <tr><td><strong>partial()</strong></td><td><code>partial(2, "XXXX", 2)</code></td><td><code>'809-555-1234'</code> → <code>'80XXXX34'</code></td></tr>
            <tr><td><strong>random()</strong></td><td><code>random(1000, 9999)</code></td><td><code>68500</code> → número aleatorio distinto en cada consulta</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>💻 Aplicar DDM en Dim_Clientes y Probar con EXECUTE AS</h3>
        <pre class="sql">ALTER TABLE dbo.Dim_Clientes
ALTER COLUMN Nombre ADD MASKED WITH (FUNCTION = 'partial(2, "*****", 2)');

EXECUTE AS USER = 'dev_analitica';
SELECT TOP 2 ClienteID, Nombre, Ciudad FROM dbo.Dim_Clientes;
REVERT;</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>ClienteID</th><th>Nombre</th><th>Ciudad</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>1</td><td>Ju*****ña</td><td>Santo Domingo</td></tr>
              <tr><td class="rn">2</td><td>2</td><td>Ma*****no</td><td>Santiago</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>DDM NO es cifrado: combínalo siempre con permisos y auditoría.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Inferencia)</div>
          <p>DDM no impide que un usuario con acceso ad-hoc haga <code>WHERE Salario &gt; 70000</code> para adivinar valores. Úsalo como capa de privacidad visual, no como sustituto de Always Encrypted.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Aplica una máscara <code>random(100, 500)</code> sobre <code>PrecioCompra</code> en un entorno de prueba y comprueba el resultado con <code>EXECUTE AS USER</code>.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Dynamic Data Masking (DDM) reemplaza al cifrado en una auditoría de seguridad PCI-DSS?</strong><br>
        <strong>R:</strong> <strong>NO.</strong> DDM solo oculta visualmente la salida de <code>SELECT</code> y es vulnerable a ataques de inferencia por rangos en <code>WHERE</code>; debe complementarse con TDE/Always Encrypted y permisos estrictos.</p>
      </div>
    `
  },
  // PÁGINA 29
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 3 • Aislamiento Multi-Tenant • Avanzado • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Row-Level Security (RLS): Seguridad a Nivel de Fila</h2>

      <div class="sec">
        <h3>🛡️ Control de Acceso Centralizado en el Motor de Datos</h3>
        <p>En aplicaciones multi-empresa (SaaS) o equipos comerciales por zona, depender de que cada desarrollador recuerde escribir <code>WHERE Zona = @MiZona</code> es una receta para fugas de datos. <strong>Row-Level Security (RLS)</strong> inyecta automáticamente un predicado de filtro (<code>FILTER PREDICATE</code>) y/o bloqueo de escritura (<code>BLOCK PREDICATE</code>) directamente en el motor de SQL Server mediante una <strong>Inline TVF</strong> y una <code>SECURITY POLICY</code>.</p>
      </div>

      <div class="sec">
        <h3>💻 RLS Real en VentasAnalitica360 (Cada Gerente Solo Ve Su Zona)</h3>
        <pre class="sql">CREATE SCHEMA Security;
GO
CREATE FUNCTION Security.fn_FiltroZona(@Zona NVARCHAR(50))
RETURNS TABLE WITH SCHEMABINDING AS
RETURN SELECT 1 AS Permitido
       WHERE @Zona = CAST(SESSION_CONTEXT(N'ZonaUsuario') AS NVARCHAR(50))
          OR IS_MEMBER('db_owner') = 1;
GO
CREATE SECURITY POLICY Security.PoliticaZonaVendedores
ADD FILTER PREDICATE Security.fn_FiltroZona(Zona) ON dbo.Dim_Vendedores
WITH (STATE = ON);</pre>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (Con SESSION_CONTEXT = 'Cibao Central')</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>VendedorID</th><th>Vendedor</th><th>Zona</th></tr></thead>
            <tbody>
              <tr><td class="rn">1</td><td>3</td><td>Carlos Alberto Méndez</td><td>Cibao Central</td></tr>
              <tr><td class="rn">2</td><td>9</td><td>Sofía Isabel Vargas</td><td>Cibao Central</td></tr>
            </tbody>
          </table>
          <div class="ssms-status"><span>Un simple SELECT * FROM Dim_Vendedores ahora solo devuelve filas de su zona.</span><span>2 rows</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Connection Pooling)</div>
          <p>En APIs .NET/Node.js con <em>Connection Pooling</em>, establece <code>EXEC sp_set_session_context N'ZonaUsuario', @Zona</code> al abrir cada petición para que RLS funcione con un único Login de aplicación.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Agrega un <code>BLOCK PREDICATE AFTER INSERT</code> a la política anterior para impedir que un gerente inserte vendedores en una zona ajena.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Por qué RLS exige que la función de filtro sea una <em>Inline TVF</em> con <code>WITH SCHEMABINDING</code>?</strong><br>
        <strong>R:</strong> Porque así el Query Optimizer inyecta el filtro directamente en el plan de ejecución sin penalización fila por fila, y <code>SCHEMABINDING</code> impide borrar columnas críticas de la política.</p>
      </div>
    `
  },
  // PÁGINA 30
  {
    html: `
      <div class="page-header">
        <span class="page-kicker">Vol. 3 • Ciberseguridad OWASP • Intermedio • ⏱️ 6 min</span>
        <span class="page-num-pill">Página {{NUM}} / {{TOTAL}}</span>
      </div>
      <h2 class="chapter-title">{{NUM}}. Prevención de SQL Injection y SQL Server Audit</h2>

      <div class="sec">
        <h3>🚨 Anatomía de un Ataque SQL Injection (OWASP #1 Histórico)</h3>
        <p>Ocurre cuando tu aplicación concatena texto del usuario directamente dentro de una cadena SQL. Si el atacante ingresa <code>' OR 1=1 --</code> como nombre de usuario, altera la estructura lógica del árbol sintáctico (<em>Parser</em>) y puede leer toda la base de datos o ejecutar <code>DROP TABLE</code>.</p>
        <div class="grid-2">
          <div class="card card-rose">
            <div class="card-title">✖ CÓDIGO VULNERABLE (Concatenación)</div>
            <pre class="sql">-- Si @Input = "x' OR 1=1 --" expone todo:
DECLARE @sql NVARCHAR(MAX) =
  'SELECT * FROM dbo.Dim_Clientes WHERE Nombre = ''' + @Input + '''';
EXEC(@sql);</pre>
          </div>
          <div class="card card-green">
            <div class="card-title">✔ CÓDIGO SEGURO (Parametrizado)</div>
            <pre class="sql">-- sp_executesql trata @Nombre como DATO puro, nunca como código:
EXEC sp_executesql
  N'SELECT ClienteID, Nombre FROM dbo.Dim_Clientes WHERE Nombre = @Nombre',
  N'@Nombre NVARCHAR(100)',
  @Nombre = @Input;</pre>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>⚙️ SQL Server Audit: Trazabilidad Forense</h3>
        <p>Más allá de prevenir inyecciones, las normativas (PCI-DSS, ISO 27001) exigen registrar <strong>quién leyó, modificó o borró</strong> tablas críticas mediante <code>CREATE SERVER AUDIT</code> y <code>CREATE DATABASE AUDIT SPECIFICATION</code> escribiendo a archivos protegidos o al Event Log.</p>
        <div class="ssms-window">
          <div class="ssms-tabs"><span class="ssms-tab-active">Results (fn_get_audit_file)</span><span>Messages</span></div>
          <table class="ssms-grid">
            <thead><tr><th></th><th>event_time</th><th>server_principal_name</th><th>action_id</th><th>statement</th></tr></thead>
            <tbody><tr><td class="rn">1</td><td>2026-12-22 10:15:04</td><td>app_ventas</td><td>SL (SELECT)</td><td>SELECT ClienteID, Nombre FROM dbo.Dim_Clientes WHERE Nombre = @Nombre</td></tr></tbody>
          </table>
          <div class="ssms-status"><span>Auditoría inmutable de accesos + consultas 100% parametrizadas.</span><span>1 row</span></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">💡 Tip Pro (Doble Beneficio)</div>
          <p>Las consultas parametrizadas con <code>sp_executesql</code> no solo erradican SQL Injection: también permiten <strong>reutilizar el Plan de Ejecución</strong> en caché, reduciendo CPU.</p>
        </div>
        <div class="card card-green">
          <div class="card-title">🧩 Reto / Tarea Práctica</div>
          <p>Reescribe un Stored Procedure que reciba dinámicamente un nombre de columna para ordenar (<code>ORDER BY</code>) usando una <em>lista blanca (Allowlist)</em> con <code>CASE WHEN</code> para evitar SQL Injection.</p>
        </div>
      </div>

      <div class="interview-box">
        <h4>⚠️ Pregunta de Entrevista</h4>
        <p><strong>P: ¿Un Stored Procedure es automáticamente inmune a SQL Injection?</strong><br>
        <strong>R:</strong> <strong>NO.</strong> Si dentro del Stored Procedure concatenas parámetros en SQL dinámico con <code>EXEC(@sql)</code> en lugar de usar <code>sp_executesql</code> parametrizado, sigue siendo 100% vulnerable.</p>
      </div>
    `
  }
];

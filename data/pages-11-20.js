// Páginas 11 a 20 + Contraportada en Español (100% fiel a las notas de revisión SQL)
window.SQL_BOOK_PAGES_PART2 = [
  {
    id: 11,
    label: "Página 11/20",
    title: "11. EXISTS vs IN — Operadores SQL",
    keywords: "exists in subconsulta rendimiento comparacion verdadero falso",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 11 / 20</span>
      </div>
      <h2 class="chapter-title">11. EXISTS vs IN — Operadores SQL</h2>

      <div class="sec">
        <h3>11.1 ¿Qué son EXISTS e IN?</h3>
        <ul>
          <li>Ambos se usan con subconsultas para filtrar datos según el resultado de otra consulta.</li>
          <li><strong>IN</strong> → Comprueba si un valor existe dentro de una lista de valores devuelta por la subconsulta.</li>
          <li><strong>EXISTS</strong> → Comprueba si la subconsulta devuelve <strong>al menos una fila</strong> (TRUE / FALSE).</li>
        </ul>
      </div>

      <div class="sec grid-2">
        <div>
          <h3>11.4 Consulta con IN</h3>
          <pre class="sql">SELECT name
FROM Employee e
WHERE e.dept_id IN (
  SELECT dept_id FROM Department
);</pre>
        </div>
        <div>
          <h3>11.5 Consulta con EXISTS</h3>
          <pre class="sql">SELECT name
FROM Employee e
WHERE EXISTS (
  SELECT 1 FROM Department d
  WHERE d.dept_id = e.dept_id
);</pre>
        </div>
      </div>

      <div class="sec">
        <h3>11.6 Comparación: IN vs EXISTS</h3>
        <table class="data-table">
          <thead><tr><th>Aspecto</th><th>IN</th><th>EXISTS</th></tr></thead>
          <tbody>
            <tr><td><strong>Propósito</strong></td><td>Coincidencia de valores</td><td>Existencia de filas</td></tr>
            <tr><td><strong>Devuelve</strong></td><td>Compara con lista de valores</td><td>TRUE si existe al menos 1 fila</td></tr>
            <tr><td><strong>Rendimiento</strong></td><td>Más lento en grandes volúmenes</td><td>A menudo más rápido (con índices)</td></tr>
            <tr><td><strong>Uso típico</strong></td><td>Listas pequeñas o fijas</td><td>Conjuntos grandes o complejos</td></tr>
          </tbody>
        </table>
      </div>

      <div class="interview-box">
        <h4>🎯 Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuál es la diferencia entre IN y EXISTS?</strong><br>
        <strong>R:</strong> <code>IN</code> compara un valor contra una lista completa de valores, mientras que <code>EXISTS</code> solo verifica si la subconsulta retorna al menos una fila y se detiene al encontrar la primera coincidencia.</p>
      </div>
    `
  },
  {
    id: 12,
    label: "Página 12/20",
    title: "12. CTE (Expresión Común de Tabla — WITH)",
    keywords: "cte common table expression with recursiva multiples cte vs subquery vs view",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 12 / 20</span>
      </div>
      <h2 class="chapter-title">12. CTE (Expresión Común de Tabla)</h2>

      <div class="sec">
        <h3>12.1 ¿Qué es una CTE?</h3>
        <ul>
          <li>Una <strong>CTE (Common Table Expression)</strong> es un conjunto de resultados temporal con nombre definido mediante la cláusula <code>WITH</code>.</li>
          <li>Hace las consultas complejas más legibles, modulares y mantenibles. Solo existe durante la ejecución de la consulta.</li>
        </ul>
      </div>

      <div class="sec grid-2">
        <div>
          <h3>12.4 Ejemplo Básico de CTE</h3>
          <pre class="sql">WITH HighSalaryEmp AS (
  SELECT name, salary
  FROM Employee
  WHERE salary >= 60000
)
SELECT * FROM HighSalaryEmp;</pre>
        </div>
        <div>
          <h3>12.6 CTE Recursiva</h3>
          <pre class="sql">WITH RECURSIVE NumCTE AS (
  SELECT 1 AS n
  UNION ALL
  SELECT n + 1 FROM NumCTE
  WHERE n < 5
)
SELECT n FROM NumCTE; -- 1,2,3,4,5</pre>
        </div>
      </div>

      <div class="sec">
        <h3>12.7 CTE vs Subconsulta vs Vista</h3>
        <table class="data-table">
          <thead><tr><th>Característica</th><th>CTE</th><th>Subconsulta</th><th>Vista (View)</th></tr></thead>
          <tbody>
            <tr><td><strong>Definición</strong></td><td>Resultado temporal</td><td>Consulta anidada</td><td>Consulta guardada en BD</td></tr>
            <tr><td><strong>Legibilidad</strong></td><td>Alta</td><td>Moderada</td><td>Alta</td></tr>
            <tr><td><strong>Reutilización</strong></td><td>Sí (en la misma consulta)</td><td>Limitada</td><td>Sí (en múltiples consultas)</td></tr>
            <tr><td><strong>Rendimiento</strong></td><td>Mejor en consultas complejas</td><td>Puede ser más lenta</td><td>Depende del uso</td></tr>
          </tbody>
        </table>
      </div>

      <div class="interview-box">
        <h4>🎯 Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué es una CTE en SQL?</strong><br>
        <strong>R:</strong> Es una expresión temporal con nombre definida con <code>WITH</code> que simplifica consultas complejas, soporta múltiples CTEs y permite recursividad (jerarquías o series).</p>
      </div>
    `
  },
  {
    id: 13,
    label: "Página 13/20",
    title: "13. Funciones de Ventana — ROW_NUMBER, RANK, DENSE_RANK",
    keywords: "window functions funciones ventana over partition by row_number rank dense_rank lead lag",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 13 / 20</span>
      </div>
      <h2 class="chapter-title">13. Funciones de Ventana (Window Functions)</h2>

      <div class="sec grid-2">
        <div>
          <h3>13.1 ¿Qué son?</h3>
          <ul>
            <li>Realizan cálculos sobre un conjunto de filas relacionadas con la fila actual (una <strong>ventana</strong>).</li>
            <li>A diferencia de <code>GROUP BY</code>, <strong>no reducen el número de filas</strong>.</li>
          </ul>
        </div>
        <div>
          <h3>13.2 Sintaxis</h3>
          <pre class="sql">&lt;funcion_ventana&gt;() OVER (
  PARTITION BY columna -- Opcional
  ORDER BY columna     -- Requerido
)</pre>
        </div>
      </div>

      <div class="sec">
        <h3>13.5 a 13.7 Ejemplo: ROW_NUMBER vs RANK vs DENSE_RANK</h3>
        <pre class="sql">SELECT name, salary,
  ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn,
  RANK()       OVER (ORDER BY salary DESC) AS rnk,
  DENSE_RANK() OVER (ORDER BY salary DESC) AS drnk
FROM Employee;</pre>
        <table class="data-table">
          <thead><tr><th>name</th><th>salary</th><th>ROW_NUMBER</th><th>RANK (con saltos)</th><th>DENSE_RANK (sin saltos)</th></tr></thead>
          <tbody>
            <tr><td>Ambadas</td><td>75000</td><td>1</td><td>1</td><td>1</td></tr>
            <tr><td>Anita</td><td>75000</td><td>2</td><td>1</td><td>1</td></tr>
            <tr><td>Sagar</td><td>60000</td><td>3</td><td>3</td><td>2</td></tr>
            <tr><td>Priya</td><td>60000</td><td>4</td><td>3</td><td>2</td></tr>
            <tr><td>Rahul</td><td>45000</td><td>5</td><td>5</td><td>3</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>13.9 Otras Funciones de Ventana Útiles</h3>
        <div class="flow">
          <div class="flow-node blue">LEAD() / LAG()<br><small>Fila siguiente / anterior</small></div>
          <div class="flow-node green">SUM() OVER()<br><small>Total acumulado</small></div>
          <div class="flow-node amber">AVG() OVER()<br><small>Promedio móvil</small></div>
          <div class="flow-node purple">COUNT() OVER()<br><small>Conteo en ventana</small></div>
        </div>
      </div>

      <div class="interview-box">
        <h4>🎯 Pregunta de Entrevista</h4>
        <p><strong>P: ¿Diferencia entre ROW_NUMBER, RANK y DENSE_RANK?</strong><br>
        <strong>R:</strong> <code>ROW_NUMBER()</code> da un número único secuencial (1,2,3,4); <code>RANK()</code> empata valores iguales y deja saltos (1,1,3,4); <code>DENSE_RANK()</code> empata sin dejar saltos (1,1,2,3).</p>
      </div>
    `
  },
  {
    id: 14,
    label: "Página 14/20",
    title: "14. Comandos DDL — CREATE, ALTER, DROP, TRUNCATE",
    keywords: "ddl create alter drop truncate esquema estructura tabla",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 14 / 20</span>
      </div>
      <h2 class="chapter-title">14. Comandos DDL (Definición de Datos)</h2>

      <div class="sec">
        <h3>14.1 y 14.2 ¿Qué es DDL?</h3>
        <p><strong>DDL (Data Definition Language)</strong> define y administra la estructura (esquema) de los objetos de la base de datos: Tablas, Vistas, Índices, etc.</p>
        <table class="data-table">
          <thead><tr><th>Comando</th><th>Propósito</th><th>Impacto en Datos</th></tr></thead>
          <tbody>
            <tr><td><strong>CREATE</strong></td><td>Crea un nuevo objeto (ej. tabla).</td><td>No (crea estructura nueva)</td></tr>
            <tr><td><strong>ALTER</strong></td><td>Modifica la estructura de un objeto existente.</td><td>No (cambio estructural)</td></tr>
            <tr><td><strong>DROP</strong></td><td>Elimina permanentemente el objeto completo.</td><td>Sí (borra datos + estructura)</td></tr>
            <tr><td><strong>TRUNCATE</strong></td><td>Elimina todas las filas rápidamente.</td><td>Sí (solo borra datos, conserva estructura)</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec grid-2">
        <div>
          <h3>14.3 CREATE y 14.4 ALTER</h3>
          <pre class="sql">CREATE TABLE Employee (
  id INT PRIMARY KEY,
  name VARCHAR(50),
  salary DECIMAL(10,2)
);

ALTER TABLE Employee
ADD email VARCHAR(100);</pre>
        </div>
        <div>
          <h3>14.5 DROP y 14.6 TRUNCATE</h3>
          <pre class="sql">-- Elimina tabla + datos:
DROP TABLE Employee;

-- Vacía todas las filas (estructura intacta):
TRUNCATE TABLE Employee;</pre>
        </div>
      </div>

      <div class="interview-box">
        <h4>🎯 Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuál es la diferencia entre DROP y TRUNCATE?</strong><br>
        <strong>R:</strong> <code>DROP</code> elimina la tabla por completo (datos y estructura), mientras que <code>TRUNCATE</code> elimina únicamente todas las filas manteniendo la estructura lista para nuevos registros.</p>
      </div>
    `
  },
  {
    id: 15,
    label: "Página 15/20",
    title: "15. Comandos DML — INSERT, UPDATE, DELETE, MERGE",
    keywords: "dml insert update delete merge upsert manipular filas",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 15 / 20</span>
      </div>
      <h2 class="chapter-title">15. Comandos DML (Manipulación de Datos)</h2>

      <div class="sec">
        <h3>15.1 y 15.2 Resumen de Comandos DML</h3>
        <p><strong>DML (Data Manipulation Language)</strong> manipula los datos (filas) dentro de las tablas.</p>
        <table class="data-table">
          <thead><tr><th>Comando</th><th>Propósito</th><th>Ejemplo</th></tr></thead>
          <tbody>
            <tr><td><strong>INSERT</strong></td><td>Agrega nuevas filas a una tabla.</td><td><code>INSERT INTO Employee (id, name, salary) VALUES (101, 'Ambadas', 75000);</code></td></tr>
            <tr><td><strong>UPDATE</strong></td><td>Modifica datos existentes.</td><td><code>UPDATE Employee SET salary = 80000 WHERE id = 101;</code></td></tr>
            <tr><td><strong>DELETE</strong></td><td>Elimina filas seleccionadas.</td><td><code>DELETE FROM Employee WHERE id = 101;</code></td></tr>
            <tr><td><strong>MERGE</strong></td><td>Inserta o actualiza según condición (<strong>UPSERT</strong>).</td><td>Sincronización de tablas y procesos ETL.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>15.6 MERGE — Insertar o Actualizar (UPSERT)</h3>
        <pre class="sql">MERGE INTO target_table t
USING source_table s ON (t.id = s.id)
WHEN MATCHED THEN
  UPDATE SET t.col = s.col
WHEN NOT MATCHED THEN
  INSERT (id, col) VALUES (s.id, s.col);</pre>
      </div>

      <div class="interview-box">
        <h4>🎯 Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuál es la diferencia entre DELETE y TRUNCATE?</strong><br>
        <strong>R:</strong> <code>DELETE</code> (DML) elimina filas específicas usando <code>WHERE</code> y registra cada borrado en el log (se puede hacer ROLLBACK); <code>TRUNCATE</code> (DDL) vacía toda la tabla sin <code>WHERE</code> y es mucho más rápido.</p>
      </div>
    `
  },
  {
    id: 16,
    label: "Página 16/20",
    title: "16. Comandos TCL — COMMIT, ROLLBACK, SAVEPOINT y ACID",
    keywords: "tcl commit rollback savepoint transacciones acid atomicidad consistencia aislamiento durabilidad",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 16 / 20</span>
      </div>
      <h2 class="chapter-title">16. Comandos TCL y Transacciones (ACID)</h2>

      <div class="sec">
        <h3>16.1 ¿Qué es TCL?</h3>
        <p><strong>TCL (Transaction Control Language)</strong> gestiona los cambios realizados por comandos DML, agrupándolos en unidades lógicas llamadas <strong>transacciones</strong>.</p>
        <table class="data-table">
          <thead><tr><th>Comando</th><th>Función</th></tr></thead>
          <tbody>
            <tr><td><strong>COMMIT</strong></td><td>Guarda de forma permanente todos los cambios de la transacción.</td></tr>
            <tr><td><strong>ROLLBACK</strong></td><td>Deshace los cambios no confirmados y restaura el estado anterior.</td></tr>
            <tr><td><strong>SAVEPOINT</strong></td><td>Crea un punto intermedio dentro de la transacción para hacer rollback parcial.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>16.2 Ejemplo Práctico (Transferencia Bancaria)</h3>
        <pre class="sql">BEGIN TRANSACTION;
  UPDATE Accounts SET balance = balance - 500 WHERE id = 1;
  SAVEPOINT paso1;
  UPDATE Accounts SET balance = balance + 500 WHERE id = 2;
  -- Si algo falla: ROLLBACK TO paso1; o ROLLBACK;
COMMIT;</pre>
      </div>

      <div class="sec">
        <h3>16.3 Propiedades ACID</h3>
        <div class="grid-2">
          <div class="card card-blue"><div class="card-title">A — Atomicidad</div><p>Todo se ejecuta completo o nada se aplica.</p></div>
          <div class="card card-green"><div class="card-title">C — Consistencia</div><p>La BD pasa de un estado válido a otro estado válido.</p></div>
          <div class="card card-amber"><div class="card-title">I — Aislamiento</div><p>Las transacciones concurrentes no se interfieren entre sí.</p></div>
          <div class="card card-purple"><div class="card-title">D — Durabilidad</div><p>Tras un COMMIT, los cambios sobreviven incluso a fallos.</p></div>
        </div>
      </div>

      <div class="interview-box">
        <h4>🎯 Pregunta de Entrevista</h4>
        <p><strong>P: ¿Para qué sirve un SAVEPOINT?</strong><br>
        <strong>R:</strong> Permite deshacer únicamente una parte de una transacción larga (<code>ROLLBACK TO nombre_savepoint</code>) sin perder el trabajo válido realizado antes de ese punto.</p>
      </div>
    `
  },
  {
    id: 17,
    label: "Página 17/20",
    title: "17. Índices SQL — Tipos, Estructura y Rendimiento",
    keywords: "index indice clustered non-clustered compuesto unico rendimiento table scan index scan",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 17 / 20</span>
      </div>
      <h2 class="chapter-title">17. Índices SQL — Tipos y Casos de Uso</h2>

      <div class="sec">
        <h3>17.1 ¿Qué es un Índice?</h3>
        <p>Es un objeto de base de datos que acelera las operaciones de lectura (<code>SELECT</code>), funcionando como el índice de un libro para evitar escaneos completos de tabla (<em>Full Table Scan</em>).</p>
      </div>

      <div class="sec">
        <h3>17.3 Tipos de Índices</h3>
        <table class="data-table">
          <thead><tr><th>Tipo de Índice</th><th>Descripción</th></tr></thead>
          <tbody>
            <tr><td><strong>Primary Index</strong></td><td>Creado automáticamente sobre la PRIMARY KEY.</td></tr>
            <tr><td><strong>Unique Index</strong></td><td>Garantiza que todos los valores sean únicos.</td></tr>
            <tr><td><strong>Clustered Index</strong></td><td>Ordena y almacena físicamente las filas de la tabla (solo 1 por tabla).</td></tr>
            <tr><td><strong>Non-Clustered Index</strong></td><td>Estructura separada con punteros hacia las filas reales (varios por tabla).</td></tr>
            <tr><td><strong>Composite Index</strong></td><td>Creado sobre múltiples columnas (ej. <code>dept, salary</code>).</td></tr>
            <tr><td><strong>Function-Based</strong></td><td>Basado en una expresión o función (ej. <code>UPPER(name)</code>).</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>17.5 Crear y Eliminar Índices</h3>
        <pre class="sql">CREATE INDEX idx_emp_name ON Employee(name);
CREATE INDEX idx_emp_dept_sal ON Employee(dept, salary);
CREATE UNIQUE INDEX ux_emp_email ON Employee(email);
DROP INDEX idx_emp_name;</pre>
      </div>

      <div class="sec grid-2">
        <div class="card card-green">
          <div class="card-title">✔ Ventajas</div>
          <ul><li>Lecturas <code>SELECT</code> mucho más rápidas.</li><li>Reduce I/O de disco.</li><li>Ideal para <code>WHERE</code>, <code>JOIN</code> y <code>ORDER BY</code>.</li></ul>
        </div>
        <div class="card card-rose">
          <div class="card-title">✖ Desventajas</div>
          <ul><li><code>INSERT</code>, <code>UPDATE</code> y <code>DELETE</code> más lentos.</li><li>Requiere almacenamiento adicional.</li><li>Demasiados índices degradan el rendimiento.</li></ul>
        </div>
      </div>
    `
  },
  {
    id: 18,
    label: "Página 18/20",
    title: "18. Vistas (Views) — Tipos y Beneficios",
    keywords: "view vista tabla virtual simple compleja materializada seguridad abstraccion",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 18 / 20</span>
      </div>
      <h2 class="chapter-title">18. Vistas (Views) — Tipos y Beneficios</h2>

      <div class="sec">
        <h3>18.1 ¿Qué es una Vista?</h3>
        <p>Es una <strong>tabla virtual</strong> basada en el resultado de una consulta <code>SELECT</code>. No almacena datos físicamente (solo su definición), brindando simplicidad, seguridad y reutilización.</p>
      </div>

      <div class="sec">
        <h3>18.3 Tipos de Vistas</h3>
        <table class="data-table">
          <thead><tr><th>Tipo</th><th>Descripción</th></tr></thead>
          <tbody>
            <tr><td><strong>Vista Simple</strong></td><td>Basada en una sola tabla, sin lógica compleja.</td></tr>
            <tr><td><strong>Vista Compleja</strong></td><td>Basada en múltiples tablas (<code>JOIN</code>, <code>GROUP BY</code>, etc.).</td></tr>
            <tr><td><strong>Vista Actualizable</strong></td><td>Permite DML (<code>INSERT/UPDATE/DELETE</code>) con restricciones.</td></tr>
            <tr><td><strong>Solo Lectura</strong></td><td>Usada únicamente para consultar datos.</td></tr>
            <tr><td><strong>Vista Materializada</strong></td><td>Almacena el resultado físicamente para acceso ultrarrápido.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec grid-2">
        <div>
          <h3>18.4 Crear y Usar Vista</h3>
          <pre class="sql">CREATE VIEW v_emp_it AS
SELECT id, name, salary
FROM Employee
WHERE dept = 'IT';

SELECT * FROM v_emp_it;</pre>
        </div>
        <div>
          <h3>18.6 Modificar / Eliminar</h3>
          <pre class="sql">CREATE OR REPLACE VIEW v_emp_it AS
SELECT id, name, salary, dept
FROM Employee;

DROP VIEW v_emp_it;</pre>
        </div>
      </div>

      <div class="interview-box">
        <h4>🎯 Pregunta de Entrevista</h4>
        <p><strong>P: ¿Qué es una Vista y qué ventajas ofrece frente a una Tabla?</strong><br>
        <strong>R:</strong> Una tabla almacena datos físicamente; una vista es una tabla virtual que simplifica consultas complejas, oculta la estructura real y restringe el acceso a columnas/filas sensibles.</p>
      </div>
    `
  },
  {
    id: 19,
    label: "Página 19/20",
    title: "19. Procedimientos Almacenados, Funciones y Disparadores",
    keywords: "stored procedure procedimiento almacenado funcion function trigger disparador before after",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 19 / 20</span>
      </div>
      <h2 class="chapter-title">19. Procedimientos, Funciones y Disparadores</h2>

      <div class="sec">
        <h3>19.1 a 19.4 Programabilidad en Base de Datos</h3>
        <div class="grid-3">
          <div class="card card-blue">
            <div class="card-title">Stored Procedure</div>
            <p>Bloque SQL precompilado que ejecuta una tarea compleja. Acepta parámetros IN/OUT.</p>
          </div>
          <div class="card card-green">
            <div class="card-title">Function</div>
            <p>Devuelve obligatoriamente un único valor. Puede usarse dentro de <code>SELECT</code> o <code>WHERE</code>.</p>
          </div>
          <div class="card card-purple">
            <div class="card-title">Trigger</div>
            <p>Se dispara automáticamente ante eventos <code>INSERT</code>, <code>UPDATE</code> o <code>DELETE</code>.</p>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>19.5 Diferencias Clave</h3>
        <table class="data-table">
          <thead><tr><th>Característica</th><th>Stored Procedure</th><th>Function</th><th>Trigger</th></tr></thead>
          <tbody>
            <tr><td><strong>Propósito</strong></td><td>Ejecutar tareas (múltiples SQL)</td><td>Devolver un valor</td><td>Ejecución automática por evento</td></tr>
            <tr><td><strong>Retorno</strong></td><td>Opcional (OUT)</td><td>Obligatorio (1 valor)</td><td>No devuelve valor</td></tr>
            <tr><td><strong>Invocación</strong></td><td><code>CALL proc_name()</code></td><td>Dentro de <code>SELECT</code></td><td>Automática (BEFORE / AFTER)</td></tr>
            <tr><td><strong>Uso típico</strong></td><td>Lógica de negocio compleja</td><td>Cálculos reutilizables</td><td>Auditoría, validaciones, integridad</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>19.6 Ejemplo de Trigger de Auditoría</h3>
        <pre class="sql">CREATE TRIGGER trg_emp_insert
AFTER INSERT ON Employee
FOR EACH ROW
BEGIN
  INSERT INTO emp_audit(id, action, ts)
  VALUES (NEW.id, 'INSERT', NOW());
END;</pre>
      </div>

      <div class="takeaways">
        <h4>19.8 Puntos Clave</h4>
        <ul>
          <li><strong>SP</strong> para procesos de negocio; <strong>Function</strong> para cálculos en consultas; <strong>Trigger</strong> para auditoría y reglas automáticas.</li>
        </ul>
      </div>
    `
  },
  {
    id: 20,
    label: "Página 20/20",
    title: "20. Revisión Rápida de Entrevista SQL — Top Preguntas",
    keywords: "entrevista preguntas respuestas patrones escenarios practica revision rapida",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 20 / 20</span>
      </div>
      <h2 class="chapter-title">20. Revisión Rápida de Entrevista SQL</h2>

      <div class="sec">
        <h3>20.1 Hoja de Ruta (Roadmap)</h3>
        <div class="flow">
          <div class="flow-node blue">Fundamentos<br><small>(DDL/DML/TCL)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">Consultas<br><small>(SELECT, JOIN)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">Avanzado<br><small>(CTE, Ventana, Subquery)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node amber">Rendimiento<br><small>(Índices, Vistas, Plan)</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>20.3 Top 10 Preguntas de Entrevista</h3>
        <table class="data-table">
          <thead><tr><th>#</th><th>Pregunta</th><th>Respuesta Rápida</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>SQL vs RDBMS</td><td>SQL es el lenguaje; RDBMS es el sistema que almacena y gestiona datos.</td></tr>
            <tr><td>2</td><td>Tipos de JOIN</td><td>INNER, LEFT, RIGHT, FULL y CROSS JOIN.</td></tr>
            <tr><td>3</td><td>WHERE vs HAVING</td><td>WHERE filtra filas antes de agrupar; HAVING filtra grupos después.</td></tr>
            <tr><td>4</td><td>¿Qué es Subconsulta?</td><td>Consulta dentro de otra (SELECT, WHERE, FROM o HAVING).</td></tr>
            <tr><td>5</td><td>¿Qué es una CTE?</td><td>Resultado temporal con nombre (<code>WITH</code>) que simplifica consultas.</td></tr>
            <tr><td>6</td><td>Función de Ventana</td><td>Cálculos sobre un rango de filas sin colapsarlas (ROW_NUMBER, RANK).</td></tr>
            <tr><td>7</td><td>¿Qué es un Índice?</td><td>Estructura que acelera consultas <code>SELECT</code>.</td></tr>
            <tr><td>8</td><td>Vista vs Tabla</td><td>Tabla guarda datos físicos; Vista es una tabla virtual.</td></tr>
            <tr><td>9</td><td>SP vs Función</td><td>SP realiza tareas (retorno opcional); Función siempre retorna un valor.</td></tr>
            <tr><td>10</td><td>¿Qué es un Trigger?</td><td>Bloque SQL que se dispara automáticamente en INSERT/UPDATE/DELETE.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec grid-2">
        <div class="card card-amber">
          <div class="card-title">20.5 Patrones Más Preguntados</div>
          <ul>
            <li>Top N registros (ej. 2.º salario más alto).</li>
            <li>Detectar registros duplicados.</li>
            <li>Conteo de empleados por departamento.</li>
            <li>Total acumulado de ventas (Window Function).</li>
            <li>Sincronizar datos con <code>MERGE</code>.</li>
          </ul>
        </div>
        <div class="card card-green">
          <div class="card-title">20.6 Escenarios de Práctica</div>
          <ul>
            <li>1. Hallar el segundo salario más alto.</li>
            <li>2. Contar empleados por departamento.</li>
            <li>3. Empleados sin manager asignado.</li>
            <li>4. Último registro de cada usuario.</li>
            <li>5. Ventas acumuladas mes a mes.</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: 21,
    label: "Contraportada",
    title: "Contraportada — ¡Listo para tu Entrevista SQL!",
    keywords: "final contraportada resumen consejos",
    html: `
      <div class="cover-page">
        <div>
          <span class="cover-badge">¡Misión Cumplida!</span>
          <h1 class="cover-title">Revisión Rápida =<br>Conceptos Claros + Práctica Real</h1>
          <p class="cover-sub">
            Has recorrido las 20 páginas completas de fundamentos, consultas avanzadas, optimización y preguntas clave de entrevistas SQL.
          </p>
          <div class="cover-pills">
            <span>✔ Repasa sintaxis y comandos clave</span>
            <span>✔ Practica 20–30 consultas reales</span>
            <span>✔ Domina lógica y rendimiento</span>
            <span>✔ Prepara ejemplos de tus proyectos</span>
          </div>
        </div>
        <div class="cover-footer">
          <span>🚀 ¡Aprende → Practica → Revisa → Domina la entrevista!</span>
          <strong>Fin del Libro</strong>
        </div>
      </div>
    `
  }
];

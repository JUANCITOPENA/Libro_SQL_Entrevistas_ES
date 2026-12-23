// Portada + Páginas 1 a 10 en Español (100% fiel a las notas de revisión SQL)
window.SQL_BOOK_PAGES_PART1 = [
  {
    id: 0,
    label: "Portada",
    title: "Portada — SQL: Guía de Estudio para Entrevistas",
    keywords: "portada inicio sql entrevistas libro",
    html: `
      <div class="cover-page">
        <div>
          <span class="cover-badge">Edición en Español • 20 Páginas Completas</span>
          <h1 class="cover-title">SQL<br>Notas Completas de Estudio para Desarrolladores</h1>
          <p class="cover-sub">
            Guía visual, estructurada y práctica de preparación para entrevistas técnicas de Backend, Java, .NET, Python y Datos.
          </p>
          <div class="cover-pills">
            <span>Conceptos y Arquitectura</span>
            <span>Consultas y Operadores</span>
            <span>JOINs y Conjuntos</span>
            <span>Subconsultas y CTE</span>
            <span>Funciones de Ventana</span>
            <span>DDL · DML · TCL</span>
            <span>Índices y Vistas</span>
            <span>SP, Funciones y Triggers</span>
          </div>
        </div>
        <div class="cover-footer">
          <span>💡 Aprende → Practica → Revisa → Domina la entrevista</span>
          <strong>20 Páginas</strong>
        </div>
      </div>
    `
  },
  {
    id: 1,
    label: "Página 1/20",
    title: "1. ¿Qué es SQL? Conceptos Básicos y Arquitectura",
    keywords: "sql rdbms crud arquitectura parser optimizer executor ddl dml dql tcl",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 1 / 20</span>
      </div>
      <h2 class="chapter-title">1. ¿Qué es SQL?</h2>

      <div class="sec">
        <h3>1.1 Introducción</h3>
        <ul>
          <li><strong>SQL (Structured Query Language / Lenguaje de Consulta Estructurado)</strong> es el lenguaje estándar para trabajar con Bases de Datos Relacionales (<strong>RDBMS</strong>).</li>
          <li>Se utiliza para <strong>Crear, Leer, Actualizar y Eliminar (CRUD)</strong> datos.</li>
        </ul>
      </div>

      <div class="sec">
        <h3>1.2 Funcionamiento de SQL (Diagrama)</h3>
        <div class="flow">
          <div class="flow-node blue">Desarrollador<br><small>(Escribe SQL)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">SQL<br><small>(Lenguaje de Consulta)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">RDBMS<br><small>(MySQL / Oracle / SQL Server)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node amber">✔ Crear · ✔ Leer<br>✔ Actualizar · ✔ Eliminar</div>
        </div>
      </div>

      <div class="sec">
        <h3>1.3 Arquitectura de SQL (Alto Nivel)</h3>
        <div class="flow">
          <div class="flow-node blue">Cliente<br><small>(Aplicación)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">Parser<br><small>(Verifica sintaxis)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node amber">Optimizador<br><small>(Mejor plan)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">Ejecutor<br><small>(Ejecuta)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node blue">Base de Datos<br><small>(Tablas, Datos, Índices)</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>1.4 Tipos de Comandos SQL</h3>
        <div class="grid-2">
          <div class="card card-blue">
            <div class="card-title">DDL (Estructura)</div>
            <ul><li>CREATE</li><li>ALTER</li><li>DROP</li></ul>
          </div>
          <div class="card card-green">
            <div class="card-title">DML (Datos)</div>
            <ul><li>INSERT</li><li>UPDATE</li><li>DELETE</li></ul>
          </div>
          <div class="card card-amber">
            <div class="card-title">DQL (Consulta)</div>
            <ul><li>SELECT</li></ul>
          </div>
          <div class="card card-purple">
            <div class="card-title">TCL (Transacciones)</div>
            <ul><li>COMMIT</li><li>ROLLBACK</li><li>SAVEPOINT</li></ul>
          </div>
        </div>
      </div>

      <div class="takeaways">
        <h4>1.5 Puntos Clave</h4>
        <ul>
          <li>SQL trabaja con Bases de Datos Relacionales (RDBMS).</li>
          <li>Soporta operaciones CRUD completas.</li>
          <li>Sigue una sintaxis estándar, clara y fácil de leer.</li>
          <li>Categorías principales: <strong>DDL, DML, DQL y TCL</strong>.</li>
        </ul>
      </div>
    `
  },
  {
    id: 2,
    label: "Página 2/20",
    title: "2. Tipos de Datos y Restricciones (Constraints)",
    keywords: "tipos de datos int varchar char date decimal constraints not null unique primary key foreign key check default",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 2 / 20</span>
      </div>
      <h2 class="chapter-title">2. Tipos de Datos y Restricciones</h2>

      <div class="sec">
        <h3>2.1 ¿Qué son los Tipos de Datos?</h3>
        <ul>
          <li>Definen qué clase de información puede almacenar una columna.</li>
          <li>Garantizan que los datos se guarden en el formato correcto.</li>
        </ul>
      </div>

      <div class="sec">
        <h3>2.2 Categorías de Tipos de Datos</h3>
        <div class="grid-2">
          <div class="card card-blue"><div class="card-title">Numéricos</div><p>INT, BIGINT, DECIMAL, FLOAT</p></div>
          <div class="card card-green"><div class="card-title">Caracteres (Texto)</div><p>CHAR, VARCHAR, TEXT</p></div>
          <div class="card card-amber"><div class="card-title">Fecha y Hora</div><p>DATE, TIME, DATETIME, TIMESTAMP</p></div>
          <div class="card card-purple"><div class="card-title">Otros (Especiales)</div><p>BOOLEAN, BLOB, CLOB</p></div>
        </div>
      </div>

      <div class="sec">
        <h3>2.3 Tipos de Datos Comunes (Ejemplos)</h3>
        <table class="data-table">
          <thead><tr><th>Tipo de Dato</th><th>Descripción</th><th>Ejemplo</th></tr></thead>
          <tbody>
            <tr><td><strong>INT</strong></td><td>Número entero</td><td>101</td></tr>
            <tr><td><strong>VARCHAR(n)</strong></td><td>Texto de longitud variable (hasta n)</td><td>'Ambadas'</td></tr>
            <tr><td><strong>CHAR(n)</strong></td><td>Texto de longitud fija (n)</td><td>'SQL'</td></tr>
            <tr><td><strong>DATE</strong></td><td>Fecha (AAAA-MM-DD)</td><td>2026-12-16</td></tr>
            <tr><td><strong>DECIMAL(p,s)</strong></td><td>Número exacto (p=total, s=decimales)</td><td>1000.50</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>2.4 y 2.5 Restricciones (Constraints)</h3>
        <p>Reglas aplicadas a las columnas de una tabla para mantener la <strong>integridad de los datos</strong>.</p>
        <table class="data-table">
          <thead><tr><th>Restricción</th><th>Función</th><th>Ejemplo en Empleado</th></tr></thead>
          <tbody>
            <tr><td><strong>NOT NULL</strong></td><td>La columna no puede ser NULL</td><td>name → NOT NULL</td></tr>
            <tr><td><strong>UNIQUE</strong></td><td>Todos los valores deben ser únicos</td><td>email → UNIQUE</td></tr>
            <tr><td><strong>PRIMARY KEY</strong></td><td>UNIQUE + NOT NULL (identifica cada fila)</td><td>emp_id → PRIMARY KEY</td></tr>
            <tr><td><strong>FOREIGN KEY</strong></td><td>Mantiene la relación con otra tabla (1:N)</td><td>dept_id → FOREIGN KEY</td></tr>
            <tr><td><strong>CHECK</strong></td><td>Solo permite valores válidos</td><td>age → CHECK (age > 0)</td></tr>
            <tr><td><strong>DEFAULT</strong></td><td>Asigna un valor por defecto si no se provee</td><td>salary → DEFAULT 0</td></tr>
          </tbody>
        </table>
      </div>

      <div class="takeaways">
        <h4>2.6 Puntos Clave</h4>
        <ul>
          <li>El tipo de dato define qué clase de dato se almacena.</li>
          <li>Las restricciones mantienen la exactitud y consistencia.</li>
          <li><strong>PRIMARY KEY</strong> = UNIQUE + NOT NULL.</li>
          <li><strong>FOREIGN KEY</strong> crea la relación entre tablas (ej. Department 1 → N Employee).</li>
        </ul>
      </div>
    `
  },
  {
    id: 3,
    label: "Página 3/20",
    title: "3. Sentencia SELECT y Cláusula WHERE",
    keywords: "select where operadores between in like is null filtrar",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 3 / 20</span>
      </div>
      <h2 class="chapter-title">3. Sentencia SELECT y Cláusula WHERE</h2>

      <div class="sec grid-2">
        <div>
          <h3>3.1 Sentencia SELECT</h3>
          <ul>
            <li>Se usa para recuperar datos de una tabla.</li>
            <li>Puede traer todas las columnas (<code>*</code>) o columnas específicas.</li>
          </ul>
        </div>
        <div>
          <div class="code-wrap"><pre class="sql">SELECT lista_columnas
FROM nombre_tabla;</pre></div>
        </div>
      </div>

      <div class="sec">
        <h3>3.2 Flujo de SELECT y 3.3 Tipos de Consultas</h3>
        <div class="grid-2">
          <div class="card card-blue"><div class="card-title">Todas las columnas</div><pre class="sql">SELECT * FROM Employee;</pre></div>
          <div class="card card-green"><div class="card-title">Columnas específicas</div><pre class="sql">SELECT emp_id, name FROM Employee;</pre></div>
          <div class="card card-amber"><div class="card-title">Con condición</div><pre class="sql">SELECT * FROM Employee
WHERE dept_id = 10;</pre></div>
          <div class="card card-purple"><div class="card-title">Con ordenamiento</div><pre class="sql">SELECT * FROM Employee
ORDER BY name;</pre></div>
        </div>
      </div>

      <div class="sec">
        <h3>3.4 Cláusula WHERE y 3.5 Operadores</h3>
        <p>Filtra registros según una condición y devuelve solo las filas que coinciden.</p>
        <table class="data-table">
          <thead><tr><th>Operador</th><th>Significado</th><th>Ejemplo</th></tr></thead>
          <tbody>
            <tr><td><code>=</code></td><td>Igual a</td><td>WHERE dept_id = 10</td></tr>
            <tr><td><code>&lt;&gt; / !=</code></td><td>Distinto de</td><td>WHERE dept_id != 20</td></tr>
            <tr><td><code>&gt; / &lt; / &gt;= / &lt;=</code></td><td>Comparación numérica</td><td>WHERE salary &gt; 50000</td></tr>
            <tr><td><code>BETWEEN</code></td><td>Dentro de un rango</td><td>WHERE salary BETWEEN 30000 AND 60000</td></tr>
            <tr><td><code>IN</code></td><td>En una lista de valores</td><td>WHERE dept_id IN (10, 20, 30)</td></tr>
            <tr><td><code>LIKE</code></td><td>Coincidencia de patrón</td><td>WHERE name LIKE 'A%'</td></tr>
            <tr><td><code>IS NULL</code></td><td>Verifica valor nulo</td><td>WHERE email IS NULL</td></tr>
          </tbody>
        </table>
      </div>

      <div class="takeaways">
        <h4>3.6 Puntos Clave</h4>
        <ul>
          <li><strong>SELECT</strong> recupera datos; <strong>WHERE</strong> filtra filas según condición.</li>
          <li>Usa columnas específicas en lugar de <code>*</code> para mejor rendimiento.</li>
        </ul>
      </div>
    `
  },
  {
    id: 4,
    label: "Página 4/20",
    title: "4. Operadores SQL",
    keywords: "operadores aritmeticos comparacion logicos and or not in between like is null",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 4 / 20</span>
      </div>
      <h2 class="chapter-title">4. Operadores SQL</h2>

      <div class="sec">
        <h3>4.1 y 4.2 ¿Qué son y qué tipos existen?</h3>
        <p>Se utilizan para realizar cálculos y aplicar condiciones sobre valores en <code>WHERE</code>, <code>SELECT</code>, etc.</p>
        <div class="flow">
          <div class="flow-node blue">Aritméticos<br><small>(Matemáticos)</small></div>
          <div class="flow-node green">Comparación<br><small>(Relacionales)</small></div>
          <div class="flow-node amber">Lógicos<br><small>(Combinan condiciones)</small></div>
          <div class="flow-node purple">Otros<br><small>(Especiales)</small></div>
        </div>
      </div>

      <div class="sec grid-2">
        <div>
          <h3>4.3 Operadores Aritméticos</h3>
          <table class="data-table">
            <thead><tr><th>Op.</th><th>Significado</th></tr></thead>
            <tbody>
              <tr><td><code>+</code></td><td>Suma</td></tr>
              <tr><td><code>-</code></td><td>Resta</td></tr>
              <tr><td><code>*</code></td><td>Multiplicación</td></tr>
              <tr><td><code>/</code></td><td>División</td></tr>
              <tr><td><code>%</code></td><td>Módulo (Residuo)</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3>Ejemplo Aritmético</h3>
          <pre class="sql">SELECT name, salary,
  salary * 0.10 AS bonus
FROM Employee;</pre>
          <table class="data-table">
            <thead><tr><th>name</th><th>salary</th><th>bonus</th></tr></thead>
            <tbody>
              <tr><td>Ambadas</td><td>75000</td><td>7500</td></tr>
              <tr><td>Anita</td><td>60000</td><td>6000</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="sec grid-2">
        <div>
          <h3>4.4 Comparación y 4.5 Lógicos</h3>
          <table class="data-table">
            <thead><tr><th>Lógico</th><th>Regla</th></tr></thead>
            <tbody>
              <tr><td><strong>AND</strong></td><td>Todas las condiciones verdaderas</td></tr>
              <tr><td><strong>OR</strong></td><td>Al menos una condición verdadera</td></tr>
              <tr><td><strong>NOT</strong></td><td>Invierte la condición</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3>4.6 Operadores Especiales</h3>
          <table class="data-table">
            <thead><tr><th>Op.</th><th>Propósito</th></tr></thead>
            <tbody>
              <tr><td><strong>IN</strong></td><td>Coincide con lista de valores</td></tr>
              <tr><td><strong>BETWEEN</strong></td><td>Coincide dentro de un rango</td></tr>
              <tr><td><strong>LIKE</strong></td><td>Patrón con comodines (<code>%</code>, <code>_</code>)</td></tr>
              <tr><td><strong>IS NULL</strong></td><td>Comprueba si es NULL</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="takeaways">
        <h4>4.7 Puntos Clave</h4>
        <ul>
          <li>Los operadores permiten calcular valores y construir filtros precisos.</li>
          <li>Tipos principales: Aritméticos, Comparación, Lógicos y Especiales (<code>IN</code>, <code>BETWEEN</code>, <code>LIKE</code>, <code>IS NULL</code>).</li>
        </ul>
      </div>
    `
  },
  {
    id: 5,
    label: "Página 5/20",
    title: "5. ORDER BY, DISTINCT y LIMIT / TOP",
    keywords: "order by asc desc distinct limit top fetch first paginacion",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 5 / 20</span>
      </div>
      <h2 class="chapter-title">5. ORDER BY, DISTINCT y LIMIT / TOP</h2>

      <div class="sec">
        <h3>5.1 Cláusula ORDER BY</h3>
        <p>Ordena el conjunto de resultados en orden <strong>Ascendente (ASC)</strong> o <strong>Descendente (DESC)</strong>.</p>
        <div class="grid-2">
          <pre class="sql">SELECT emp_id, name, salary
FROM Employee
ORDER BY salary DESC;</pre>
          <table class="data-table">
            <thead><tr><th>emp_id</th><th>name</th><th>salary</th></tr></thead>
            <tbody>
              <tr><td>101</td><td>Ambadas</td><td>75000</td></tr>
              <tr><td>103</td><td>Anita</td><td>60000</td></tr>
              <tr><td>102</td><td>Sagar</td><td>45000</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="sec">
        <h3>5.2 Palabra Clave DISTINCT</h3>
        <p>Devuelve únicamente <strong>valores únicos</strong> (elimina duplicados del resultado).</p>
        <div class="grid-2">
          <pre class="sql">SELECT DISTINCT dept_id
FROM Employee;</pre>
          <div class="card card-blue">
            <div class="card-title">Transformación</div>
            <p>Entrada: <code>10, 20, 10, 30, 20</code> → Resultado único: <strong>10, 20, 30</strong></p>
          </div>
        </div>
      </div>

      <div class="sec">
        <h3>5.3 LIMIT / TOP (Limitar Registros)</h3>
        <p>Obtiene solo los primeros <strong>N</strong> registros del resultado (muy usado en paginación y rankings Top N).</p>
        <div class="code-wrap"><pre class="sql">-- MySQL / PostgreSQL:
SELECT * FROM Employee LIMIT 3;

-- SQL Server:
SELECT TOP 3 * FROM Employee;

-- Oracle (12c+):
SELECT * FROM Employee FETCH FIRST 3 ROWS ONLY;</pre></div>
      </div>

      <div class="takeaways">
        <h4>5.4 Puntos Clave</h4>
        <ul>
          <li><strong>ORDER BY</strong> ordena datos (ASC = menor a mayor, DESC = mayor a menor).</li>
          <li><strong>DISTINCT</strong> devuelve solo valores únicos.</li>
          <li><strong>LIMIT / TOP</strong> trae los primeros N registros.</li>
        </ul>
      </div>
    `
  },
  {
    id: 6,
    label: "Página 6/20",
    title: "6. Funciones Agregadas (Aggregate Functions)",
    keywords: "funciones agregadas count sum avg min max group by",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 6 / 20</span>
      </div>
      <h2 class="chapter-title">6. Funciones Agregadas</h2>

      <div class="sec">
        <h3>6.1 ¿Qué son?</h3>
        <p>Realizan cálculos sobre <strong>múltiples filas</strong> y devuelven un <strong>único resultado</strong>.</p>
        <div class="flow">
          <div class="flow-node blue">Múltiples Filas</div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">Función Agregada</div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">Resultado Único</div>
        </div>
      </div>

      <div class="sec">
        <h3>6.2 Funciones Agregadas Comunes</h3>
        <div class="flow">
          <div class="flow-node blue">COUNT()<br><small>Cuenta filas</small></div>
          <div class="flow-node green">SUM()<br><small>Suma total</small></div>
          <div class="flow-node amber">AVG()<br><small>Promedio</small></div>
          <div class="flow-node purple">MIN()<br><small>Mínimo</small></div>
          <div class="flow-node rose">MAX()<br><small>Máximo</small></div>
        </div>
      </div>

      <div class="sec">
        <h3>6.3 y 6.4 Ejemplo con Tabla Employee (Salarios: 75000, 45000, 60000, 40000)</h3>
        <table class="data-table">
          <thead><tr><th>Consulta</th><th>Resultado</th></tr></thead>
          <tbody>
            <tr><td><code>SELECT COUNT(*) FROM Employee;</code></td><td><strong>4</strong></td></tr>
            <tr><td><code>SELECT SUM(salary) FROM Employee;</code></td><td><strong>220000</strong></td></tr>
            <tr><td><code>SELECT AVG(salary) FROM Employee;</code></td><td><strong>55000</strong></td></tr>
            <tr><td><code>SELECT MIN(salary) FROM Employee;</code></td><td><strong>40000</strong></td></tr>
            <tr><td><code>SELECT MAX(salary) FROM Employee;</code></td><td><strong>75000</strong></td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>6.5 Agregados con GROUP BY</h3>
        <div class="grid-2">
          <pre class="sql">SELECT dept_id, COUNT(*), AVG(salary)
FROM Employee
GROUP BY dept_id;</pre>
          <table class="data-table">
            <thead><tr><th>dept_id</th><th>COUNT(*)</th><th>AVG(salary)</th></tr></thead>
            <tbody>
              <tr><td>10</td><td>2</td><td>67500</td></tr>
              <tr><td>20</td><td>2</td><td>42500</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="takeaways">
        <h4>6.6 Puntos Clave</h4>
        <ul>
          <li>Operan sobre varias filas devolviendo un solo valor resumen.</li>
          <li>Combínalas con <strong>GROUP BY</strong> para obtener métricas por grupo (ej. por departamento).</li>
        </ul>
      </div>
    `
  },
  {
    id: 7,
    label: "Página 7/20",
    title: "7. Cláusulas GROUP BY y HAVING",
    keywords: "group by having where orden ejecucion flujo agrupacion",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 7 / 20</span>
      </div>
      <h2 class="chapter-title">7. Cláusulas GROUP BY y HAVING</h2>

      <div class="sec grid-2">
        <div class="card card-blue">
          <div class="card-title">7.1 ¿Qué es GROUP BY?</div>
          <p>Agrupa filas que comparten el mismo valor en una o más columnas para aplicar funciones agregadas.</p>
        </div>
        <div class="card card-purple">
          <div class="card-title">7.3 ¿Qué es HAVING?</div>
          <p>Filtra el resultado <strong>después de agrupar</strong>. Trabaja con funciones agregadas (<code>SUM</code>, <code>COUNT</code>, <code>AVG</code>).</p>
        </div>
      </div>

      <div class="sec">
        <h3>7.4 Ejemplo — GROUP BY y HAVING</h3>
        <div class="grid-2">
          <pre class="sql">SELECT dept_id, SUM(salary)
FROM Employee
GROUP BY dept_id
HAVING SUM(salary) > 80000;</pre>
          <table class="data-table">
            <thead><tr><th>dept_id</th><th>SUM(salary)</th></tr></thead>
            <tbody>
              <tr><td>10</td><td>135000</td></tr>
              <tr><td>20</td><td>85000</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="sec">
        <h3>7.5 Comparación: WHERE vs GROUP BY vs HAVING</h3>
        <table class="data-table">
          <thead><tr><th>Cláusula</th><th>Se usa para</th><th>Cuándo se aplica</th></tr></thead>
          <tbody>
            <tr><td><strong>WHERE</strong></td><td>Filtrar filas individuales (antes de agrupar)</td><td>Antes de GROUP BY</td></tr>
            <tr><td><strong>GROUP BY</strong></td><td>Agrupar filas con el mismo valor</td><td>Después de WHERE</td></tr>
            <tr><td><strong>HAVING</strong></td><td>Filtrar grupos (usando agregados)</td><td>Después de GROUP BY</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec">
        <h3>7.6 Flujo de Ejecución (Diagrama)</h3>
        <div class="flow">
          <div class="flow-node blue">Tabla<br><small>(Employee)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node green">WHERE<br><small>(Filtra filas)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node amber">GROUP BY<br><small>(Agrupa filas)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node purple">HAVING<br><small>(Filtra grupos)</small></div>
          <span class="flow-arrow">→</span>
          <div class="flow-node rose">SELECT<br><small>(Resultado)</small></div>
        </div>
      </div>

      <div class="takeaways">
        <h4>7.7 Puntos Clave</h4>
        <ul>
          <li><strong>WHERE</strong> filtra filas antes de agrupar; <strong>HAVING</strong> filtra grupos después de agrupar.</li>
          <li>Recuerda siempre el orden lógico: <code>FROM → WHERE → GROUP BY → HAVING → SELECT</code>.</li>
        </ul>
      </div>
    `
  },
  {
    id: 8,
    label: "Página 8/20",
    title: "8. JOINS — INNER, LEFT, RIGHT, FULL y CROSS JOIN",
    keywords: "join inner left right full cross producto cartesiano tablas",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 8 / 20</span>
      </div>
      <h2 class="chapter-title">8. JOINS — INNER, LEFT, RIGHT, FULL y CROSS</h2>

      <div class="sec">
        <h3>8.1 ¿Qué es un JOIN?</h3>
        <p>Combina filas de dos o más tablas basándose en una columna relacionada entre ellas.</p>
      </div>

      <div class="sec">
        <h3>8.3 a 8.7 Tipos de JOIN con Ejemplos</h3>
        <table class="data-table">
          <thead><tr><th>Tipo de JOIN</th><th>Qué devuelve</th><th>Consulta Ejemplo</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>INNER JOIN</strong><br><small>(Datos comunes)</small></td>
              <td>Solo registros que coinciden en ambas tablas.</td>
              <td><code>SELECT e.name, d.dept_name FROM Employee e INNER JOIN Department d ON e.dept_id = d.dept_id;</code></td>
            </tr>
            <tr>
              <td><strong>LEFT JOIN</strong><br><small>(Todos izq.)</small></td>
              <td>Todos los registros de la tabla izquierda + coincidencias de la derecha (NULL si no hay).</td>
              <td><code>SELECT e.name, d.dept_name FROM Employee e LEFT JOIN Department d ON e.dept_id = d.dept_id;</code></td>
            </tr>
            <tr>
              <td><strong>RIGHT JOIN</strong><br><small>(Todos der.)</small></td>
              <td>Todos los registros de la tabla derecha + coincidencias de la izquierda.</td>
              <td><code>SELECT e.name, d.dept_name FROM Employee e RIGHT JOIN Department d ON e.dept_id = d.dept_id;</code></td>
            </tr>
            <tr>
              <td><strong>FULL JOIN</strong><br><small>(Todos los datos)</small></td>
              <td>Todos los registros de ambos lados, con NULL donde no haya coincidencia.</td>
              <td><code>SELECT e.name, d.dept_name FROM Employee e FULL JOIN Department d ON e.dept_id = d.dept_id;</code></td>
            </tr>
            <tr>
              <td><strong>CROSS JOIN</strong><br><small>(Combinaciones)</small></td>
              <td>Producto cartesiano: cada fila de A combinada con cada fila de B.</td>
              <td><code>SELECT e.name, d.dept_name FROM Employee e CROSS JOIN Department d;</code></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="takeaways">
        <h4>8.8 Puntos Clave</h4>
        <ul>
          <li><strong>INNER JOIN</strong> → Coincidencias exactas.</li>
          <li><strong>LEFT / RIGHT JOIN</strong> → Todo de un lado + coincidencias del otro.</li>
          <li><strong>FULL JOIN</strong> → Todos los registros de ambas tablas.</li>
          <li><strong>CROSS JOIN</strong> → Producto cartesiano (todas las combinaciones).</li>
        </ul>
      </div>
    `
  },
  {
    id: 9,
    label: "Página 9/20",
    title: "9. Operaciones de Conjuntos — UNION, UNION ALL, INTERSECT y MINUS",
    keywords: "union union all intersect minus except conjuntos duplicados",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 9 / 20</span>
      </div>
      <h2 class="chapter-title">9. Operaciones de Conjuntos</h2>

      <div class="sec">
        <h3>9.1 ¿Qué son?</h3>
        <p>Combinan o comparan los resultados de dos o más consultas <code>SELECT</code>. Ambas deben tener el <strong>mismo número de columnas y tipos de datos compatibles</strong>.</p>
      </div>

      <div class="sec grid-2">
        <div class="card card-blue">
          <div class="card-title">9.3 UNION (A ∪ B — Únicos)</div>
          <p>Combina resultados y <strong>elimina filas duplicadas</strong>.</p>
          <pre class="sql">SELECT col FROM t1
UNION
SELECT col FROM t2;</pre>
        </div>
        <div class="card card-amber">
          <div class="card-title">9.4 UNION ALL (A ∪ B — Todos)</div>
          <p>Combina resultados y <strong>mantiene todos los duplicados</strong> (más rápido).</p>
          <pre class="sql">SELECT col FROM t1
UNION ALL
SELECT col FROM t2;</pre>
        </div>
        <div class="card card-green">
          <div class="card-title">9.5 INTERSECT (A ∩ B)</div>
          <p>Devuelve solo los <strong>registros comunes</strong> en ambas consultas.</p>
          <pre class="sql">SELECT col FROM t1
INTERSECT
SELECT col FROM t2;</pre>
        </div>
        <div class="card card-purple">
          <div class="card-title">9.6 MINUS (Oracle) / EXCEPT (SQL Server)</div>
          <p>Registros de la primera consulta que <strong>no están en la segunda</strong> (A − B).</p>
          <pre class="sql">SELECT col FROM t1
EXCEPT -- o MINUS en Oracle
SELECT col FROM t2;</pre>
        </div>
      </div>

      <div class="sec">
        <h3>9.7 Ejemplo (T1: {101, 102, 103} y T2: {102, 103, 104})</h3>
        <table class="data-table">
          <thead><tr><th>Operación</th><th>Resultado (id)</th></tr></thead>
          <tbody>
            <tr><td><strong>UNION</strong></td><td>101, 102, 103, 104</td></tr>
            <tr><td><strong>UNION ALL</strong></td><td>101, 102, 103, 102, 103, 104</td></tr>
            <tr><td><strong>INTERSECT</strong></td><td>102, 103</td></tr>
            <tr><td><strong>MINUS / EXCEPT (T1 − T2)</strong></td><td>101</td></tr>
          </tbody>
        </table>
      </div>

      <div class="interview-box">
        <h4>🎯 Pregunta de Entrevista</h4>
        <p><strong>P: ¿Cuál es la diferencia entre UNION y UNION ALL?</strong><br>
        <strong>R:</strong> <code>UNION</code> elimina filas duplicadas (realiza ordenamiento/deduplicación), mientras que <code>UNION ALL</code> conserva todas las filas y suele ser más rápido.</p>
      </div>
    `
  },
  {
    id: 10,
    label: "Página 10/20",
    title: "10. Subconsultas (Subqueries) — Tipos y Casos de Uso",
    keywords: "subconsulta subquery escalar fila tabla correlacionada anidada",
    html: `
      <div class="page-header">
        <span class="page-kicker">Notas Completas de Estudio SQL</span>
        <span class="page-num-pill">Página 10 / 20</span>
      </div>
      <h2 class="chapter-title">10. Subconsultas — Tipos y Casos de Uso</h2>

      <div class="sec">
        <h3>10.1 ¿Qué es una Subconsulta?</h3>
        <p>Es una consulta <code>SELECT</code> anidada dentro de otra consulta (<code>SELECT</code>, <code>FROM</code>, <code>WHERE</code> o <code>HAVING</code>). La consulta interna se ejecuta primero (excepto en las correlacionadas).</p>
      </div>

      <div class="sec">
        <h3>10.2 Tipos de Subconsultas</h3>
        <table class="data-table">
          <thead><tr><th>Tipo</th><th>Descripción</th><th>Uso típico</th></tr></thead>
          <tbody>
            <tr><td><strong>Escalar (Single-Row)</strong></td><td>Devuelve un único valor (1 fila, 1 columna).</td><td>Con <code>=</code>, <code>&gt;</code>, <code>&lt;</code></td></tr>
            <tr><td><strong>Múltiples Filas</strong></td><td>Devuelve una lista de valores.</td><td>Con <code>IN</code>, <code>ANY</code>, <code>ALL</code></td></tr>
            <tr><td><strong>Tabla Derivada</strong></td><td>Devuelve una tabla temporal usada en <code>FROM</code>.</td><td>Agregaciones por etapas</td></tr>
            <tr><td><strong>Correlacionada</strong></td><td>Depende de la consulta externa; se ejecuta por cada fila externa.</td><td>Comparaciones por grupo (ej. <code>EXISTS</code>)</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec grid-2">
        <div>
          <h3>10.3 Ejemplo: Subconsulta Escalar</h3>
          <pre class="sql">-- Empleados que ganan más que el promedio
SELECT name, salary
FROM Employee
WHERE salary > (
  SELECT AVG(salary) FROM Employee
);</pre>
        </div>
        <div>
          <h3>10.4 Ejemplo: Subconsulta Correlacionada</h3>
          <pre class="sql">-- Empleados sobre el promedio de su depto
SELECT e.name, e.dept_id, e.salary
FROM Employee e
WHERE e.salary > (
  SELECT AVG(e2.salary)
  FROM Employee e2
  WHERE e2.dept_id = e.dept_id
);</pre>
        </div>
      </div>

      <div class="takeaways">
        <h4>10.5 Puntos Clave</h4>
        <ul>
          <li>Una subconsulta resuelve filtros dinámicos sin conocer el valor de antemano.</li>
          <li>Las subconsultas correlacionadas pueden ser costosas en tablas grandes: evalúa reescribirlas con <strong>JOIN</strong> o <strong>CTE</strong>.</li>
        </ul>
      </div>

      <div class="interview-box">
        <h4>🎯 Pregunta de Entrevista</h4>
        <p><strong>P: ¿En qué se diferencia una subconsulta normal de una correlacionada?</strong><br>
        <strong>R:</strong> La subconsulta normal es independiente y se ejecuta una sola vez; la correlacionada referencia columnas de la consulta externa y se evalúa fila por fila.</p>
      </div>
    `
  }
];

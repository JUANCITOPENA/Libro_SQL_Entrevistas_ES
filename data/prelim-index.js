// PÁGINA PRELIMINAR: ÍNDICE GENERAL / TABLA DE CONTENIDOS (No descuenta de las 100 páginas técnicas)
window.SQL_PRELIM_INDEX = {
  isPreliminary: true,
  label: "Índice General",
  html: `
    <div class="toc-page">
      <header class="toc-header">
        <div class="toc-kicker">TABLA DE CONTENIDOS · EDICIÓN ENCICLOPÉDICA</div>
        <h1 class="toc-title">ÍNDICE GENERAL</h1>
        <div class="toc-subtitle">SQL Server 360° <span>·</span> 10 volúmenes <span>·</span> 100 páginas</div>
      </header>

      <div class="toc-gold-rule" aria-hidden="true"></div>

      <section class="toc-grid" aria-label="Listado de los diez volúmenes">
        <article class="toc-card" data-goto-page="1" title="Ir al Volumen 01 (Página 1)">
          <div class="toc-card-head">
            <span class="toc-vol-num">VOLUMEN 01</span>
            <span class="toc-pages">Págs. 1–10</span>
          </div>
          <h2 class="toc-vol-title">Fundamentos, Historia y Visión 360°</h2>
          <ul class="toc-list">
            <li>Historia de las bases de datos y SQL Server.</li>
            <li>Codd, Chamberlin, Boyce, Venn y Boole.</li>
            <li>Álgebra relacional y lógica.</li>
            <li>Arquitectura y laboratorio VentasAnalitica360.</li>
          </ul>
        </article>

        <article class="toc-card" data-goto-page="11" title="Ir al Volumen 02 (Página 11)">
          <div class="toc-card-head">
            <span class="toc-vol-num">VOLUMEN 02</span>
            <span class="toc-pages">Págs. 11–20</span>
          </div>
          <h2 class="toc-vol-title">Modelado de Datos y Normalización</h2>
          <ul class="toc-list">
            <li>Modelado conceptual, lógico y físico.</li>
            <li>Claves primarias y foráneas.</li>
            <li>Normalización 1FN–5FN.</li>
            <li>Modelo estrella, copo de nieve y SCD.</li>
          </ul>
        </article>

        <article class="toc-card" data-goto-page="21" title="Ir al Volumen 03 (Página 21)">
          <div class="toc-card-head">
            <span class="toc-vol-num">VOLUMEN 03</span>
            <span class="toc-pages">Págs. 21–30</span>
          </div>
          <h2 class="toc-vol-title">Instalación, Redes y Seguridad</h2>
          <ul class="toc-list">
            <li>SQL Express y SSMS.</li>
            <li>Configuración de red y puertos.</li>
            <li>Logins, usuarios y roles.</li>
            <li>Cifrado, RLS y protección contra SQL Injection.</li>
          </ul>
        </article>

        <article class="toc-card" data-goto-page="31" title="Ir al Volumen 04 (Página 31)">
          <div class="toc-card-head">
            <span class="toc-vol-num">VOLUMEN 04</span>
            <span class="toc-pages">Págs. 31–40</span>
          </div>
          <h2 class="toc-vol-title">Transacciones y Concurrencia</h2>
          <ul class="toc-list">
            <li>Propiedades ACID.</li>
            <li>WAL y Checkpoints.</li>
            <li>Aislamiento y control de concurrencia.</li>
            <li>Locks, escalamiento y Deadlocks.</li>
          </ul>
        </article>

        <article class="toc-card" data-goto-page="41" title="Ir al Volumen 05 (Página 41)">
          <div class="toc-card-head">
            <span class="toc-vol-num">VOLUMEN 05</span>
            <span class="toc-pages">Págs. 41–50</span>
          </div>
          <h2 class="toc-vol-title">Tipos de Datos y CRUD Maestro</h2>
          <ul class="toc-list">
            <li>Tipos de datos y Constraints.</li>
            <li>DDL y operaciones CRUD.</li>
            <li>INSERT, SELECT, UPDATE, DELETE y MERGE.</li>
          </ul>
        </article>

        <article class="toc-card" data-goto-page="51" title="Ir al Volumen 06 (Página 51)">
          <div class="toc-card-head">
            <span class="toc-vol-num">VOLUMEN 06</span>
            <span class="toc-pages">Págs. 51–60</span>
          </div>
          <h2 class="toc-vol-title">Agregaciones y JOINs 360°</h2>
          <ul class="toc-list">
            <li>GROUP BY y HAVING.</li>
            <li>ROLLUP, CUBE y GROUPING SETS.</li>
            <li>INNER, LEFT, RIGHT, FULL, CROSS y SELF JOIN.</li>
            <li>UNION, INTERSECT y EXCEPT.</li>
          </ul>
        </article>

        <article class="toc-card" data-goto-page="61" title="Ir al Volumen 07 (Página 61)">
          <div class="toc-card-head">
            <span class="toc-vol-num">VOLUMEN 07</span>
            <span class="toc-pages">Págs. 61–70</span>
          </div>
          <h2 class="toc-vol-title">Consultas y Programación Avanzada</h2>
          <ul class="toc-list">
            <li>Subconsultas y consultas correlacionadas.</li>
            <li>EXISTS vs IN.</li>
            <li>CTE y CTE recursivas.</li>
            <li>Window Functions, Ranking, LAG, LEAD y PIVOT.</li>
          </ul>
        </article>

        <article class="toc-card" data-goto-page="71" title="Ir al Volumen 08 (Página 71)">
          <div class="toc-card-head">
            <span class="toc-vol-num">VOLUMEN 08</span>
            <span class="toc-pages">Págs. 71–80</span>
          </div>
          <h2 class="toc-vol-title">Objetos Programables</h2>
          <ul class="toc-list">
            <li>Vistas simples e indexadas.</li>
            <li>Stored Procedures.</li>
            <li>Tablas temporales y variables de tabla.</li>
            <li>UDF, TVF, APPLY y Triggers.</li>
          </ul>
        </article>

        <article class="toc-card" data-goto-page="81" title="Ir al Volumen 09 (Página 81)">
          <div class="toc-card-head">
            <span class="toc-vol-num">VOLUMEN 09</span>
            <span class="toc-pages">Págs. 81–90</span>
          </div>
          <h2 class="toc-vol-title">Motor SQL y Optimización</h2>
          <ul class="toc-list">
            <li>Arquitectura interna y páginas de 8 KB.</li>
            <li>Índices Clustered y Non-Clustered; árboles B+Tree.</li>
            <li>Nested Loops, Merge y Hash Join.</li>
            <li>SARGability, planes de ejecución y Query Store.</li>
          </ul>
        </article>

        <article class="toc-card" data-goto-page="91" title="Ir al Volumen 10 (Página 91)">
          <div class="toc-card-head">
            <span class="toc-vol-num">VOLUMEN 10</span>
            <span class="toc-pages">Págs. 91–100</span>
          </div>
          <h2 class="toc-vol-title">Administración DBA y Entrevistas</h2>
          <ul class="toc-list">
            <li>Backups y recuperación Point-in-Time; DBCC.</li>
            <li>DMVs y SQL Server Agent.</li>
            <li>25 preguntas y respuestas de entrevistas.</li>
            <li>10 retos prácticos finales.</li>
          </ul>
        </article>
      </section>

      <aside class="toc-lab-box" aria-label="Laboratorio transversal VentasAnalitica360">
        <div class="toc-lab-top">
          <span class="toc-lab-badge">LABORATORIO TRANSVERSAL</span>
          <strong class="toc-lab-name">VentasAnalitica360</strong>
          <span class="toc-lab-period">Datos 2024–2026</span>
        </div>
        <div class="toc-lab-metrics">
          <span><strong>2,000</strong> clientes</span>
          <span><strong>50</strong> productos</span>
          <span><strong>20</strong> vendedores</span>
          <span><strong>5,200</strong> ventas</span>
        </div>
        <div class="toc-lab-resources">
          <span>💻 Script T-SQL oficial</span>
          <span>🗺️ Diagrama ERD</span>
          <span>📦 Recursos del laboratorio en GitHub</span>
        </div>
      </aside>

      <footer class="toc-footer">
        <span>SQL Server 360° — Ingeniería, Arquitectura, DBA y Entrevistas</span>
        <span class="toc-footer-links">
          <a href="#portada" data-goto="cover">↖ Portada</a>
          <span>·</span>
          <a href="#final" data-goto="back">Contraportada ↘</a>
        </span>
      </footer>
    </div>
  `
};

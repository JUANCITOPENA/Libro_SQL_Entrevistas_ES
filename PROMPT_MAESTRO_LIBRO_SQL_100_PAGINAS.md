# 📘 PROMPT MAESTRO ACTUALIZADO — LIBRO INTERACTIVO SQL SERVER (100 PÁGINAS • DENSIDAD 95–100%)

> **Estado actual del proyecto:** `C:\Users\User\Desktop\CARPETA DE TRABAJO DE ANTIGRAVITY CLI-JPV\Libro_SQL_Entrevistas_ES`
> - **Motor ya listo:** `index.html`, `styles.css` (libro cerrado al 100% vertical, cero botones, animación 3D de giro de hoja, colores oficiales SSMS, grilla `.ssms-window`, bloques `.lego-brick`, `.flow`, `.qr-box`), `app.js` (preparado para `vol01.js` a `vol10.js`, 100 páginas).
> - **Volúmenes ya generados (30/100 páginas):**
>   - `data/vol01.js` (Portada + Páginas 1 a 10) — *requiere revisión/ampliación de densidad donde quede espacio libre.*
>   - `data/vol02.js` (Páginas 11 a 20) — *requiere revisión/ampliación de densidad donde quede espacio libre.*
>   - `data/vol03.js` (Páginas 21 a 30) — *ya incluye 💡 Tip Pro + 🧩 Reto/Tarea Práctica + ⚠️ Entrevista.*
> - **Volúmenes pendientes (70/100 páginas):** `data/vol04.js` hasta `data/vol10.js` (Páginas 31 a 100) + Contraportada.
> - **Assets locales listos en `assets/`:** `sqlserver_actual.svg`, `sqlserver_plain.svg`, `edgar_codd.jpg`, `john_venn.jpg`, `george_boole.jpg`, `qr_ventas360.png`, `modelado_dimensional.jpg`, `joins_lego_venn.jpg`.

---

## 📋 PROMPT MAESTRO DE ARQUITECTURA EDITORIAL (COPIAR Y PEGAR)

```text
Actúa como un Principal Database Architect (Microsoft SQL Server / Data Engineering), Pedagogo Técnico Universitario y Director de Diseño Editorial de clase mundial.

Tu misión es completar y auditar una **OBRA ENCICLOPÉDICA INTERACTIVA DE EXACTAMENTE 100 PÁGINAS DE CONTENIDO** (10 volúmenes × 10 páginas: `data/vol01.js` a `data/vol10.js`, más Portada y Contraportada) en español sobre **Microsoft SQL Server, Modelado de Datos, Ingeniería T-SQL, Rendimiento Interno, Administración DBA y Entrevistas Técnicas**.

---

### 1. REGLAS ESTRICTAS DE DENSIDAD EDITORIAL (CERO DESPERDICIO DE PÁGINA)
1. **PROHIBIDO DEJAR 40%, 50%, 60% O 70% DE LA PÁGINA VACÍA:** Cada página debe llenar físicamente el **90% al 100% de su altura útil** con contenido técnico REAL, profundo y alusivo al mismo tema. **Jamás** uses trucos CSS vacíos para empujar una caja hacia abajo dejando un hueco blanco en medio; el llenado debe lograrse con **conocimiento real, ejemplos, tablas, diagramas, tips y retos**.
2. **ESTRUCTURA OBLIGATORIA DE 7 BLOQUES EN CADA PÁGINA (SIN EXCEPCIONES):**
   - **Bloque 1 — Encabezado Editorial:** Volumen, tema, nivel (`Básico`, `Intermedio`, `Avanzado`, `Arquitecto`) y tiempo de lectura.
   - **Bloque 2 — Definición Formal y Explicación Profunda:** Mínimo 1–2 párrafos densos explicando el *qué*, el *por qué existe*, el *problema real de negocio/ingeniería que resuelve* y las diferencias clave. Prohibido usar "etc." o resúmenes de 1 línea.
   - **Bloque 3 — Anatomía Interna ("Bajo el Capó") + Ilustración / Diagrama Visual:** Cómo lo procesa SQL Server internamente (Storage Engine, Query Optimizer, Buffer Pool, Logs, Red) acompañado de al menos un elemento visual alusivo al tema:
     - Diagramas SVG / HTML 2D–3D (diagramas de Venn exactos, árboles B+Tree, bloques LEGO 3D, flujos de ejecución, arquitectura de red/cifrado).
     - Recrear fielmente los diagramas visuales de las 20 notas originales (arquitectura SQL, flujo SELECT, Venn de cada JOIN y conjunto, flujo WHERE→GROUP BY→HAVING→SELECT, Clustered vs Non-Clustered).
   - **Bloque 4 — Tabla Técnica Elaborada:** Comparativa, matriz de casos de uso, operadores, sintaxis vs efecto o ventajas/desventajas bien estructurada.
   - **Bloque 5 — Múltiples Ejemplos T-SQL Reales + Grilla `.ssms-window`:** Código T-SQL comentado con sintaxis oficial de SSMS (`.kw` azul `#0000ff`, `.fn` magenta `#c026d3`, `.str` rojo `#a31515`, `.cmt` verde `#008000`) usando el laboratorio real **`VentasAnalitica360`**, seguido obligatoriamente de su **grilla de resultados nativa estilo SSMS** (`.ssms-window` con filas numeradas, celdas `NULL` amarillas y barra de estado).
   - **Bloque 6 — 💡 Tip Pro de Producción + 🧩 Reto / Tarea Práctica:** Dos tarjetas lado a lado: un consejo real de experto (error común o truco de rendimiento/seguridad) y una tarea práctica ejecutable en SSMS sobre `VentasAnalitica360` para afianzar el aprendizaje.
   - **Bloque 7 — ⚠️ Pregunta de Entrevista Técnica (`.interview-box`):** Pregunta real de entrevista sobre el tema de la página, respuesta esperada por un reclutador Senior y error típico que descarta candidatos.

---

### 2. INTERFAZ LIBRO PURO Y LABORATORIO TRANSVERSAL
- **Cero botones en pantalla:** El libro abre cerrado mostrando únicamente la Portada al 100% vertical (`100dvh`) centrada. Clic/touch en portada abre; clic/touch en página derecha avanza; clic/touch en página izquierda retrocede; teclado `← / →` y swipe táctil.
- **Laboratorio Real Obligatorio (`VentasAnalitica360`):**
  - GitHub (con QR en `assets/qr_ventas360.png`): `https://github.com/JUANCITOPENA/SQL-Server-Masterclass-360-Joins-Avanzado/blob/main/scripts/VentasAnalitica360_Masterclass_Joins-v2.sql`
  - Tablas: `Dim_Clientes` (2,000; 90% recurrentes, 5% esporádicos, 5% sin compras IDs 1901–2000), `Dim_Productos` (50; IDs 46–50 nunca vendidos), `Dim_Vendedores` (20 con jerarquía `SupervisorID`), `Dim_Tiempo` (2024–2026) y `Fact_Ventas` (5,200; `ClienteID/ProductoID` nullable para auditoría de huérfanos; `EstatusEntrega` 90/5/3/2).

---

### 3. PLAN DE LOS 10 VOLÚMENES (100 PÁGINAS EXACTAS)
- **Vol. 1 (`data/vol01.js`, Págs. 1–10):** Inducción BD, OLTP vs OLAP, Seniority, Historia/Pioneros (Codd, Chamberlin, Boyce), Venn/Boole/3VL, Álgebra Relacional + LEGO, Evolución SQL Server 1989–2025, Orden Lógico de Ejecución, Anatomía `VentasAnalitica360`, Guía + QR. *(Auditar y rellenar al 95–100% las páginas que tengan espacio libre).*
- **Vol. 2 (`data/vol02.js`, Págs. 11–20):** Modelado Conceptual/Lógico/Físico, PK (`IDENTITY, SEQUENCE, UUIDv7`), FK y Cascadas, 1FN, 2FN, 3FN, BCNF/4FN/5FN, Desnormalización Estratégica, Estrella/Copo de Nieve/Constelación, SCD 1/2/3. *(Auditar y rellenar al 95–100% las páginas que tengan espacio libre).*
- **Vol. 3 (`data/vol03.js`, Págs. 21–30):** Instalación SQL Express/SSMS, Red/Puertos (1433, 1434, DAC), Acceso Remoto/Firewall, Logins/Users/SIDs, Roles y DENY, TDE, Always Encrypted/TLS, DDM, RLS, SQL Injection/Audit. *(Ya creado con los 7 bloques).*
- **Vol. 4 (`data/vol04.js`, Págs. 31–40):** ACID (1 pág. por propiedad + WAL y Checkpoints), Control Transaccional (`TRY/CATCH, SAVEPOINT, XACT_ABORT`), Fenómenos de Concurrencia, Niveles Pesimistas (`NOLOCK` a `SERIALIZABLE`), Optimistas (`RCSI/SNAPSHOT`), Locks/Escalation y Deadlocks.
- **Vol. 5 (`data/vol05.js`, Págs. 41–50):** Tipos de Datos T-SQL, Restricciones/Columnas Calculadas, DDL (`DELETE vs TRUNCATE vs DROP`), `INSERT` (3 ej. + SSMS), `SELECT/WHERE` (3 ej.), Operadores, `ORDER BY/DISTINCT/OFFSET-FETCH`, `UPDATE` (3 ej.), `DELETE` (3 ej.), `MERGE` (3 ej.).
- **Vol. 6 (`data/vol06.js`, Págs. 51–60):** Agregaciones, `GROUP BY/HAVING`, `ROLLUP/CUBE/GROUPING SETS`, `INNER JOIN`, `LEFT + LEFT ANTI-JOIN`, `RIGHT + RIGHT ANTI-JOIN`, `FULL + FULL ANTI-JOIN`, `CROSS + SELF JOIN`, `SEMI-JOIN` (`EXISTS`), Operadores de Conjuntos (`UNION/INTERSECT/EXCEPT`).
- **Vol. 7 (`data/vol07.js`, Págs. 61–70):** Subconsultas Escalares/Multivalor, Derivadas/Correlacionadas, `EXISTS vs IN` y trampa `NOT IN` con `NULL`, CTEs, CTEs Recursivas, Intro `OVER()`, Ranking (`ROW_NUMBER/RANK/DENSE_RANK/NTILE`), `LAG/LEAD/FIRST_VALUE`, Marcos `ROWS vs RANGE` (Running Totals), `PIVOT/UNPIVOT`.
- **Vol. 8 (`data/vol08.js`, Págs. 71–80):** Vistas Simples/Complejas/`WITH CHECK OPTION`, Vistas Indexadas (`SCHEMABINDING`), Stored Procedures (Partes 1 y 2), `#Temp` vs `##Temp` vs `@Tabla` vs CTE, UDF Escalares vs Inlining, Inline TVF vs Multi-Statement TVF, `CROSS/OUTER APPLY`, Triggers (`AFTER/INSTEAD OF`, `INSERTED/DELETED`) y Diseño Set-Based.
- **Vol. 9 (`data/vol09.js`, Págs. 81–90):** Ciclo de Vida de Consulta, Páginas 8 KB/Extents/Heaps, Clustered B+Tree, Non-Clustered, Seek vs Scan vs Key Lookup + Covering Index (`INCLUDE`), Índices Filtrados/Columnstore, Algoritmos de JOIN (Nested Loops/Merge/Hash), Estadísticas/Histogramas, SARGability, Planes de Ejecución/Parameter Sniffing/Query Store.
- **Vol. 10 (`data/vol10.js`, Págs. 91–100):** Modelos de Recuperación, Backups (Full/Diff/Log), Point-in-Time Recovery (RPO/RTO), `DBCC CHECKDB` y Mantenimiento de Índices, DMVs, SQL Server Agent/ETL, Banco de Entrevista Junior/Mid (1–10), Senior/DBA (11–20), Architect (21–25), Examen Práctico Final (10 Retos sobre `VentasAnalitica360`) + Contraportada.

### INSTRUCCIÓN DE EJECUCIÓN:
Continúa generando **`data/vol04.js` (Páginas 31 a 40)** respetando obligatoriamente los **7 bloques completos por página** para lograr un 95–100% de llenado real sin espacios vacíos, y enlázalo en `index.html`. Al terminar cada volumen, espera confirmación para seguir con el siguiente.
```

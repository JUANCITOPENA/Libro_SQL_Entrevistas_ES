# 🎨 CATÁLOGO MAESTRO Y PLAN DE TIEMPOS — COLECCIÓN DE ARTE (30 IMÁGENES)
**Proyecto:** `Libro_SQL_Entrevistas_ES` — *Masterclass 360° de JOINS y SQL Avanzado en SQL Server (Edición Enterprise)*  
**Autor:** Ing. Juancito Peña Vizcaíno  
**Laboratorio:** `VentasAnalitica360`  
**Carpeta Raíz:** `coleccion_arte_30/`  
**Progreso Real Medido:** **18 / 30 imágenes generadas y convertidas a `.webp` HD** (~35–40 seg/imagen)  
**Bloques Completados:** `01–06` (Arquitectura + Modelo Estrella al 100%), `07–15` (JOINs al 100%), `18–20` (Window Functions, PIVOT, ROLLUP).  
**Pendientes (12 imágenes en bloques de 4):** `16–17, 21–22` (Bloque C) | `23–26` (Bloque D) | `27–30` (Bloque E).

---

## ⏱️ Medición y Estimación de Tiempos de Producción

| Fase / Lote | Imágenes Incluidas | Cantidad | Estrategia de Ejecución | Tiempo Estimado |
| :--- | :--- | :---: | :--- | :---: |
| **Piloto (Calibración)** | `04` (Modelo Estrella 5 tablas) | 1 | 1 llamada `image-generator` + conversión `.webp` | **~30–45 seg** |
| **Lote 1 — Prioritario** | `04, 07–15, 18–20` | 13 | Tandas paralelas de 3–4 imágenes + revisión | **~4–6 min** |
| **Lote 2 — Arquitectura y SQL** | `01–03, 05–06, 16–17, 21` | 8 | Tandas paralelas de 4 imágenes + revisión | **~3–4 min** |
| **Lote 3 — Rendimiento y Especiales** | `22–30` | 9 | Tandas paralelas de 3 imágenes + revisión | **~3–4 min** |
| **Integración al Libro HTML** | Inserción + Doble Página + `.webp` | 30 | Script batch + validación 0 px scroll | **~2–3 min** |
| **TOTAL PROYECTO COMPLETO** | **01 a 30** | **30** | **Producción escalonada verificada** | **~12–17 min** |

---

## 📋 Inventario Enumerado de las 30 Ilustraciones

### `01_Arquitectura_Datos/`
1. `imagen_01_anatomia_base_datos.webp` — **Anatomía de una base de datos relacional** (3D isométrico, 16:9) — *Lote 2*
2. `imagen_02_arquitectura_sql_server.webp` — **Arquitectura interna de SQL Server** (Infografía 3D corte transversal, 16:9) — *Lote 2*
3. `imagen_03_modelos_datos.webp` — **Modelo relacional frente a modelo dimensional** (Comparación 2D/3D 2 paneles, 16:9) — *Lote 2*

### `02_Modelo_VentasAnalitica360/`
4. `imagen_04_modelo_estrella_ventas.webp` — **Modelo estrella completo de cinco tablas** (2D con profundidad 3D, 16:9) — **★ Lote 1 (Prioritario)**
5. `imagen_05_tabla_hechos.webp` — **Anatomía tridimensional de una tabla de hechos** (3D explotado, 16:9) — *Lote 2*
6. `imagen_06_self_join_jerarquia.webp` — **Jerarquía de vendedores mediante SELF JOIN** (Organigrama 3D isométrico, 16:9) — *Lote 2*

### `03_JOINS/`
7. `imagen_07_inner_join.webp` — **INNER JOIN: la intersección** (Diagrama 2D, 16:9) — **★ Lote 1**
8. `imagen_08_left_join.webp` — **LEFT JOIN: conservar el conjunto izquierdo** (Diagrama 2D, 16:9) — **★ Lote 1**
9. `imagen_09_right_join.webp` — **RIGHT JOIN: conservar el conjunto derecho** (Diagrama 2D, 16:9) — **★ Lote 1**
10. `imagen_10_full_outer_join.webp` — **FULL OUTER JOIN: unión completa** (Diagrama 2D, 16:9) — **★ Lote 1**
11. `imagen_11_left_anti_join.webp` — **LEFT ANTI JOIN: encontrar lo que falta** (Infografía 2D, 4:5) — **★ Lote 1**
12. `imagen_12_right_anti_join.webp` — **RIGHT ANTI JOIN: productos sin ventas** (Infografía 2D, 4:5) — **★ Lote 1**
13. `imagen_13_full_anti_join.webp` — **FULL ANTI JOIN: diferencias simétricas** (Infografía 2D, 4:5) — **★ Lote 1**
14. `imagen_14_cross_join.webp` — **CROSS JOIN: producto cartesiano** (Matriz 2D, 16:9) — **★ Lote 1**
15. `imagen_15_mapa_comparativo_joins.webp` — **Mapa comparativo de los nueve patrones JOIN** (Gran infografía 2D, 3:4) — **★ Lote 1**

### `04_SQL_Avanzado/`
16. `imagen_16_anatomia_consulta_sql.webp` — **Anatomía de una consulta JOIN** (Infografía 2D, 16:9) — *Lote 2*
17. `imagen_17_cte.webp` — **CTE: estructura de una consulta modular** (Diagrama de flujo 2D, 16:9) — *Lote 2*
18. `imagen_18_window_functions.webp` — **WINDOW FUNCTIONS: funciones de ventana** (Infografía 2D con tabla, 16:9) — **★ Lote 1**
19. `imagen_19_pivot.webp` — **PIVOT: transformación de filas en columnas** (Infografía 2D antes/después, 16:9) — **★ Lote 1**
20. `imagen_20_rollup.webp` — **Totales horizontales y verticales con ROLLUP** (Infografía financiera 2D, 16:9) — **★ Lote 1**
21. `imagen_21_vista_maestra.webp` — **Vista maestra de producción (`vw_ReporteImpacto360`)** (Dashboard 3D + flujo, 16:9) — *Lote 2*

### `05_Rendimiento_y_Analisis/`
22. `imagen_22_flujo_ejecucion.webp` — **Flujo de ejecución de una consulta SQL** (Infografía 3D, 16:9) — *Lote 3*
23. `imagen_23_indices.webp` — **Índices y búsqueda de datos (Table Scan vs Index Seek)** (Comparación 3D, 16:9) — *Lote 3*
24. `imagen_24_dashboard_ventas.webp` — **Dashboard ejecutivo VentasAnalitica360** (Dashboard 2D, 16:9) — *Lote 3*
25. `imagen_25_ciclo_analisis.webp` — **Ciclo completo de un análisis de datos** (Infografía 3D circular, 16:9) — *Lote 3*

### `06_Infografias_Especiales/`
26. `imagen_26_trazabilidad_dato.webp` — **Evolución de un dato desde su origen hasta el informe** (3D flujo, 16:9) — *Lote 3*
27. `imagen_27_join_correcto_incorrecto.webp` — **JOIN incorrecto frente a JOIN correcto** (Comparación 2D, 16:9) — *Lote 3*
28. `imagen_28_cardinalidad.webp` — **Cardinalidad de relaciones (1:1, 1:N, N:M)** (Diagrama 2D, 16:9) — *Lote 3*
29. `imagen_29_null_cero_vacio.webp` — **NULL frente a cero (`0`) y cadena vacía (`''`)** (Infografía comparativa 2D, 4:5) — *Lote 3*
30. `imagen_30_ecosistema_sql_server.webp` — **El ecosistema profesional SQL Server** (Ilustración panorámica 3D, 16:9) — *Lote 3*

---

## 🛡️ Reglas Técnicas Críticas Verificadas
1. **Modelo estrella exacto:** 5 tablas (`FACT_VENTAS` + `DIM_CLIENTES`, `DIM_PRODUCTOS`, `DIM_VENDEDORES`, `DIM_TIEMPO`). Nunca una sexta tabla.
2. **Ventas sin cliente (`ClienteID = NULL`):** 25 ventas sin cliente asignado (no son FKs inválidas).
3. **FULL ANTI JOIN:** 50 clientes sin actividad comercial + 25 ventas sin cliente asignado.
4. **Identidad visual uniforme:** Paleta `#101B35`, `#075EAB`, `#1689E8`, `#35C6E8`, `#F4C542`, `#16A879`, `#E55353`, `#8054D9`.

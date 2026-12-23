<div align="center">

<img src="assets/portada_sql_server_360.png" alt="Portada SQL Server 360° — Ingeniería y Arquitectura" width="340" />

# 📘 SQL Server 360° — Obra Enciclopédica Interactiva (100 Páginas)

**Guía Maestra Interactiva de SQL Server, Arquitectura de Datos, Optimización y Entrevistas Técnicas en Español**

[![Live Demo](https://img.shields.io/badge/Vercel-Live%20Demo-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://libro-sql-entrevistas-es.vercel.app)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-360%C2%B0-CC2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)](#)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![Offline Ready](https://img.shields.io/badge/100%25-Offline%20Ready-10B981?style=for-the-badge)](#)

</div>

---

## ✨ ¿Qué es SQL Server 360°?

**SQL Server 360°** es un **libro digital interactivo de 102 hojas** (`Portada` + `100 páginas de contenido técnico` + `Contraportada`) diseñado con una experiencia de lectura inmersiva de libro físico, directamente en el navegador y **sin dependencias externas**.

Pensado para **Analistas de Datos, Ingenieros de Datos, DBAs, Desarrolladores Backend y candidatos a entrevistas técnicas**, combina teoría profunda, arquitectura interna del motor, diagramas visuales y código T-SQL listo para producción basado en el caso real **`VentasAnalitica360`**.

---

## 🎯 Características Principales

- 📖 **Experiencia Real de Libro Físico (`100dvh`):** Inicia cerrado en la Portada y concluye en la Contraportada, sin barras ni botones invasivos en pantalla y con **cero scroll** vertical u horizontal.
- 🖱️ **Navegación Fluida Multidispositivo:** Avanza o retrocede haciendo clic/toque en la página derecha o izquierda, usando las flechas del teclado (`←` / `→`) o deslizando (*swipe* táctil).
- 💻 **Sintaxis Oficial de SSMS + Grillas de Resultados:** Resaltador automático de código T-SQL con la paleta oficial de **SQL Server Management Studio (SSMS)** y ventanas de resultados simuladas (`.ssms-window`).
- 🧩 **Arquitectura Modular de 10 Volúmenes:** Contenido organizado limpiamente en `data/vol01.js` hasta `data/vol10.js`, con ilustraciones locales, diagrama ERD en SVG y código QR de recursos.
- ⚡ **Ultra Ligero y 100% Offline-Ready:** Cero frameworks pesados, cero build steps; abre `index.html` o despliega en cualquier hosting estático en segundos.

---

## 📚 Temario Completo (10 Volúmenes • 100 Páginas)

| Volumen | Archivo | Páginas | Contenido Principal |
| :--- | :--- | :---: | :--- |
| **Vol. 01** | `data/vol01.js` | Portada + 1–10 | Fundamentos relacionales, historia (Codd, Venn, Boole), diagrama ERD SVG de `VentasAnalitica360` y QR. |
| **Vol. 02** | `data/vol02.js` | 11–20 | Modelado de datos, PK/FK, Normalización (1FN–5FN), Esquemas Estrella, Copo de Nieve, Constelación y SCD 1–3. |
| **Vol. 03** | `data/vol03.js` | 21–30 | Instalación SQL Express/SSMS, Red/Puertos, Logins/Roles, TDE, Always Encrypted, DDM, RLS y prevención de SQL Injection. |
| **Vol. 04** | `data/vol04.js` | 31–40 | Transacciones ACID, Write-Ahead Logging (WAL), Checkpoints, Concurrencia, Niveles de Aislamiento, Locks y Deadlocks. |
| **Vol. 05** | `data/vol05.js` | 41–50 | Tipos de datos óptimos, Constraints, DDL y CRUD Maestro (`INSERT`, `UPDATE`, `DELETE`, `MERGE`) con 3 ejemplos por comando. |
| **Vol. 06** | `data/vol06.js` | 51–60 | Agregaciones avanzadas, `GROUP BY`, `ROLLUP`, `CUBE`, Masterclass de `JOINs` 360° y Operadores de Conjuntos. |
| **Vol. 07** | `data/vol07.js` | 61–70 | Subconsultas correlacionadas, `EXISTS` vs `IN`, CTEs Recursivas, Window Functions (`ROW_NUMBER`, `RANK`, `LAG/LEAD`) y `PIVOT`. |
| **Vol. 08** | `data/vol08.js` | 71–80 | Vistas Indexadas, Stored Procedures, Tablas Temporales vs Variables de Tabla, UDF/Inline TVF, `CROSS/OUTER APPLY` y Triggers. |
| **Vol. 09** | `data/vol09.js` | 81–90 | Internals del Motor SQL, Páginas de 8 KB, Índices B+Tree, Covering Index, Columnstore, Nested/Merge/Hash Joins, SARGability y Query Store. |
| **Vol. 10** | `data/vol10.js` | 91–100 + Contraportada | Backups & Point-in-Time Recovery, `DBCC`, DMVs, SQL Server Agent, **25 Preguntas & Respuestas de Entrevista** y **10 Retos Prácticos**. |

---

## 🗂️ Estructura del Proyecto

```text
Libro_SQL_Entrevistas_ES/
├── index.html                  # Punto de entrada principal del libro interactivo
├── styles.css                  # Estilos editoriales, efecto flip 3D y tema SSMS
├── app.js                      # Motor de paginación, gestos táctiles, teclado y resaltado T-SQL
├── data/
│   ├── vol01.js                # Portada + Págs. 1–10
│   ├── vol02.js ... vol09.js   # Págs. 11–90
│   └── vol10.js                # Págs. 91–100 + Contraportada
├── assets/                     # Ilustraciones, retratos de pioneros, ERD, QR y foto del autor
└── scripts/
    └── VentasAnalitica360_Masterclass_Joins-v2.sql  # Script oficial de SQL Server (BD Laboratorio)
```

---

## 🚀 Cómo Ejecutarlo Localmente

1. Clona el repositorio:
   ```bash
   git clone https://github.com/JUANCITOPENA/Libro_SQL_Entrevistas_ES.git
   cd Libro_SQL_Entrevistas_ES
   ```
2. Abre `index.html` directamente en tu navegador favorito, o levanta un servidor local rápido:
   ```bash
   npx serve .
   ```

---

## 👨‍💻 Autor

**Ing. Juancito Peña Vizcaíno** — *Arquitecto Digital, Especialista en Datos, BI, SQL Server & IA*

- 🌐 GitHub: [@JUANCITOPENA](https://github.com/JUANCITOPENA)

---

<div align="center">
  <sub>Hecho con pasión por la ingeniería de datos y la excelencia técnica • SQL Server 360°</sub>
</div>

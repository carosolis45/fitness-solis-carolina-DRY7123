# Fitness Tracker - Solis Carolina (Semana 8)

**Enlace al repositorio:** [https://github.com/carosolis45/fitness-solis-carolina-dry7123](https://github.com/carosolis45/fitness-solis-carolina-dry7123)

Este es un proyecto desarrollado para la asignatura **Frontend II** (Sigla: DRY7123), correspondiente a la Sumativa de la Semana 8.

## Descripción
Aplicación para el seguimiento de entrenamientos que permite listar los entrenamientos disponibles y ver sus detalles (ejercicios, repeticiones y calorías quemadas). El proyecto integra **API REST Mock** (con MSW) para el listado y **API GraphQL Mock** (con MSW) para los detalles. Incluye **pruebas unitarias** (Jest + React Testing Library) con **96% de cobertura**, **pruebas E2E** (Cypress) y **linting** (ESLint).

## Funcionalidades
* **API REST Mock (MSW):** Listado de entrenamientos con título, duración y categoría.
* **API GraphQL Mock (MSW):** Detalles de cada entrenamiento (ejercicios, repeticiones, calorías).
* **React Router:** Navegación entre el listado y el detalle.
* **Pruebas unitarias:** 8 pruebas que cubren el 96% de Stmts, Funcs y Lines.
* **Pruebas E2E:** 4 pruebas con Cypress que simulan acciones reales del usuario.
* **Linting:** ESLint configurado con reglas personalizadas.

## Tecnologías utilizadas
* React
* React Router
* Jest
* React Testing Library
* MSW (Mock Service Worker)
* Cypress
* ESLint
* Tailwind CSS

## Evidencias

**Pruebas unitarias pasando (Jest + RTL)**
![Pruebas Unitarias](./capturas/pruebas-unitarias.png)

**Cobertura de pruebas unitarias (96%)**
![Cobertura 96%](./capturas/cobertura-100.png)

**Reporte visual de cobertura (96.36% Stmts, 95% Funcs, 97.91% Lines)**
![Cobertura Visual](./capturas/cobertura-visual.png)

**Pruebas E2E con Cypress (4 pruebas)**
![Cypress E2E](./capturas/cypress-4-pruebas.png)

**Detalle del entrenamiento (GraphQL)**
![Detalle GraphQL](./capturas/detalle-graphql.png)

## Instalación y ejecución
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/carosolis45/fitness-solis-carolina-dry7123.git
   cd fitness-solis-carolina-dry7123
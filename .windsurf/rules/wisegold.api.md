---
trigger: always_on
---

# Estándares para el Consumo de APIs y Estructura de Endpoints

Este documento define la arquitectura y las reglas que debe seguir Cascade para la construcción y consumo de endpoints en la aplicación React.

## 1. Arquitectura de Capas

Se debe seguir un flujo de tres capas para mantener la lógica de datos separada de la UI:

1.  **Capa de Servicio (`src/api/services/`):** Definición pura de las llamadas HTTP.
2.  **Capa de Abstracción (`src/hooks/api/`):** Custom hooks para manejar el estado asíncrono.
3.  **Capa de UI (`src/components/`):** Consumo de los hooks.

---

## 2. Definición de Servicios (`/src/api/services`)

Cada módulo de la API debe tener su propio archivo (ej. `/admin/index.ts`).

- **Base URL:** Utilizar siempre una instancia configurada de Axios `src/api/index.ts`.
- **Interfaces:** Cada endpoint debe tener interfaces TypeScript para el `Payload` (si aplica) y la `Response`.
- **Nomenclatura:** `[verbo][Recurso]` (ej. `getProfile`, `updateSettings`).

## 3. Definición de Schemas

Cada recurso debe tener sus propios esquemas de Zod para validar la estructura del backend.

- **Nomenclatura:** `[Recurso]Schema` (ej. `UserSchema`, `ProductSchema`).
- **Transformación:** Utilizar `.transform()` para renombrar claves del backend a snacke_case o para formatear fechas si es necesario.

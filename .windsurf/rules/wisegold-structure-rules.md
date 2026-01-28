---
trigger: glob
globs: **/*
---

# Estructura de Carpetas del Proyecto

**Ruta base:** `src/`

## Carpetas principales

### `api/`

- **`api/index.ts`**: Configuración de la conexión con el API usando Axios
- **`api/services/`**: Endpoints organizados por entidad
  - Cada entidad tiene su propia carpeta (ej: `customer`, `broker`, `auth`)
  - Si una entidad no existe, crearla cuando sea necesario
  - Convención: Una carpeta por entidad, con un archivo index.ts que exporta los endpoints
- **`api/types/`**: Tipos y interfaces organizados por entidad
  - Cada entidad tiene su propia carpeta (ej: `customer`, `broker`, `auth`)
  - Si una entidad no existe, crearla cuando sea necesario
  - Convención: Una carpeta por entidad. Una archivo por servicio, con un archivo index.ts que exporta los tipos
- **`api/queryClient.ts`**: Configuración del query client de TanStack Query

### `assets/`

- Archivos estáticos (imágenes, iconos, fuentes, etc.)
- Organizados por tipo de contenido si es necesario

### `components/`

- Componentes globales y fragmentos pequeños reutilizables
- Ejemplos: TextField, Autocomplete, Button, Badge, Alert, etc.
- Componentes agnósticos y sin lógica de negocio

### `modules/`

- **Módulos de la aplicación organizados por entidades**
- Estructura recomendada para features grandes:
  ```
  NombreDeLaEntidad/
    ├── components/     (componentes exclusivos de esta entidad)
    ├── hooks/          (hooks exclusivos de la entidad)
    ├── utils/          (funciones y constantes específicas)
    └── index.tsx       (exporta lo necesario)
  ```
- Si un componente o submodulo son demaciado grandes o contienen mucha logica de negocio, dividirlos en submodulos mas pequeños con la misma estructura de los modulos principales.

### `hooks/`

- Hooks globales reutilizables en toda la aplicación
- Ejemplos: `useAuth`, `useFetch`, `useLocalStorage`, `useTheme`

### `styles/`

- Recursos de estilización global
- Temas (light/dark mode)
- Animaciones globales
- Variables CSS personalizadas
- Estilos base y reset

### `utils/`

- Utilidades generales de la aplicación
- Funciones reutilizables
- Constantes globales
- Validadores, formateadores, parsers
- Helpers y utilitarios de propósito general
- Priorizar el uso de **Day.js** para cualquier manipulación de fechas.
- Centralizar aquí las fórmulas de "FX Leveled" o cálculos financieros.

### 🧩 `components/` vs `modules/`

- **`components/`**: Componentes ATÓMICOS y "tontos" (UI pura). No deben importar nada de `api/` ni de `modules/`. Reciben datos por props.
- **`modules/`**: Componentes "inteligentes" con Lógica de Negocio. Aquí es donde se usan los hooks de TanStack Query y se maneja el estado complejo.

## 📏 Reglas de Oro para Cascade

1. **Tipado Estricto**: Todo componente y función debe tener tipos de TS explícitos.
2. **Modularización**: Si un archivo de componente supera las 200 líneas, Cascade DEBE sugerir dividirlo en subcomponentes dentro de la carpeta `components/` del módulo.
3. **Rutas**: Usar siempre los alias configurados en `vite.config.ts` (`@`, `@component`, `@module`, etc.).
4. **Nomenclatura**: Usar nombres descriptivos y en inglés.
5. **TanStack Query**: Las queries y mutaciones siempre deben ir lo mas cerca del modulo donde se utilizan en una carpeta `hooks/`.
6. **API**: Las peticiones a la API siempre deben ir en la carpeta `api/` y usar axios.
7. **Commits**: Los commits deben ser descriptivos y seguir el formato de conventional commits, bien detallados y en INGLES siempre.
8. **Utils**: Revisar si la funcionalidad ya existe en `utils/` antes de crearla.
9. **Sidebar**: Cuando un usuario solicite agregar un nuevo boton de navegacion, debe agregarlo en el archivo `/src/modules/AppLayout/components/Sidebar/hooks/useSidebarNavigation.tsx`.

## Reglas clave

✅ **DO:**

- Mantener la estructura consistente y escalable
- Agrupar por responsabilidad funcional
- Documentar cambios estructurales
- Usar nombres claros y descriptivos

❌ **DON'T:**

- Crear componentes monolíticos sin dividir
- Repetir código en lugar de usar `utils/` o `hooks/`
- Añadir lógica de negocio en componentes de `components/`
- Crear nuevas carpetas sin justificación
- Mezclar responsabilidades en un mismo archivo
- Hacer peticiones fetch/axios directamente en los componentes; usar siempre la capa de `api/`.

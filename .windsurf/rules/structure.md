---
trigger: always_on
---

# Estructura de Carpetas del Proyecto

**Ruta base:** `src/`

## Carpetas principales

### `api/`
- **`api/index.ts`**: Configuración de la conexión con el API usando Redux Toolkit Query
- **`api/entities/`**: Endpoints organizados por entidad
  - Cada entidad tiene su propio archivo (ej: `users.ts`, `products.ts`)
  - Si una entidad no existe, crearla cuando sea necesario
  - Convención: Un endpoint por archivo de entidad

### `assets/`
- Archivos estáticos (imágenes, iconos, fuentes, etc.)
- Organizados por tipo de contenido si es necesario

### `blocks/`
- Componentes completos y reutilizables (widgets)
- NO fragmentos pequeños (ver `components/` para eso)
- Ejemplos: Cards, Modales complejos, Secciones de layout, Formularios completos
- Generalmente más grandes y complejos que los componentes base

### `classes/`
- Clases TypeScript para encapsular código reutilizable
- **Importante:** No crear clases sin consultar primero
- Ejemplos: Manejo de errores, formateadores, validadores

### `components/`
- Componentes globales y fragmentos pequeños reutilizables
- Ejemplos: TextField, Autocomplete, Button, Badge, Alert, etc.
- Componentes agnósticos y sin lógica de negocio

### `db/`
- Configuración de conexión con Dexie DB (IndexedDB local)
- Esquemas y modelos de la base de datos local

### `features/`
- **Módulos de la aplicación organizados por entidades**
- Cada feature es independiente y autocontenida
- Estructura recomendada para features grandes:
  ```
  NombreDeLaEntidad/
    ├── components/     (componentes exclusivos de esta entidad)
    ├── pages/          (submodulos/páginas de la entidad)
    ├── hooks/          (hooks exclusivos de la entidad)
    ├── utils/          (funciones y constantes específicas)
    └── index.tsx       (exporta lo necesario)
  ```

### `hooks/`
- Hooks globales reutilizables en toda la aplicación
- Ejemplos: `useAuth`, `useFetch`, `useLocalStorage`, `useTheme`

### `socket/`
- Configuración de conexión con Socket.io
- Manejadores de eventos globales

### `styles/`
- Recursos de estilización global
- Temas (light/dark mode)
- Animaciones globales
- Variables CSS personalizadas
- Estilos base y reset

### `translate/`
- Configuración de i18n para soporte multiidioma
- Archivos de traducciones
- Configuración de idioma por defecto y fallbacks

### `utils/`
- Utilidades generales de la aplicación
- Funciones reutilizables
- Constantes globales
- Validadores, formateadores, parsers
- Helpers y utilitarios de propósito general

## Reglas clave

✅ **DO:**
- Mantener la estructura consistente y escalable
- Agrupar por responsabilidad funcional
- Consultar antes de crear nuevas clases
- Documentar cambios estructurales
- Usar nombres claros y descriptivos

❌ **DON'T:**
- Crear componentes monolíticos sin dividir
- Repetir código en lugar de usar `utils/` o `hooks/`
- Añadir lógica de negocio en componentes de `components/`
- Crear nuevas carpetas sin justificación
- Mezclar responsabilidades en un mismo archivo
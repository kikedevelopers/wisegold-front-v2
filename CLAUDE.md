# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos de Desarrollo

```bash
pnpm dev          # Servidor de desarrollo (HTTPS en .kikedevs.test)
pnpm build        # TypeScript check + Vite build
pnpm lint         # ESLint
pnpm test         # Vitest (watch mode)
pnpm test:run     # Vitest (single run, verbose)
pnpm test:e2e     # Playwright (Chromium)
pnpm test:e2e:ui  # Playwright con UI
pnpm preview      # Preview del build
```

Para correr un solo test: `pnpm test -- path/to/test.spec.ts`

## Arquitectura General

**WiseGold System** es un sistema de gestión de inversiones (metales preciosos) con tres roles de usuario: **Admin**, **Broker** y **Customer**.

### Stack

- **React 19** + **TypeScript** (strict mode)
- **Material-UI v7** con tema personalizado (paleta `blue-700: #1A1D4C`, `blue-500: #73A4ED`)
- **React Router v7** con loaders y rutas protegidas por JWT
- **TanStack Query v5** para data fetching (staleTime: 5min, retry: 1, refetchOnWindowFocus: false)
- **Zustand v5** para estado local de módulos
- **Zod v4** para validación de schemas
- **React Hook Form** + `@hookform/resolvers` para formularios
- **Axios** con interceptores de Bearer token

### Path Aliases (vite + tsconfig)

| Alias | Ruta |
|-------|------|
| `@` | `src/` |
| `@component` | `src/components/` |
| `@module` | `src/modules/` |
| `@hook` | `src/hooks/` |
| `@util` | `src/utils/` |
| `@style` | `src/styles/` |
| `@asset` | `src/assets/` |

### Estructura de Módulos

```
src/modules/
├── Authentication/     # SignIn, SignUp, ForgotPassword (rutas públicas)
├── AppLayout/          # Navbar + Sidebar (layout para rutas protegidas)
├── Admin/Home/         # Panel administrativo (Portfolio, ReviewID, AccountApplications)
├── Broker/             # Home + Customers (gestión de clientes)
├── Customer/           # Home + CreateAccount (flujo multi-step de apertura de cuenta)
└── Home/               # Landing post-login
```

Cada módulo sigue la convención: `index.tsx` + `hooks/` + `schemas/` (Zod) + `store/` (Zustand) cuando aplica. Los componentes internos viven en `components/` dentro del módulo.

### API Layer

```
src/api/
├── index.ts          # Axios instance (VITE_API_URL + VITE_API_PREFIX), interceptores
├── queryClient.ts    # Configuración global de React Query
├── services/         # Funciones por dominio: auth, customer, broker, admin, global
└── types/            # Tipos de request/response por dominio
```

El interceptor de request añade `Authorization: Bearer <token>` automáticamente desde localStorage/cookies.

### Rutas y Autenticación

- Rutas públicas: `/signin`, `/signup`, `/forgot-password`
- Rutas protegidas: todo lo demás, validadas con JWT en loaders de React Router
- El layout `AppLayout` envuelve las rutas protegidas; `AuthLayout` envuelve las públicas
- Token manejado en `src/utils/token.ts`; logout en `src/utils/userLogout.ts`

### Componentes Compartidos (`src/components/`)

Componentes reutilizables entre módulos: `DataTable`, `DataGrid`, `HoldingsReport`, `FileUploader`, `SignatureInput`, `CountrySearch`, `InputPhoneNumber`, `VideoBackground`, etc.

El Provider global (`AppProvider`) configura: QueryClient, Theme MUI, Snackbar (notistack), Localization.

### Tema MUI

Personalizado en `src/styles/theme/default/`. Cada tipo de componente tiene su propio archivo de overrides: `button.tsx`, `textField.tsx`, `cards.tsx`, `select.tsx`, `datePicker.tsx`, etc.

### Constantes y Utilidades

- `src/utils/constants.ts` — `DRAWER_WIDTH`, `API_BASE_URL`, `USER_TYPES`
- `src/utils/products.ts` — información de productos de inversión
- `src/utils/account_types.ts` — tipos de cuenta (Individual, Joint, Corporate)
- `src/utils/numbers.ts` — formateo de valores monetarios

## Variables de Entorno

```
VITE_API_URL        # Base URL del backend
VITE_API_PREFIX     # Prefijo de la API (e.g., /api/v1)
```

El servidor de desarrollo usa HTTPS con certificados SSL locales para el dominio `.kikedevs.test`.

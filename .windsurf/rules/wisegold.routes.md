---
trigger: always_on
---

# Definicios de acceso a rutas segun el tipo de usuario:

- **ADMIN**:
  - /
  - /customers
  - /customers/:accountId
  - /accounts/:accountId
  - /holdig/details/:customer_id
- **CLIENT**:
  - /
  - /create-account
- **BROKER**:
  - /
  - /customers
  - /customers/:accountId
  - /holdig/details/:customer_id
- **AGENT**:
  - /
  - /customers
  - /customers/:accountId
  - /holdig/details/:customer_id

# Archivo de enrutamiento

- `src/routes/hooks/useAppRoutes.tsx`

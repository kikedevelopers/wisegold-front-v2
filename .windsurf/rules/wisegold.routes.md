---
trigger: always_on
---

# Definicios de acceso a rutas segun el tipo de usuario:

- **ADMIN**:
  - /
  - /customers
  - /customers/:accountId
- **CLIENT**:
  - /
  - /create-account
- **BROKER**:
  - /
  - /customers
  - /customers/:accountId
- **AGENT**:
  - /
  - /customers
  - /customers/:accountId

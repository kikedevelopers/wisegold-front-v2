---
trigger: always_on
---

# Reglas de Dominio: Tipos de Usuario

Siempre que se trabaje con la lógica de autenticación o perfiles, se deben respetar las siguientes equivalencias para el objeto `USER_TYPES`:

- **ADMIN**: Se refiere a `"backoffice"`.
- **CLIENT**: Se refiere a `"client"`.
- **BROKER**: Se refiere estrictamente a `"broker_account"`.
- **AGENT**: Se refiere a `"representative"`.

### Instrucciones de Contexto:

1. Cuando mencione "Broker", asume automáticamente que la lógica debe aplicar a `broker_account`.
2. Al generar filtros, guards de rutas o validaciones de permisos, usa las constantes de `USER_TYPES` en lugar de strings literales para mantener la consistencia.
3. Si el usuario pide "crear un usuario de oficina", se refiere al tipo `ADMIN`.

`USER_TYPES` esta en "./src/utils/constants.ts", analiza el archivo constantemente para que tengas contexto fresco en cada solicitud.

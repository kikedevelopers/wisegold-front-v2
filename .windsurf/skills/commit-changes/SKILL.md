---
name: commit-changes
description: A brief description, shown to the model to help it understand when to use this skill
---

## Idioma

- Todos los mensajes de commit **deben estar escritos en inglés**.
- No usar español ni otro idioma distinto al inglés en el mensaje del commit.

## Alcance del commit

- Cada commit debe ser **general**, incluyendo **todos los cambios realizados hasta el momento** en el proyecto.
- No realizar commits parciales o de archivos específicos, a menos que el usuario lo solicite explícitamente.

## Estilo del commit

- Usar un mensaje corto y descriptivo (máximo ~72 caracteres).
- El mensaje debe resumir de forma general los cambios realizados, sin listar cada archivo modificado.
- Evitar mensajes demasiado específicos ligados a un solo componente o archivo.

## Comportamiento al ejecutar un commit

Cuando el usuario solicite crear un commit:

1. Agregar **todos** los archivos modificados y nuevos:
   git add .
2. Crear un commit con un mensaje **en inglés** y de forma general, detallado con cada cambio realizado, especifaca cada cambio pero cada punto de forma corta.
3. Si el usuario proporciona un mensaje específico en inglés, usarlo tal cual, pero siempre incluyendo **todos los cambios**.
4. **NO** hacer push automático al repositorio remoto. El usuario decidirá cuándo hacer push.

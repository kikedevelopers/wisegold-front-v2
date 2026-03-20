---
trigger: always_on
---

# Reglas de Arquitectura y Estándares de Código

## 1. Estructura y Organización del Proyecto

Responsabilidad: Cada archivo debe contener una sola entidad (una clase, un componente o un set de funciones estrechamente relacionadas).

## 2. Principios SOLID en la Práctica

    S (Single Responsibility): Si una función realiza más de una tarea (ej: calcular venta y guardar en DB), debe dividirse.

    O (Open/Closed): Prioriza la composición sobre la herencia. Usa interfaces para permitir extensiones sin modificar el código base.

    L (Liskov Substitution): Las subclases o implementaciones de interfaces nunca deben romper el comportamiento esperado por el cliente.

    I (Interface Segregation): No obligues a un módulo a depender de métodos que no usa; crea interfaces específicas.

    D (Dependency Inversion): Los módulos de alto nivel no deben depender de los de bajo nivel. Usa Inyección de Dependencias (pasa los servicios como parámetros o mediante contextos).

## 3. Clean Code (Código Limpio)

    Funciones Pequeñas: Las funciones no deben exceder las 20-30 líneas de código.

    Argumentos: Máximo 3 argumentos por función. Si necesitas más, usa un objeto de configuración.

    Comentarios: No comentes "qué" hace el código (el código debe ser autoexplicativo). Comenta únicamente el "porqué" de decisiones complejas o reglas de negocio críticas (como las fórmulas de ventas).

    DRY (Don't Repeat Yourself): Si detectas lógica duplicada en más de dos lugares, debe proponer una abstracción o utilidad común.

## 4. Manejo de Errores y Tipado

    TypeScript: No se permite el uso de any. Todo debe estar tipado mediante interface o type.

    Errores: Usa bloques try-catch en los puntos de entrada (Controladores/Hooks) y lanza excepciones personalizadas en la capa de servicios.

    Validaciones: Toda entrada de datos (especialmente de formularios o APIs) debe ser validada antes de procesar cálculos financieros.

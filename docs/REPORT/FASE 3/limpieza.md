# Plan de Limpieza y Optimización - Zenith CLI

Análisis de elementos obsoletos y oportunidades de mejora para los componentes existentes del sistema.

## 1. Elementos a Eliminar

*   **Hardcoding de Identidad**: Eliminar las referencias directas a "Corona" y "OpenGit" en `src/core/Agent.ts`. Estas deben ser variables configurables en el archivo `config.json` para permitir que el software sea marca blanca.
*   **Logs Temporales Residuales**: Eliminar la creación de logs en `/tmp` sin un mecanismo de auto-limpieza. Estos archivos ocupan espacio innecesario y son un riesgo de seguridad.
*   **Módulos de Prueba en Producción**: Eliminar dependencias de desarrollo que se han filtrado en el `package.json` principal y no son necesarias para la ejecución del CLI.
*   **Comentarios de Código Obsoletos**: Limpiar comentarios en `Security.ts` y `Tools.ts` que hacen referencia a funciones que ya no existen o han sido cambiadas.

## 2. Mejoras de Componentes Existentes

### A. Sistema de Seguridad (`Security.ts`)
*   **Optimización**: Implementar una caché de comandos validados para no repetir el análisis regex en comandos frecuentes (ej. `ls`, `pwd`).
*   **Robustez**: Añadir normalización de rutas mediante `path.resolve()` antes de comprobar si una ruta es sensible.

### B. Interfaz de Usuario (`UI.ts` y `chat.ts`)
*   **Renderizado de Markdown**: Integrar una mejor gestión de tablas y listas anidadas que actualmente se rompen en terminales con poco ancho.
*   **Streaming de Respuesta**: Implementar un buffer para el streaming de tokens que evite el parpadeo de la pantalla (flickering) cuando la conexión con la API es inestable.

### C. Gestión de Memoria (`Memory.ts`)
*   **Estructura**: Cambiar el almacenamiento de un simple JSON a una base de datos ligera (como SQLite o un motor de vectores local) para permitir búsquedas semánticas en la memoria del agente.
*   **Validación**: Añadir un esquema de validación (JSON Schema) para asegurar que el archivo de memoria no se corrompa.

### D. Provider Architecture
*   **Manejo de Errores**: Estandarizar los mensajes de error de todos los proveedores (Gemini, OpenAI, Ollama) para que el CLI pueda mostrarlos de forma coherente y estilizada.

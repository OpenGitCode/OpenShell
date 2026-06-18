# Auditoría de Seguridad y Vulnerabilidades - OpenShell

Este documento detalla las vulnerabilidades encontradas en el código fuente de OpenShell v2.5.0 y los errores de lógica que podrían afectar su estabilidad.

## 1. Vulnerabilidades de Seguridad

### A. Ejecución de Comandos Encadenados (Command Injection)
*   **Archivo afectado**: `src/utils/Security.ts`
*   **Descripción**: La validación de comandos se realiza sobre la cadena completa, pero no se verifica la presencia de metacaracteres de shell que permiten encadenar comandos (como `;`, `&&`, `||`, `|`).
*   **Cómo explotarlo**: Un atacante o un prompt malicioso puede enviar un comando como `ls ; rm -rf /`. El filtro detectará `ls` como seguro al inicio, pero el shell ejecutará el segundo comando.
*   **Impacto**: Control total del sistema por parte del agente bajo manipulación.

### B. Directory Traversal (Acceso a Archivos Sensibles)
*   **Archivo afectado**: `src/utils/Security.ts` (Función `isSensitivePath`)
*   **Descripción**: El sistema bloquea rutas absolutas y ciertos patrones, pero no normaliza las rutas (no resuelve `..`).
*   **Cómo explotarlo**: El agente puede intentar leer archivos usando rutas relativas maliciosas como `../../../../etc/passwd` o `../../.env`.
*   **Impacto**: Exfiltración de credenciales, claves API y datos de configuración del sistema.

### C. Exposición de Logs en Directorios Temporales
*   **Archivo afectado**: `src/commands/chat.ts`
*   **Descripción**: Los resultados de cada ejecución de herramienta se escriben en `/tmp/openshell_tool_*.log`.
*   **Cómo explotarlo**: En sistemas multi-usuario, cualquier usuario con acceso al sistema de archivos puede leer estos archivos temporales, ya que por defecto suelen tener permisos de lectura global.
*   **Impacto**: Robo de información confidencial que haya pasado por las herramientas de la IA (contenido de archivos, resultados de búsqueda web).

### D. Ejecución Automática de Bloques de Código Hallucinados
*   **Archivo afectado**: `src/commands/chat.ts`
*   **Descripción**: El sistema busca bloques ```bash y los ejecuta si el modo autónomo está activo o si el comando "parece seguro".
*   **Cómo explotarlo**: Mediante un ataque de "Prompt Injection", un atacante puede convencer al modelo de que un comando peligroso es "necesario para el sistema", y el CLI lo ejecutará sin preguntar si el filtro lo considera seguro (ej. un `curl` a un servidor malicioso).
*   **Impacto**: Compromiso del sistema mediante inyección de prompt.

## 2. Errores de Lógica y Código

| Error | Ubicación | Descripción | Consecuencia |
|-------|-----------|-------------|--------------|
| Redundancia de Llamada | `Agent.ts` | Se llama a `getSkillsSummary()` dos veces en el método `ask`. | Consumo innecesario de CPU y latencia. |
| Hardcoding de Identidad | `Agent.ts` | El System Prompt incluye nombres específicos ("Corona", "OpenGit"). | Falta de profesionalismo y dificultad para el re-branding. |
| Falta de Verificación API | `Agent.ts` | El agente no verifica la validez de la API Key hasta que el primer chat falla. | Experiencia de usuario frustrante (errores crípticos). |
| Persistencia de Memoria | `Memory.ts` | No hay manejo de errores si `memory.json` está mal formado. | El agente puede dejar de funcionar o perder datos de usuario sin aviso. |

# Estrategia de Re-Branding y Expansión - Zenith CLI

Guía para la evolución de la marca y la adaptación global del ecosistema Zenith CLI.

## 1. Mejoras para Re-Branding (OSS)

El Re-Branding debe enfocarse en la "Inteligencia Elite y Segura".

*   **Identidad Visual 2.0**:
    *   **Paleta de Colores**: Cambiar el violeta estándar por un "Deep Space Purple" (#4B0082) combinado con un "Matrix Green" (#00FF41) para resaltar elementos de seguridad.
    *   **Tipografía**: Fomentar el uso de fuentes mono-espaciadas modernas (ej. JetBrains Mono o Fira Code) en la documentación y banners.
*   **Diseño de Logo ASCII**:
    ```text
      ____                     _____ _          _ _
     / __ \                    / ____| |        | | |
    | |  | |_ __   ___ _ __ | (___ | |__   ___| | |
    | |  | | '_ \ / _ \ '_ \ \___ \| '_ \ / _ \ | |
    | |__| | |_) |  __/ | | |____) | | | |  __/ | |
     \____/| .__/ \___|_| |_|_____/|_| |_|\___|_|_|
           | |
           |_|
    ```

## 2. Propuestas de Temas (Visuals)

| Tema | Descripción | Paleta |
|------|-------------|--------|
| **Obsidian** | El tema por defecto. Máxima legibilidad y enfoque. | Negro, Gris Humo, Violeta |
| **Cyberpunk** | Estética futurista y vibrante. | Negro, Neón Cian, Rosa Fucsia |
| **Monochrome** | Para puristas de la terminal. | Negro, Blanco, Gris |
| **Frost** | Un tema claro pero profesional. | Blanco Hielo, Azul Ártico, Gris Oscuro |

## 3. Adaptaciones a más Lenguajes (i18n & Dev)

### A. Internacionalización (i18n)
*   **Sistema de Idiomas**: Implementar un directorio `locales/` con archivos JSON para:
    *   **Español (ES)**: Prioridad máxima para la comunidad hispana.
    *   **Portugués (PT)**: Gran base de desarrolladores en Brasil.
    *   **Japonés (JP)**: Cultura de terminal muy avanzada.
*   **Comando de Cambio**: `zenith config lang [code]` para cambiar instantáneamente.

### B. Expansión de Lenguajes de Programación
*   **Polyglot Scripting**: Mejorar el reconocimiento de bloques de código para que Zenith CLI pueda actuar como un IDE en terminal para:
    *   **Python**: Integración con entornos virtuales (venv).
    *   **Rust**: Ayuda en la gestión de errores de compilación de Cargo.
    *   **Go**: Soporte para microservicios y concurrencia.
*   **Traducción de Código**: Una nueva herramienta que permita convertir scripts de Bash a Python o Go directamente desde el chat.

# Wiki IA UPTPC

> Taller: **Transformación Digital Empresarial mediante Inteligencia Artificial**
> Unidad de Ciencia y Tecnología — Universidad Politécnica Territorial de Puerto Cabello (UPTPC)
> Por: **Jose Herrera**

Sitio web interactivo tipo WIKI documentando siete plataformas de inteligencia artificial: Z.AI, Google AI Studio, Gemini, NotebookLM, Qwen, DeepSeek y Kimi.

## Despliegue en GitHub Pages

1. Sube el contenido de la carpeta `wiki-ia-uptpc/` al repositorio (rama `main` o `master`).
2. Ve a **Settings → Pages**.
3. Selecciona la rama `main` y la carpeta raíz `/ (root)`.
4. Guarda. El sitio quedará disponible en `https://<usuario>.github.io/<repositorio>/`.

> El archivo `.nojekyll` incluido evita que GitHub Pages procese Jekyll y permite servir los archivos tal cual.

## Estructura

```
wiki-ia-uptpc/
├── index.html              # Landing / página principal
├── modulos/                # 9 páginas modulares
│   ├── introduccion.html
│   ├── z-ai.html
│   ├── ai-studio.html
│   ├── gemini.html
│   ├── notebooklm.html
│   ├── qwen.html
│   ├── deepseek.html
│   ├── kimi.html
│   └── conclusion.html
├── assets/
│   ├── js/wiki.js          # Funciones interactivas (vainilla JS)
│   └── logos/              # SVGs generados + logos UPTPC
└── .nojekyll
```

## Stack

- HTML5 estático
- Bootstrap 5.3 (CDN)
- Bootstrap Icons 1.11 (CDN)
- JavaScript vainilla (sin frameworks)
- Sin CSS personalizado (solo utilidades de Bootstrap + estilos inline puntuales)

## Funcionalidades interactivas

- Barra de progreso de scroll
- Botón volver arriba
- Sidebar con resaltado de sección activa
- Buscador en vivo de módulos
- Filtros por categoría
- Copiar prompts al portapapeles
- Expandir/contraer acordeones
- Modo lectura (cambio de tamaño de tipografía)
- Toasts informativos

## Licencia

Contenido bajo licencia académica abierta para uso interno de la UPTPC y fines educativos.

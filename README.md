# Portafolio de Yaqueline Restrepo Múnera

Sitio estático personal para presentar formación, experiencia práctica, habilidades, proyectos académicos y ejercicios de automatización.

## Tecnologías

- HTML5 semántico
- CSS3 (diseño adaptable y preferencias de movimiento reducido)
- JavaScript nativo
- Google Fonts: DM Sans y Space Grotesk

No requiere frameworks, compilación, instalación de paquetes ni servidor de desarrollo.

## Estructura

```text
portafolio-yaqueline/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    ├── yaqueline.jpg
    ├── experiencia/
    │   └── amh-tecnovital-evidencia.png
    ├── proyectos/
    │   └── mas-logistica-flujo-n8n.png
    └── documentos/
        └── Yaqueline_Restrepo_Hoja_de_Vida.pdf
```

## Ejecutar localmente

Abre `index.html` directamente en un navegador. Para simular el comportamiento de un sitio publicado, también puedes iniciar un servidor estático desde esta carpeta, por ejemplo:

```bash
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Publicar en GitHub Pages

1. Sube el contenido de este proyecto a un repositorio de GitHub.
2. En el repositorio, abre **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**.
4. Selecciona la rama principal y la carpeta raíz (`/`) y guarda.
5. GitHub Pages publicará el sitio usando `index.html` como página de entrada.

El sitio usa rutas relativas para que funcione en Pages.

## Reemplazar archivos personales

- **Fotografía:** la presentación inicial muestra `assets/yaqueline.jpg`; si quitas el archivo, queda visible el monograma YR.
- **Evidencia de AMH:** el proyecto AMH muestra `assets/experiencia/amh-tecnovital-evidencia.png`; puedes abrir el collage ampliado desde la imagen.
- **Flujo de n8n:** la tarjeta de Más Logística muestra `assets/proyectos/mas-logistica-flujo-n8n.png`; puedes abrir la captura ampliada desde la imagen.
- **Hoja de vida:** el PDF actual se encuentra en `assets/documentos/Yaqueline_Restrepo_Hoja_de_Vida.pdf`; la página incluye visor, enlace para abrir y botón de descarga.

## Actualizar contenido

Edita `index.html` para modificar textos, enlaces y datos. Ajusta colores, tipografía y distribución en `css/styles.css`; el menú móvil y la disponibilidad del PDF se gestionan en `js/main.js`.

El proyecto de AMH se describe como participación práctica, y el chatbot como prototipo sin implementación en producción.

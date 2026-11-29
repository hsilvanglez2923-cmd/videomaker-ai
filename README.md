# VideoMaker AI — plantilla web conectable a Runway

Esta es una plantilla de aplicación web con backend. Incluye:
- Generación de video desde texto.
- Animación de imagen desde una URL HTTPS pública.
- Consulta de estado de tareas.
- Reproductor y enlace de descarga cuando Runway devuelve el video.

## Requisitos
- Node.js 20 o superior.
- Cuenta de Runway Dev y una API key con créditos.
- Una imagen alojada en una URL HTTPS pública para image-to-video.

## Instalación local
1. Descomprime el proyecto.
2. Abre una terminal dentro de la carpeta.
3. Ejecuta `npm install`.
4. Copia `.env.example` a `.env`.
5. Pega tu clave en `RUNWAYML_API_SECRET` dentro de `.env`.
6. Ejecuta `npm start`.
7. Abre `http://localhost:3000`.

**No compartas tu clave API por chat ni la pongas en archivos dentro de `public/`.**

## Notas importantes
- La API de video es de pago por uso; cada generación puede consumir créditos.
- La plantilla usa el SDK oficial `@runwayml/sdk`. Comprueba la versión y los campos vigentes en la documentación de Runway antes de producción.
- Los clips generados por estos modelos suelen ser cortos (por ejemplo, 5 o 10 segundos en esta plantilla). Para un video largo se deben generar varias escenas y unirlas con un proceso de edición/renderizado.
- El modo imagen recibe una URL HTTPS pública. La carga de archivos local, almacenamiento de imágenes, unión de escenas, música, narración y subtítulos todavía no están implementados.
- Antes de publicar, añade autenticación, límites de uso, validación de URLs, almacenamiento seguro de resultados, protección contra abuso y control de costos.

## Documentación
https://docs.dev.runwayml.com/api/
https://dev.runwayml.com/pricing/

# SolarVía

Landing page en React y Vite para instalaciones solares. La calculadora estima el ahorro y permite solicitar un estudio.

## Desarrollo

```sh
npm install
npm run dev
```

## SEO antes de publicar

Configura `VITE_SITE_URL` con el origen HTTPS real de producción (por ejemplo, `https://solarvia.es`) en el entorno de compilación de Cloudflare Pages. No incluyas rutas ni credenciales. El proceso de build genera el `canonical`, las URL absolutas de Open Graph y Twitter, `robots.txt` y `sitemap.xml`. Si falta la variable, omite el sitemap y las etiquetas que requieren el dominio en vez de publicar URL inventadas.

La imagen social está en `public/og-image.svg`. Comprueba la vista previa en los depuradores de Open Graph de las plataformas después del primer despliegue; algunos servicios sociales pueden requerir una imagen PNG/JPEG.

## Cloudflare Pages

- Framework preset: **Vite**; build command: `npm run build`; output directory: `dist`.
- Añade `VITE_SITE_URL` como variable de entorno de build con el dominio HTTPS real.
- `public/_headers` configura CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` y permisos para las respuestas estáticas.
- En Cloudflare, activa **SSL/TLS: Full (strict)**, **Always Use HTTPS**, TLS mínimo 1.2 y las reglas gestionadas de WAF. Activa Bot Fight Mode y revisa sus falsos positivos antes de endurecer reglas. Configura límites de tasa para `/api/leads`.
- Verifica que HTTPS funciona y que todos los subdominios tienen TLS antes de activar HSTS. Las reglas WAF, protección DDoS/bots y TLS de Cloudflare requieren un dominio conectado y configuración en el panel; `_headers` no las activa.

## Formulario y datos

La solicitud se valida en el navegador y en `functions/api/leads.js`. En Cloudflare Pages, configura `LEAD_WEBHOOK_URL` como **secret de runtime** con la URL HTTPS del endpoint de CRM/captación. No la prefijes con `VITE_`: las variables `VITE_*` se incorporan al cliente. Sin webhook, la API responde `503` y la interfaz no confirma un envío que no se ha producido.

No hay un proveedor de correo/CRM configurado en este repositorio. Antes de captar clientes reales, conecta y prueba el webhook, define la política de privacidad y conserva los datos solo el tiempo necesario. Los archivos `.env` y `.dev.vars` están excluidos de Git; usa `.env.example` como referencia para las variables públicas de build.

## Comprobaciones

```sh
npm run lint
npm run build
```

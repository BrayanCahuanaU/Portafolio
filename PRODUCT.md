# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Reclutadores, lideres tecnicos y clientes particulares o pequenos negocios de Arequipa y Peru que evaluan a Brayan para un rol o proyecto de desarrollo web, soporte TI o redes. Llegan desde LinkedIn, GitHub o una recomendacion, muchas veces desde el movil y con poco tiempo.

## Product Purpose

Portafolio personal de Brayan Alexandro Cahuana Utani. Presenta quien es, que estudia, que sabe hacer y que ha construido, y facilita el contacto por correo o redes. El exito es que un visitante entienda en segundos el perfil hibrido (desarrollo + TI + redes) y abra un proyecto o escriba.

## Positioning

Perfil poco comun que combina desarrollo de software con soporte TI e infraestructura real: puede construir una interfaz web y tambien dejar funcionando el servidor, la red y los equipos. El alias cawibycat y el gato programador son parte reconocible de la identidad.

## Operating Context

- Egresado de Ingenieria de Sistemas (2026-II) de la UCSM, Arequipa, Peru.
- Experiencia freelance en soporte TI (2023-2025), en Rematazo.pe como auxiliar logistico de equipos de TI (2025-2026) y voluntariado de soporte TI en el Poder Judicial (2026).
- Los proyectos se alimentan de la API publica de GitHub del usuario BrayanCahuanaU, con datos de enriquecimiento locales cuando la API falla.
- El contenido esta en espanol y debe seguir siendolo.
- El sitio se visita tanto en escritorio como en telefono.

## Capabilities and Constraints

- Next.js 16 (App Router), React 19, TypeScript y `motion` 12 ya instalados.
- Rutas existentes: inicio, sobre mi, listado de proyectos y detalle de proyecto por slug.
- Los datos de proyectos, commits, certificaciones y timeline son reales y viven en `app/data` y `app/lib`.
- No hay formulario de contacto ni backend propio: el contacto es por mailto y redes.
- No hay screenshots reales de todos los proyectos; las tarjetas usan imagenes cinematograficas generadas en `public/generated`.
- Los certificados se leen del repositorio `BrayanCahuanaU/Certificates` (imagenes y PDF), se agrupan por tema y la primera pagina de cada PDF se dibuja en el cliente con `pdfjs-dist` y un worker en `public/`. Titulos, emisores y fechas se toman del documento original; cuando el CV y el PDF difieren, manda el PDF.
- El listado de proyectos se agrupa por tipo: Web, Movil, Datos y automatizacion, Practicas de curso.
- El sitio debe funcionar sin conexion a la API de GitHub, usando el fallback local.

## Brand Commitments

- Nombre completo: Brayan Alexandro Cahuana Utani.
- Alias: cawibycat; el gato programador (`public/generated/hero-desk.jpg` y `about-desk.jpg`) identifica al autor como desarrollador.
- Voz cercana, directa y en primera persona, sin corporativismo.
- Acento visual lima ya presente en el sitio; el usuario pidio una direccion oscura y cinematografica.
- Redes oficiales: GitHub BrayanCahuanaU, LinkedIn, WhatsApp y Gmail.

## Evidence on Hand

- Proyectos reales de GitHub con descripcion, tecnologias, commits y enlaces.
- Certificaciones y timeline reales en `app/about/page.tsx`.
- Foto del gato programador en `public/generated/hero-desk.jpg` y `about-desk.jpg`.
- Iconos locales de tecnologia, redes y navegacion en `public/`.
- No inventar clientes, testimonios, metricas de negocio ni proyectos que no existan.

## Product Principles

1. El perfil hibrido es la historia: mostrar desarrollo, soporte TI y redes como una sola capacidad.
2. La evidencia manda: proyectos, commits y certificaciones reales antes que adjetivos.
3. Que se entienda en el movil y en menos de un minuto.
4. Personalidad reconocible (cawibycat) sin sacrificar legibilidad ni credibilidad profesional.
5. El siguiente paso siempre es visible: ver proyectos o escribir.

## Accessibility & Inclusion

- Navegacion por teclado con foco visible.
- Respetar `prefers-reduced-motion`.
- Contraste de texto segun WCAG AA en fondos oscuros.
- Objetivos tactiles comodos en movil.

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Sergio (el propio autor y desarrollador), usando el sitio como su archivo personal y punto de acceso centralizado para abrir, revisar y tener recogidos sus proyectos propios desde escritorio y móvil. No está orientado a reclutadores ni a captación comercial.

## Product Purpose

Reunir en una única página creativa, profesional y dinámica los 10 proyectos principales de Sergio (`adviento-ciberseguridad`, `chi-ol`, `creator-hub`, `encuadre-studio`, `musilingo`, `pulso`, `pylab`, `tankea`, `signa-lse` y `pwnfolio`), ofreciendo para cada uno una tarjeta con una mini preview visual de lo que es y acceso directo a su despliegue en producción al pulsarla.

## Positioning

Archivo personal vivo y visual de herramientas y aplicaciones propias (ciberseguridad interactiva, idiomas, música, fotografía/vídeo, salud y gestión de creadores), donde cada tarjeta funciona como una ventana directa con vista previa real del proyecto y salto inmediato a la app desplegada.

## Operating Context

- Uso habitual desde navegador (escritorio y móvil) como lanzador y vitrina personal.
- El repositorio es un sitio web estático ligero (`index.html`, `css/`, `js/`), sin cambiar a frameworks pesados ni añadir dependencias innecesarias.
- Despliegue previsto en web estática (Vercel / hosting actual del repo).

## Capabilities and Constraints

- Mostrar exactamente los 10 proyectos solicitados:
  1. `adviento-ciberseguridad` (ADVIENTO.SYS)
  2. `chi-ol` (Chiñol)
  3. `creator-hub` (Creator Hub)
  4. `encuadre-studio` (ENCUADRE)
  5. `musilingo` (Musilingo)
  6. `pulso` (Pulso)
  7. `pylab` (PyLab)
  8. `tankea` (Tankea)
  9. `signa-lse` (Signa LSE)
  10. `pwnfolio` (Pwnfolio)
- Cada tarjeta debe incluir una mini preview visual fiel de lo que es el proyecto y llevar directamente a su URL desplegada al hacer clic.
- Debe incluir animaciones cuidadas y dinámicas (incluyendo animaciones ligadas al scroll), respetando `prefers-reduced-motion`.
- Mantener SEO básico, accesibilidad, rendimiento y código limpio en HTML/CSS/JS estático.
- No inventar testimonios, métricas comerciales, premios ni afirmaciones falsas.

## Brand Commitments

- Nombre: Portfolio de Sergio (`Portfolio · Sergio`).
- Idioma: español.
- Estética solicitada: creativa, profesional, dinámica y "fancy", con animaciones de scroll.

## Evidence on Hand

- Repositorios reales en `c:\dev\Repositorios\`:
  - `adviento-ciberseguridad`: 24 herramientas interactivas de ciberseguridad en Python sobre Pyodide (WebAssembly) con estética terminal CRT ámbar.
  - `chi-ol`: Gabinete de caracteres chinos simplificados con libros/temas, Groq IA, FSRS, Hanzi Writer, audio mandarín y Firebase.
  - `creator-hub`: Dashboard multiplataforma (YouTube, TikTok, Instagram) con estadísticas unificadas y publicación simultánea (Next.js + Supabase).
  - `encuadre-studio`: Laboratorio interactivo de fotografía y edición de vídeo con simulador de exposición RGB, composición y NLE multipista con Web Audio y Waveform.
  - `musilingo`: Plataforma interactiva de lectura musical, partituras y teoría musical.
  - `pulso`: PWA de salud, nutrición y entrenamiento con sincronización familiar en Firebase, importación CSV y recomendaciones con Groq IA.
  - `pylab`: Plataforma tipo Duolingo para aprender Python para ciberseguridad (197 lecciones, 15 labs AppSec, 30 CTFs, campaña Bandit y Pyodide).
  - `tankea`: Aplicación para consultar precios de gasolineras, rutas y ahorro al repostar (`https://tankea-phi.vercel.app`).
  - `signa-lse`: Aplicación web progresiva (PWA) para aprender Lengua de Signos Española (`https://signa-lse.vercel.app`).
  - `pwnfolio`: Espacio personal local de ciberseguridad para labs, notas, diagramas, flashcards y roadmap (`https://pwnfolio-kappa.vercel.app`).
- Despliegues reales en Vercel (verificados mediante CLI de Vercel).

## Product Principles

1. El proyecto manda: cada tarjeta deja ver de un vistazo qué es y cómo se siente la app antes de abrirla.
2. Un clic hasta la app: cero fricción para saltar directamente al despliegue en vivo.
3. Dinamismo con propósito: animaciones fluidas y de scroll que elevan la sensación de vitrina viva sin estorbar la navegación.
4. Honestidad técnica: solo datos, descripciones y URLs reales de los repositorios y despliegues de Sergio.

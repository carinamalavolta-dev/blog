# GUIA_ARTICULOS.md — Guía editorial para 30 artículos

Este documento define las reglas científicas, editoriales y técnicas para crear y mantener la serie de **30 artículos semanales** del blog (Psicología, Psicopedagogía y Coaching Familiar) dentro de `blog/content/posts/`.

---

## 1. Arquitectura de los 30 artículos (Bloques temáticos)

Los 30 artículos se organizan en 5 bloques de 6 artículos cada uno (30 semanas de publicación continua):

| Bloque | Enfoque principal | Artículos |
| :--- | :--- | :--- |
| **Bloque 1** | Burnout parental, límites y regulación emocional en casa | N.º 01 – 06 |
| **Bloque 2** | TDAH, funciones ejecutivas y rutinas prácticas | N.º 07 – 12 |
| **Bloque 3** | Dislexia, lectoescritura y adaptaciones escolares | N.º 13 – 18 |
| **Bloque 4** | Conducta infantil: causas físicas, sensoriales y comunicacionales | N.º 19 – 24 |
| **Bloque 5** | Coaching familiar, autonomía y vínculo escuela–familia | N.º 25 – 30 |

---

## 2. Reglas de rigor científico-divulgativo (obligatorias)

Todo artículo redactado por una persona o asistente de IA debe cumplir estas 10 reglas:

1. **Fuentes primarias verificadas:** Buscar y leer fuentes primarias (PubMed, PMC, revistas indexadas) antes de redactar. Usar solo fuentes efectivamente verificadas. **Prohibido inventar autores, años, cifras, DOI o PMID.**
2. **Niveles de evidencia y escalera de lenguaje:**
   - Rotular explícitamente el nivel de evidencia según corresponda:
     - **Nivel A:** Metaanálisis o revisiones sistemáticas sólidas.
     - **Nivel B:** Ensayos clínicos controlados o estudios de cohorte amplios.
     - **Nivel C:** Estudios observacionales pequeños, transversales o series de casos.
     - **Nivel D:** Consenso clínico o guías de práctica profesional.
     - **Nivel H:** Hipótesis o mecanismo plausible sin confirmación concluyente.
   - Respetar la escalera de lenguaje: *asociación*, *contribución plausible*, *sin evidencia*. **No usar "causa" sin respaldo sólido.**
3. **Contrapunto y límites del conocimiento:** Incluir siempre un contrapunto (estudios que no hallaron relación o muestran matices) y una sección titulada **"Qué NO sabemos todavía"**.
4. **Hipótesis explícitas:** Si un vínculo es una hipótesis (por ejemplo, frustración comunicativa → conducta), aclararlo de forma explícita.
5. **Tratamientos e intervenciones:** No afirmar que un tratamiento no sirve sin una fuente que lo respalde. Si no hay datos suficientes, escribir: *"no encontramos evidencia que respalde..."*.
6. **Alcance clínico y derivación:** No diagnosticar ni indicar dosis o tratamientos individuales. Incluir siempre la sección **"Cuándo y con quién consultar"**.
7. **Citas y paráfrasis:** Parafrasear el contenido científico. Si se usa cita textual, debe tener **menos de 15 palabras** y máximo **una cita por fuente**.
8. **Estilo y extensión:** Español rioplatense claro, tono cálido (sin culpar a madres/padres ni negar el rol de la crianza), entre **900 y 1.400 palabras**.
9. **Cierre obligatorio:**
   - Lista de fuentes con formato: `Autor/es (Año). Título. Revista. DOI / PMID`.
   - Aviso textual: *"Este artículo es informativo y no reemplaza la evaluación de un profesional de la salud."*
10. **Control de verificación:** Al entregar el borrador para revisión (antes de publicarlo), listar aparte cualquier afirmación que no se haya podido verificar con fuente primaria para decidir su ajuste o eliminación.

---

## 3. Reglas técnicas para SEO (Google) y GEO (LLMs)

- **Nombre de archivo:** `blog/content/posts/NN-slug-corto.md` (ej. `19-capricho-o-senal-fisica-sensorial.md`).
- **Frontmatter YAML:** Debe incluir `title`, `slug`, `pubDate` (`YYYY-MM-DD`, los lunes), `category`, `summary` (40–60 palabras con respuesta directa para *snippets* y LLMs) y `faqs` (2 a 3 preguntas frecuentes para generar JSON-LD `FAQPage`).
- **No modificar el generador:** `blog/build.mjs` publica automáticamente solo los artículos cuya `pubDate <= fecha actual`.

---

## 4. Plantilla oficial de artículo

Copiar esta estructura exacta al crear cada archivo en `blog/content/posts/`:

```markdown
---
title: "[TÍTULO CLARO EN ESPAÑOL]"
slug: "[slug-sin-tildes-ni-espacios]"
pubDate: "YYYY-MM-DD"
category: "[Bloque / Categoría]"
summary: "[Resumen directo de 40 a 60 palabras que responda la pregunta central del artículo con precisión y tono cálido.]"
faqs:
  - q: "[Pregunta frecuente 1 que haría un padre/madre]"
    a: "[Respuesta breve y precisa de 25 a 45 palabras, sin diagnosticar.]"
  - q: "[Pregunta frecuente 2]"
    a: "[Respuesta breve y precisa de 25 a 45 palabras.]"
---

[Introducción empática en español rioplatense: contextualiza la situación cotidiana sin culpar a las familias y presenta la tesis central del artículo.]

## Qué dice la evidencia (y con qué nivel de certeza)

[Desarrollo principal integrando fuentes primarias verificadas, indicando explícitamente el nivel de evidencia (A, B, C, D o H) y usando la escalera de lenguaje: asociación, contribución plausible o hipótesis.]

## El contrapunto: qué muestran otros estudios

[Presentar estudios que no hallaron relación, resultados mixtos o factores de confusión.]

## Qué NO sabemos todavía

[Explicar con honestidad las brechas actuales de la investigación y qué hipótesis siguen abiertas.]

## Qué podés observar y hacer en casa (sin diagnosticar)

[Pautas prácticas de observación, acompañamiento y crianza respetuosa basadas en psicopedagogía y coaching familiar.]

## Cuándo y con quién consultar

[Señales de alerta concretas y orientación sobre a qué profesional acudir: pediatra, fonoaudiólogo, terapista ocupacional, psicopedagogo o psicólogo infantil.]

## Fuentes verificadas

- [Autor/es (Año). Título del estudio. Revista. DOI / PMID.]

*Este artículo es informativo y no reemplaza la evaluación de un profesional de la salud.*
```

---

## 5. Flujo semanal de mantenimiento

1. Crear el archivo en `blog/content/posts/NN-slug.md` usando la plantilla de la Sección 4.
2. Asignar `pubDate` al lunes correspondiente.
3. Verificar localmente:
   - `npm run build` (verifica qué queda publicado hoy).
   - `npm run build:all` (previsualiza también los artículos programados a futuro).
4. Subir los cambios al repositorio (`main`); GitHub Actions ejecutará la publicación automática cada lunes.

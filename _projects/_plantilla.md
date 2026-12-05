---
# ─── PLANTILLA ─────────────────────────────────────────────────────────
# 1. Copia este archivo y renómbralo con el nombre de la obra, sin espacios
#    ni tildes, por ejemplo: mi-obra-nueva.md  (NO empiece con _ )
# 2. Llena los campos. Lo que no sepas, bórralo o déjalo vacío.
# 3. Sube las fotos a  assets/projects/mi-obra-nueva/
# Este archivo empieza con _ y por eso no aparece en el sitio.
# ───────────────────────────────────────────────────────────────────────
title: Nombre de la obra
year: 2026
line: matter            # matter | algo | body  (ver _data/lines.yml)
media: [Installation, Sound]   # medios, en inglés y con mayúscula
solo: true              # true si es individual, false si es colectiva
role: Solo              # o "Team; my role: electronics and code"
team: ""                # nombres de colaboradores
place: Bogotá
context: ""             # curso, residencia, festival, beca
status: ""              # "In progress", "Paper in progress"... vacío si está terminada
question: >-
  La pregunta de investigación de la obra, en una frase.
summary: >-
  Una o dos frases que salen en la tarjeta del índice.
cover: /assets/projects/mi-obra-nueva/portada.jpg   # vacío = portada generada
gallery:
  - src: /assets/projects/mi-obra-nueva/foto-1.jpg
    caption: Pie de foto.
video: ""               # solo el código del video de YouTube, ej. ulWG0LUPL2g
system:                 # cómo funciona: entrada, proceso, salida
  - { label: Input, title: Sensor, note: qué capta }
  - { label: Process, title: Código, note: qué hace }
  - { label: Output, title: Sonido, note: qué produce }
outputs:                # a dónde llegó: paper, expo, video, charla
  - { when: 2026, what: "Exposición en ...", url: "" }
featured: false         # true para que salga marcada en el inicio
---

Aquí va el texto largo de la obra, en párrafos normales.

## Why

Por qué existe esta obra.

## Process

Cómo la hiciste, qué falló, qué aprendiste.

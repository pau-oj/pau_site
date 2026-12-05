---
title: Huésped Errante
year: 2024
lines: [body, systems]
tag: "Bio-interaction"
tag_es: "Biointeracción"
subtitle: "Circuits mimicking biological decay"
subtitle_es: "Circuitos que imitan la descomposición biológica"
media: [Electronics, Sculpture, Code, Materials]
solo: false
role: "Team; my role: electronics design, prototyping and code"
role_es: "Colectiva; mi rol: diseño electrónico, prototipado y código"
team: Natalia Salamanca (material research), Carolina Rodríguez (fabrication), Melany Aponte (concept), Paula Ojeda
team_es: "Natalia Salamanca (investigación de materiales), Carolina Rodríguez (fabricación), Melany Aponte (concepto), Paula Ojeda"
place: Bogotá
context: Arte y Ciencias (Bio-Design), Universidad de los Andes
context_es: "Arte y Ciencias (Biodiseño), Universidad de los Andes"
question: >-
  Can a surface behave like an intrusive thought: dormant, then spreading, then fading?
question_es: "¿Puede una superficie comportarse como un pensamiento intrusivo: dormida, luego expandiéndose, luego desvaneciéndose?"
summary: >-
  A thermochromic skin heated by a nichrome array that spreads like an infection.
summary_es: "Una piel termocromática calentada por una red de nicromo que se expande como una infección."
system:
  - { label: Chemistry, title: Leuco dye, note: custom mix that shifts grey to white at 31 °C, label_es: "Química", title_es: "Pigmento leuco", note_es: "mezcla propia que cambia de gris a blanco a 31 °C" }
  - { label: Circuit, title: Resistive heating, note: 110 V nichrome wire array switched by relays, label_es: "Circuito", title_es: "Calentamiento resistivo", note_es: "red de alambre de nicromo a 110 V controlada con relés" }
  - { label: Logic, title: Arduino, note: stochastic PWM sequences that mimic viral spread, label_es: "Lógica", note_es: "secuencias PWM estocásticas que imitan un contagio" }
video: r6FxHO6_pq8
featured: true
---

*Huésped Errante* (Wandering Guest) is a living sculpture about the physical shape of intrusive thoughts. Its chemically responsive skin "breathes" in cycles of heat and cold: it stays dormant and invisible until heat makes it appear, bleaching the surface in mutating patterns before fading back into grey.

## Engineering material behaviour

The challenge was not changing colour but controlling **hysteresis**, the lag between heating and cooling. The circuit had to push 110 V through nichrome resistors without burning the pigment layer.

Unlike a pixel, this material has memory: heat dissipates slowly, so the image lingers like a ghost. The Arduino runs not as a linear loop but as a stochastic system. Resistors fire in sequences that look random but follow a logic of infection, heating neighbouring zones so the spread looks organic rather than mechanical.

<!-- es -->

*Huésped Errante* es una escultura viva sobre la forma física de los pensamientos intrusivos. Su piel químicamente sensible "respira" en ciclos de calor y frío: permanece dormida e invisible hasta que el calor la hace aparecer, blanqueando la superficie en patrones que mutan antes de volver al gris.

## Diseñar el comportamiento del material

El reto no era cambiar de color sino controlar la **histéresis**, el desfase entre calentar y enfriar. El circuito tenía que llevar 110 V por resistencias de nicromo sin quemar la capa de pigmento.

A diferencia de un píxel, este material tiene memoria: el calor se disipa lento y la imagen se queda como un fantasma. El Arduino no funciona como un ciclo lineal sino como un sistema estocástico. Las resistencias se activan en secuencias que parecen aleatorias pero siguen una lógica de infección, calentando zonas vecinas para que la expansión se vea orgánica y no mecánica.

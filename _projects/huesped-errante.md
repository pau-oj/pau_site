---
title: Huésped Errante
year: 2024
line: matter
media: [Electronics, Sculpture, Code, Materials]
solo: false
role: "Team; my role: electronics design, prototyping and code"
team: Natalia Salamanca (material research), Carolina Rodríguez (fabrication), Melany Aponte (concept), Paula Ojeda
place: Bogotá
context: Arte y Ciencias (Bio-Design), Universidad de los Andes
question: >-
  Can a surface behave like an intrusive thought: dormant, then spreading, then fading?
summary: >-
  A thermochromic skin heated by a nichrome array that spreads like an infection.
system:
  - { label: Chemistry, title: Leuco dye, note: custom mix that shifts grey to white at 31 °C }
  - { label: Circuit, title: Resistive heating, note: 110 V nichrome wire array switched by relays }
  - { label: Logic, title: Arduino, note: stochastic PWM sequences that mimic viral spread }
video: r6FxHO6_pq8
featured: true
---

*Huésped Errante* (Wandering Guest) is a living sculpture about the physical shape of intrusive thoughts. Its chemically responsive skin "breathes" in cycles of heat and cold: it stays dormant and invisible until heat makes it appear, bleaching the surface in mutating patterns before fading back into grey.

## Engineering material behaviour

The challenge was not changing colour but controlling **hysteresis**, the lag between heating and cooling. The circuit had to push 110 V through nichrome resistors without burning the pigment layer.

Unlike a pixel, this material has memory: heat dissipates slowly, so the image lingers like a ghost. The Arduino runs not as a linear loop but as a stochastic system. Resistors fire in sequences that look random but follow a logic of infection, heating neighbouring zones so the spread looks organic rather than mechanical.

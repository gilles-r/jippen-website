---
title: Wireless DMX controller firmware
summary: Taking over the undocumented firmware of a rugged wireless DMX lighting controller.
employer: Lux Lumen
period: 2026 – now
role: Embedded software engineer
result: Resolved the handed-over bug list within the first month
areas: [Embedded, Software]
tools: [Propeller 2, Spin2, PASM2, CRMX, Trello, draw.io, Claude Code]
featured: true
cover: ../../assets/engineering/stage-lighting.jpg
coverAlt: Row of stage spotlights on a truss, casting coloured beams through haze
coverCaption: Illustrative photo (CC0), not the controller itself.
order: 4
---

A rugged controller for up to 42 lighting fixtures, operated by touchscreen, rotary encoders, LED
buttons and a master fader, with wireless CRMX and USB updates. The firmware runs on a Propeller 2
in Spin and assembly, and had passed through several developers without documentation.

I learned the platform by fixing real bugs from day one, using AI-assisted debugging (Claude Code)
to pinpoint issues, then went after the hidden ones. Garbled text after boot turned out to be noise
reaching the display driver; writing known data at startup fixed it. For unreliable buttons, I drew
the assembly code as a block diagram, which made the flaw obvious, and rebuilt the logic, freeing
memory by removing leftovers of old fixes. I also set up the project's first bug tracking and
documentation.

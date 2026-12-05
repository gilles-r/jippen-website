---
title: Gas bottle detection at a scrap yard
summary: A weatherproof camera system on top of a scrap-yard crane, gathering data to spot gas bottles before they hit the shredder.
employer: Robovision
period: 2021 – 2024
role: Hardware engineer, from site survey to installation
result: Ran for months on the crane in all weather, collecting AI training data
areas: [Vision & optics, Electronics, Design & 3D printing]
tools: [Basler, GET Cameras, Fusion 360, QElectroTech, Own lens calculator]
featured: true
cover: ../../assets/engineering/scrap-camera.jpg
coverAlt: Industrial camera housing mounted on a crane cabin
gallery:
  - src: ../../assets/engineering/scrap-tablet.jpg
    alt: Tablet showing detection results next to the crane grab
    caption: Live results on a tablet.
  - src: ../../assets/engineering/scrap-cabinet.jpg
    alt: Grey electrical cabinet installed outdoors
    caption: Control cabinet.
order: 3
---

A gas bottle in a shredder explodes: a safety risk for workers and a noise problem for the
neighbours. This proof of concept for a metal recycler tested whether a camera on the crane could
collect the images an AI model needs to catch them first.

I designed the full setup: cameras, lenses and lighting, rugged housings, and an outdoor cabinet with
the computer, all at least IP65 and temperature-monitored to survive summer heat, frost and rain.
Power had to come from the crane itself, so I found a power-management unit that runs off the
machine's battery. I surveyed the site, installed everything on the crane, and checked the image
quality remotely with our data engineer.

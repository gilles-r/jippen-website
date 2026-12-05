---
title: HVAC simulation boxes
summary: Desk-side test rigs for every new HVAC unit, scaled from 20–30 to 100+ a year.
employer: Daikin Europe
period: 2015 – 2021
role: Team lead (team of 5 + external producer)
result: Output grew from 20–30 to 100+ boxes a year
areas: [Electronics, Automation & test, Process & tooling]
tools: [Jira, Multimeter, Oscilloscope, Saleae]
featured: true
cover: ../../assets/engineering/simbox-classic.jpg
coverAlt: Simulation box front panel full of coloured knobs, switches and LEDs, with a wired remote controller in front
gallery:
  - src: ../../assets/engineering/simbox-automated-row.jpg
    alt: Four grey MQTT-controlled simulation boxes stacked on a desk in an open-plan office
    caption: Automated simboxes, ready for remote testing.
order: 2
---

A simbox puts a unit's electronics in an enclosure and replaces every sensor and actuator with
something a developer can turn, flip or read: potentiometers, switches, LEDs, relays. Turn a knob
and the outdoor temperature "drops"; the firmware switches on a heater, and a 230 VAC LED lights up.

I led the team that designed and built a set for every new unit, for the Ghent, Ostend and Czech
offices. As demand grew, I brought in an external company to pre-build the most-needed boxes, and
kept planning, unblocking and supplier contact running. I still designed boxes myself and debugged
new ones and those already in use.

Built on the [I/O platform](../io-test-platform/), the boxes also support automated testing: a
script sets a temperature and the box reports back when the heater switches on.

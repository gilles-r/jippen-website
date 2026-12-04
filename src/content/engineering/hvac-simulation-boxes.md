---
title: HVAC simulation boxes
summary: 100+ boxes that turn HVAC controllers into desk-side test rigs for firmware developers.
employer: Daikin Europe
period: 2015 – 2021
role: Team lead
skills: [Electronics, Reverse engineering, Team lead, Jira, Test automation]
cover: ../../assets/engineering/simbox.jpg
coverAlt: Three grey simulation boxes and a tablet in front of a screen
order: 2
---

The unit's electronics go into an enclosure. Every sensor and actuator is replaced by something a
developer can turn, flip or read: potentiometers, switches, LEDs, relays.

Turn a knob and the outdoor temperature "drops". The firmware switches on a heater, and a 230 VAC LED
lights up.

The boxes also support automated testing. Built on the [I/O platform](../io-test-platform/), each box
has a network port: a test script sends a temperature, the box simulates it, and reports back when the
heater switches on. QA engineers can test remotely, without the boxes on their desk. The photo shows
the fully remote-controllable demo setup.

I coordinated the team that designed, built and debugged them for the Ghent, Ostend and Czech offices:
indoor units, outdoor units, user interfaces and BMS devices.

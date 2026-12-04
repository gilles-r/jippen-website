---
title: Modular I/O test platform
summary: Stackable I/O boards that let QA test HVAC firmware remotely over MQTT.
employer: Daikin Europe
period: 2015 – 2021
role: Hardware design
skills: [PCB design, Electronics, Embedded, C++, MQTT, Test automation]
cover: ../../assets/engineering/io-platform.jpg
coverAlt: Stack of green I/O boards with red relays
gallery:
  - src: ../../assets/engineering/io-platform-layout.jpg
    alt: PCB layout of an I/O board in KiCad
    caption: Layout in KiCad.
  - src: ../../assets/engineering/io-platform-relay.jpg
    alt: Relay board with eight 230 VAC outputs
    caption: 230 VAC relay board.
  - src: ../../assets/engineering/io-platform-box.jpg
    alt: I/O boards mounted in a simulation box next to an HVAC controller
    caption: Installed in a simulation box.
order: 1
---

A family of boards, each with one job: switch or read 230 VAC, switch or read low voltage, read analog
through an ADC, drive analog through a DAC.

Boards stack and talk I²C, each with its own DIP-switch address, so one box can hold exactly the I/O
a unit needs. An mbed or STM32 Nucleo runs the stack and exposes every pin over MQTT. QA engineers no
longer need the unit on their desk.

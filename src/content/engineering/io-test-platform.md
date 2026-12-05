---
title: Modular I/O test platform
summary: Stackable I/O boards that turned manual HVAC firmware tests into remote, automated runs.
employer: Daikin Europe
period: 2015 – 2021
role: Hardware design, from breadboard to production
result: Half-day manual tests became overnight automated runs
areas: [Electronics, Embedded, Automation & test]
tools: [KiCad, Mbed, C++, MQTT, Oscilloscope]
featured: true
cover: ../../assets/engineering/io-platform.jpg
coverAlt: Stack of green I/O boards with red relays
gallery:
  - src: ../../assets/engineering/simbox-internals.jpg
    alt: Open enclosure with green I/O boards, a Raspberry Pi, terminal blocks and neatly tied wiring
    caption: "Inside an automated simbox: I/O boards and a Raspberry Pi."
  - src: ../../assets/engineering/simbox-automated-front.jpg
    alt: Grey enclosure labelled "User interface HCI MQTT" with power switch and Ethernet ports
    caption: "Network-controlled: Ethernet instead of knobs."
  - src: ../../assets/engineering/simbox.jpg
    alt: Three grey simulation boxes and a tablet in front of a screen
    caption: Fully remote-controllable demo setup.
order: 1
---

Testing firmware used to mean moving simulation boxes around and rewiring them for every
combination of devices. I designed a modular I/O platform to replace that: each board handles one
type of signal, and boards stack to match the unit under test. Everything is controlled over MQTT,
so testers work remotely and tests are repeatable.

Off-the-shelf PLCs were too big and not flexible enough, so it had to be compact *and* modular. The
hardest part was the analog boards: simulating temperatures accurately needs stable voltages, which
took careful design and calibration. I took it from prototype to finished PCB, validated the
firmware, and later coordinated production with an external manufacturer.

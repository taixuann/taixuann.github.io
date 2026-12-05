---
title: "Low-Temperature Cryostat System"
type: project
layout: case-study
lang: en
slug: low-temperature-cryostat-system
permalink: /entries/low-temperature-cryostat-system/
date: 2026-03-20
year: 2026
image: "/images/projects/cryostat/cryostat_design_overview.png"
thumbnail: "/images/projects/cryostat/cryostat_design_overview.png"
cover: "/images/projects/cryostat/cryostat_design_overview.png"
cover_alt: "Design overview of the open-architecture low-temperature cryostat system"
thumbnail_alt: "Low-temperature cryostat design overview"
label: "PROJECT"
role: "Project Group Leader / Lead Instrumentation Engineer (Nov 2025 – Mar 2026)"
technologies: [Cryogenics, Instrumentation, Thermal Modeling, FreeCAD, Python, Custom PCB]
code: ""
demo: ""
paper: ""
excerpt: "Design and fabrication of an open-architecture, low-vibration cryogenic characterization platform for electrical transport measurements down to 77 K."
---

## Project Overview

Investigating emergent quantum mechanisms and low-temperature resistive switching requires low-vibration, variable-temperature transport down to liquid nitrogen temperatures (77 K–350 K). This project developed an open-architecture cryogenic characterization platform featuring modular sample holders, radiation shielding, hermetic feedthroughs, and automated thermal–electrical acquisition.

## Core Research Questions

- How can a compact cryostat minimize parasitic thermal leaks and electromagnetic noise while supporting modular PCB sample mounting for multi-terminal device characterization?
- What thermal decoupling and radiation shield geometry achieves rapid cooldown and sub-Kelvin temperature stability under high-vacuum conditions?

## Research Roles & Supervision

- **Primary Role:** Project Group Leader / Lead Instrumentation Engineer (Nov 2025 – Mar 2026)
- **Host Laboratory:** Laboratory of Advanced Materials and Application (LAMA), University of Science and Technology of Hanoi (USTH)
- **Supervisor:** Dr. Nguyen Van Quyen

---

## 1. Mechanical Subassemblies & Material Selection

The cryostat architecture was designed using parametric 3D CAD modeling, structured into five decoupled functional subsystems with strict material zoning:

1. **Top Feedthrough & Structural Mount (AISI 304 & Gold):**
   - Ø 130 mm top flange with integrated KF-25 roughing/turbopump vacuum port and Pirani sensor coupling.
   - Hermetic glass-ceramic sealed 25-pin D-sub (DB-25) feedthrough with gold-plated pins, anchoring directly onto the central column.
2. **Central Cold Finger & Thermal Column (OFHC Cu 99.99%):**
   - Solid Ø 20 mm high-purity copper rod serving as the primary cryogenic thermal conduit from the liquid nitrogen bath.
   - Equipped with three spaced copper radiation disc baffles to intercept 300 K blackbody radiation down the neck.
   - Copper anchor bobbin for heat-sinking 36 AWG phosphor-bronze measurement leads.
3. **Demountable Vacuum Chamber & Shroud (AISI 304 Stainless):**
   - Cylindrical outer jacket (Ø 114 mm OD, 3 mm wall) providing thermal vacuum insulation (< 2 × 10⁻⁵ mbar).
   - Demountable lower flange connection allowing the outer chamber to slide downward, fully exposing the internal sample stage.
4. **L-Shaped OFHC Copper Sample Holder (Cu-OFHC / Pt100 / Cartridge Heater):**
   - High-mass solid OFHC copper block (40 × 50 × 30 mm) machined in an L-shape for reduced thermal mass and direct NPT threaded coupling to the cold finger tip.
   - Precision recessed cavity housing the 4-wire Pt100 RTD platinum resistance thermometer coupled with Apiezon N cryogenic grease.
   - Dedicated cylindrical bore for the 20 W / 50 W stainless cartridge heater for closed-loop PID temperature regulation (77 K–350 K).
   - Polished copper mounting face for direct chip attachment with brass clamping fixtures.
5. **Cryogen Dewar & Superinsulation Vessel:**
   - Double-walled stainless steel dewar (Ø 384 mm, H = 600 mm) containing 30 layers of aluminized Mylar Multi-Layer Insulation (MLI) under vacuum.

![Cryostat Prototype System](/images/projects/cryostat/cryostat_system_photo.png)
*Assembled cryostat instrumentation overview and vacuum testbed during experimental calibration.*

---

## 2. Thermal Modeling & Finite-Difference Simulation

Steady-state and transient finite-difference thermal simulations in Python to evaluate temperature distributions across the cold stage and sample interface.

- **Conduction & Radiation Decoupling:** Modeled non-linear thermal conductivity *k(T)* and Stefan–Boltzmann radiation exchange.
- **Cooldown Dynamics:** Predicted cold-stage cooldown times and temperature gradients to optimize stage mass and thermal isolation necking.

![Cryostat Thermal Simulation](/images/projects/cryostat/cryostat_thermal_sim.png)
*Python-based transient finite-difference thermal modeling and gas-cooling heat dissipation profile.*

---

## 3. Electronic Interfacing & Sensor Instrumentation

Quad-twist phosphor-bronze wiring (32 AWG for heater power, 36 AWG for sensor/signal measurements) routed through the central column to the top hermetic DB-25 feedthrough, preventing laboratory electromagnetic interference while suppressing parasitic thermal conduction down the neck.

- **Sensor Integration:** 4-wire Pt100 Class A platinum RTD mounted in the sample holder's recessed pocket, providing sub-Kelvin temperature feedback.
- **Closed-Loop PID Control:** Custom PWM circuit driving a 20 W / 50 W cartridge heater to maintain precise isothermal setpoints between 77 K and 350 K.

![Sample Stage Assembly](/images/projects/cryostat/cryostat_sample_assembly.png)
*Close-up of sample mounting assembly, integrated Pt100 RTD sensor, and low-temperature wiring.*

---

## Outcomes & Current Status

- **Operational Status:** Fully operational cryogenic measurement platform deployed at the Laboratory of Advanced Materials and Application (USTH).
- **Experimental Applications:** Directly utilized for variable-temperature electrical characterization (77 K–350 K) of thin-film memristors, oxide semiconductors, and nanomaterial crossbar arrays.

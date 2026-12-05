---
title: "Low-Temperature Cryostat System"
type: project
layout: case-study
lang: en
slug: low-temperature-cryostat-system
permalink: /entries/low-temperature-cryostat-system/
date: 2026-02-25
year: 2026
image: "/images/projects/cryostat/cryostat_design_overview.png"
thumbnail: "/images/projects/cryostat/cryostat_design_overview.png"
cover: "/images/projects/cryostat/cryostat_design_overview.png"
cover_alt: "Schematic design overview of the DIY low-temperature cryostat system"
thumbnail_alt: "Low-temperature cryostat design overview"
label: "PROJECT"
role: "Project Group Leader (Nov 2025 – Feb 2026)"
technologies: [Cryogenics, SS304L, OFHC Cu, Arduino PID, Python Tkinter, FDE Simulation]
code: ""
demo: ""
paper: ""
excerpt: "Design, fabrication, and validation of a low-cost DIY cryostat system targeting 77–300 K with an Arduino-based PID controller, Python GUI, and 3D FDE thermal modeling."
---

## Project Overview

Commercial cryogenic characterization platforms typically cost tens of thousands of dollars and offer limited flexibility for custom experimental setups. This group R&D project designed, fabricated, and characterized a low-cost, customizable variable-temperature cryostat targeting **77 K to 300 K** for fundamental materials science and low-temperature electrical measurements.

The platform pairs an **SS304L** outer vacuum jacket and inner rod with an **OFHC Cu** cold finger and L-shaped sample holder, an **Arduino UNO R3** PID controller using **Åström–Hägglund** relay auto-tuning and **Tyreus–Luyben** rules, a **Python Tkinter** GUI with **Keithley** VISA integration, and a **3D finite-difference explicit (FDE)** thermal simulation model.

## Team & Supervision

- **Project Team:** Nguyen Xuan Tai (Group Leader), Nguyen Tien Dat, Tran Phan Sang, Nguyen Minh Tam (Department of Advanced Materials Science and Nanotechnology, USTH)
- **Supervisors:** Dr. Nguyen Van Quyen (AMSN Department, USTH) and Nguyen Van Huan (An Tai Loc Trading and Service Co., Ltd.)
- **Host Laboratory:** Laboratory of Advanced Materials and Application (LAMA), University of Science and Technology of Hanoi (USTH)

---

## 1. Mechanical Architecture & Materials Selection

The cryostat is built around a demountable vacuum-insulated variable-temperature insert with strict material zoning for thermal conduction versus thermal isolation:

1. **Outer Vacuum Jacket & Top Flange (SS304L):**
   - Constructed as a **DN100** hollow tube of **SS304L** (selected for its f.c.c. cryogenic ductility, low thermal conductivity, low carbon content, and high electrical resistivity) with top-flange ports for a **turbomolecular pump**, pressure gauge, helium backfill reservoir, and vent port, sealed with O-rings and clamps.
   - Vacuum closing checks reached high vacuum down to **10⁻¹² mbar**.
2. **Inner Rod & Radiation Baffles (SS304L):**
   - The **SS304L** inner rod is brazed to a **DB25** electrical vacuum feedthrough at the top flange and coupled to the sample holder via **NPT threads** at the bottom.
   - **Three radiation baffles** mounted along the rod suppress radiative heat transfer from the room-temperature top flange.
3. **Cold Finger & L-Shaped Sample Holder (OFHC Cu):**
   - Both the cylindrical **cold finger** (at the bottom of the outer vacuum jacket, immersed in LN₂) and the **L-shaped sample holder** (at the bottom of the inner rod) are machined from **OFHC Cu** for high cryogenic thermal conductivity and low thermal mass.
   - Precision-drilled bores in the sample holder house the cartridge heater and Pt100 sensor; **Dow Corning** high-vacuum silicone thermal grease provides electrical insulation and thermal coupling, while **Z-spring SMD contacts** soldered onto the back of the sample PCB press against the sample to provide mechanical retention and 4-probe electrical paths.
4. **Cryogenic Wiring & Joining:**
   - **32 AWG** (heater) and **36 AWG** (sensors and 4-probe electrical measurements) quad-twist **phosphor-bronze (PhBr)** wires are routed helically along the SS304L inner rod and secured with **Kapton** tape for strain relief and reduced parasitic heat conduction.
   - **Kapton** and **PTFE** are used for low-outgassing insulation, brass screws secure copper parts (increasing contact pressure upon cooling), and **97%In–3%Ag** solder is used for gold-plated contacts.

![Assembled Cryostat System](/images/projects/cryostat/cryostat_system_photo.png)
*Assembled cryostat system and vacuum/gas-handling interfaces.*

![OFHC Copper Sample Holder](/images/projects/cryostat/cryostat_ofhc_copper_block.png)
*Fabricated L-shaped OFHC Cu sample holder and sample-mounting assembly.*

---

## 2. PID Temperature Controller & Python GUI

Active thermal regulation is handled by a custom hardware/software loop:

- **Sensing & Heating Hardware:** Two **4-wire Pt100 Class A** thin-film RTDs (sample holder and sample) are digitized via **MAX31865** RTD-to-digital converters over SPI to an **Arduino UNO R3**. A **12 V, 20 W** cartridge heater (Ni80Cr20 wire, ceramic core, MgO insulation, SS304L sheath) is driven via PWM through a low-side **IRLZ44N** MOSFET (150 Ω gate resistor on Pin 6) with a hardware **Emergency Stop** switch inside an ABS enclosure.
- **Auto-Tuning & Control Law:** Initial parameters are identified via **Åström–Hägglund** relay auto-tuning ($K_u = 4d / (\pi A)$) and mapped using conservative **Tyreus–Luyben** rules ($K_p = K_u / 2.2$, $T_i = 2.2 T_u$, $T_d = T_u / 6.3$) suited for high-thermal-inertia cryostats before switching to discrete closed-loop PID control.
- **Python Tkinter GUI:** Multi-threaded interface managing serial communication with the Arduino and **VISA** communication with a **Keithley** multimeter for simultaneous real-time plotting of temperature stability and sample resistance, with `.txt` and `.xlsx` export.

![Python Tkinter GUI](/images/projects/cryostat/cryostat_gui.png)
*Python Tkinter GUI displaying real-time temperature regulation and sample resistance.*

![PID Auto-Tuning and Stabilization](/images/projects/cryostat/cryostat_pid_stabilization.png)
*Relay auto-tuning (~150–600 s, ±2.5 K oscillation around 310 K) transitioning into closed-loop PID stabilization (~1500–1700 s, ±0.4 K steady-state variation).*

---

## 3. Experimental Validation: Ambient, Vacuum & Cryogenic Operation

1. **Ambient Step & In-Situ 4-Probe Resistivity (310 K → 350 K):**
   - Under ambient conditions at 310 K, the controller stabilized temperature within **±0.4 K** (1500–1700 s).
   - Stepping the setpoint from **310 K to 350 K** (+40 K) produced a controlled **~5 K (~1.4%)** overshoot to 355 K and settled around 350 K by ~600 s.
   - Simultaneous 4-probe resistance tracked temperature reversibly without hysteresis: **0.194–0.196 Ω** at 310 K, peaking near **0.212 Ω** at 355 K, and stabilizing at **0.208–0.210 Ω** at 350 K.
2. **Vacuum PID Regulation (302 K → 350 K):**
   - Under vacuum isolation (eliminating convective cooling), three relay auto-tuning cycles over ~90 s captured the increased thermal inertia before locking onto the **350 K** setpoint with damped oscillations.
3. **Cryogenic Testing (LN₂ in EPS Foam Cooler + He Purge):**
   - Immersing the outer jacket in liquid nitrogen inside a temporary **EPS foam cooler** with helium purge cooled the stage from **275 K to ~190 K** in **82.0 s** and held a stable equilibrium at **190 K** for **619.0 s** without drift.
   - The 190 K floor reflected rapid LN₂ boil-off and heat leakage of the temporary foam cooler rather than a control limit.
   - Dynamic PID tracking was verified across large cryogenic steps between **160 K and 300 K** (including **190 → 200 K** in 194.5 s, **200 → 220 K** in 224.5 s, **220 → 287 K** in 220.5 s, **287 → 300 K** in 494.5 s, **300 → 250 K** in 236.0 s, and **250 → 220 K** in 140.5 s) with negligible steady-state error and no sustained oscillations.

![Ambient PID Step and Resistivity](/images/projects/cryostat/cryostat_pid_normal_resistivity.png)
*(A) Ambient PID step response (310 K → 350 K) and (B) synchronized 4-probe sample resistance tracking without hysteresis.*

![Vacuum PID Performance](/images/projects/cryostat/cryostat_vacuum_curve.png)
*PID auto-tuning and setpoint locking at 350 K under vacuum isolation.*

![Cryogenic Cooling and PID Steps](/images/projects/cryostat/cryostat_cooling_curve.png)
*Cryogenic cooling to ~190 K in an LN₂ foam cooler and dynamic PID step tracking up to 300 K.*

---

## 4. 3D FDE Thermal Simulation (300 K → 77 K)

To predict cooling kinetics prior to dedicated dewar testing, a **3D finite-difference explicit (FDE)** solver was developed in Python:

- Incorporates temperature-dependent **OFHC Cu** properties from the NIST Cryogenic Material Properties database and Knudsen-regime effective gas conductivity $k_{\text{eff}} = k_{\text{bulk}}(T) / (1 + Kn \cdot \beta)$ for **He** and **N₂** exchange gases.
- Models a 3D voxelized copper sample holder with adiabatic exterior boundaries and bottom-surface gas-exchange heat extraction, serving as a predictive baseline for future experimental verification of gap distance and exchange-gas pressure effects.

![3D FDE Cooling Mechanism](/images/projects/cryostat/cryostat_fde_cooling_mechanism.png)
*Discrete 3D voxel mesh model illustrating heat extraction from the OFHC Cu sample holder.*

![Thermal Properties and Gas Simulation](/images/projects/cryostat/cryostat_thermal_sim.png)
*Modeled cryogenic cooling and gas-pressure thermal behavior.*

---

## Conclusions & Next Steps

- **Validated Capabilities:** Demonstrated high vacuum down to **10⁻¹² mbar**, **±0.4 K** ambient PID stability, hysteresis-free 4-probe resistance tracking, and stable cryogenic PID step control from **160 K to 300 K**.
- **Next Steps:** Replace the temporary EPS foam cooler with a dedicated vacuum-insulated **LN₂ dewar** to reach the **77 K** baseline and experimentally validate the 3D FDE predictions across exchange-gas (He / N₂) pressures and gap distances.

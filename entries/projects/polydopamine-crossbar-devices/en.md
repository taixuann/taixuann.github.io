---
title: "Polydopamine-based Crossbar Devices"
type: project
layout: case-study
lang: en
slug: polydopamine-crossbar-devices
permalink: /entries/polydopamine-crossbar-devices/
date: 2026-06-01
year: 2026
image: "/images/projects/pda/pda_graphical_abstract.png"
thumbnail: "/images/projects/pda/pda_graphical_abstract.png"
cover: "/images/projects/pda/pda_graphical_abstract.png"
cover_alt: "Graphical abstract of electric field-driven volatile switching in protonated polydopamine asymmetric junctions"
thumbnail_alt: "Protonated polydopamine asymmetric crossbar memristor graphical abstract"
label: "PROJECT"
role: "Research Assistant | First Author / Experimental Lead (Sep 2025 – Present)"
technologies: [Protonated Polydopamine, Volatile Memristors, Electrochemistry, XPS & AFM, High-Speed Pulse Characterization]
code: ""
demo: ""
paper: "/entries/pcet-polydopamine-crossbars/"
excerpt: "Electric field-driven, polarity-dependent volatile threshold switching in ultrathin (23 nm) ITO/PDA–H⁺/eC/Cu asymmetric junctions with ~0.6 V threshold, ~300 pJ switching energy, and >10⁶-cycle endurance."
---

## Project Overview

This project investigates electric field-driven, polarity-dependent volatile conductance switching in asymmetric solid-state crossbar junctions (`ITO/PDA–H⁺/eC/Cu`, 200 × 200 µm²) comprising an ultrathin (~23 nm) protonated polydopamine (`PDA–H⁺`) layer sandwiched between indium tin oxide (`ITO`) and electron-beam evaporated carbon/copper (`eC/Cu`) top electrodes. While pristine `ITO/PDA/eC/Cu` junctions remain electrically non-switching, controlled electrochemical protonation unlocks reproducible unipolar volatile threshold switching strictly under positive bias on the top electrode.

![Graphical Abstract](/images/projects/pda/pda_graphical_abstract.png)
*Overview of the asymmetric `ITO/PDA–H⁺/eC/Cu` junction and interfacial proton-displacement volatile switching.*

## Research Roles & Supervision

- **Primary Role:** Research Assistant | First Author / Experimental Lead (Sep 2025 – Present)
- **Host Laboratory:** Laboratory of Advanced Materials and Application (LAMA), University of Science and Technology of Hanoi (USTH)
- **Supervisor:** Dr. Quyen Van Nguyen
- **Visiting Scholar Appointment:** Molecular Electronics Lab, Guangdong Technion Israel Institute of Technology (GTIIT), China (June 2026)

---

## 1. Electropolymerization, Protonation & Device Architecture

- **Pristine Film Deposition:** Potentiodynamic electropolymerization of dopamine on patterned ITO bottom electrodes (200 µm width) by cycling between −0.5 V and +0.5 V vs. SCE for 10 cycles, yielding a ~24.20 nm PDA film.
- **Controlled Protonation:** Chronoamperometry in 0.1 M HCl + 0.1 M KCl (pH ~ 3) at +0.25 V for 60 s (2.73 µC/cm²), converting amine sites into protonated donor groups (`−NH₃⁺` / `−NH₂⁺−`) with a film thickness of ~23.29 nm.
- **Top Electrode Metallization:** Electron-beam evaporation through a shadow mask of 10 nm carbon (`eC` at 0.1 Å/s) followed by 50 nm `Cu` (at 0.5 Å/s), forming 200 × 200 µm² crossbar junctions.

![Protonation Strategy Schematic](/images/projects/pda/pda_protonation_scheme.png)
*Schematic illustration of the electrochemical protonation strategy converting pristine polydopamine (PDA) into protonated PDA–H⁺.*

---

## 2. Electrochemistry, XPS & AFM Characterization

- **CV & EIS (`[Fe(CN)₆]³⁻/⁴⁻` in 0.1 M KCl, pH = 3):** Pristine PDA shows a nearly reversible redox couple with interfacial charge-transfer resistance *R*_ct ≈ 1.14 kΩ, whereas protonated `PDA–H⁺` suppresses probe permeation and increases *R*_ct to ≈ 65.6 kΩ.
- **XPS Core-Level Analysis:** N 1s deconvolution confirms C=N (~399 eV), amine −NH₂/−NH− (~400 eV), and a clear increase in protonated amine species (401.6 eV); C 1s shows increased C–N/C–O (286.2 eV) and C=O (287.8 eV) contributions.
- **AFM Morphology:** `ITO/PDA–H⁺` exhibits a smooth, uniform surface with RMS roughness of 2.6 nm (compared to 3.22 nm for bare ITO and 3.35 nm for `ITO/PDA`).

![Electrochemistry, XPS, and AFM Characterization](/images/projects/pda/pda_electrochem_xps_afm.png)
*(A) Cyclic voltammetry and (B) Nyquist EIS responses of pristine and protonated PDA in 0.1 M KCl (pH 3). (C) High-resolution N 1s XPS spectra on ITO. (D) AFM topography of `ITO/PDA–H⁺` over 4 × 4 µm².*

---

## 3. Unipolar Volatile Switching & Cycling Endurance

- **Pristine Control (`ITO/PDA/eC/Cu`):** Across 56 of 60 tested devices, *I–V* curves are symmetrical and non-switching with a low-bias resistance of ~29.5 MΩ.
- **Protonated Junction (`ITO/PDA–H⁺/eC/Cu`):** 92 of ~100 tested devices demonstrated reproducible unipolar volatile threshold switching for at least 50 cycles, with sustained operation over >600 consecutive sweeps (~2 hours). Switching occurs strictly under positive bias on the `eC/Cu` top electrode, while negative bias remains Ohmic and non-switching.
- **Key Metrics:** Threshold voltage *V*_th ≈ 0.6 V (distributed mainly between 0.5 and 1.1 V), steep SET transition slope ≈ 23.6 dec/V (off-state slope 0.17), rectification ratio ~10³ at ±1 V, and ON-state resistance ~200× lower than pristine PDA at 1 V (low-bias resistance ~28.6 MΩ).
- **Pulsed Endurance:** Maintained clear separation between HRS (~31.3 MΩ) and LRS (~30 kΩ, ON/OFF ratio ~10³) over **>10⁶ cycles** (*V*_SET = 2.7 V, *V*_read = 0.25 V).

![DC I-V Switching Responses](/images/projects/pda/pda_iv_switching.png)
*(A) I–V overlay of pristine `ITO/PDA/eC/Cu` devices (inset: 200 × 200 µm² device structure). (B) Unipolar volatile switching of `ITO/PDA–H⁺/eC/Cu` under positive top-electrode bias.*

![Log-Log I-V, CDF, and Pulsed Endurance](/images/projects/pda/pda_logiv_cdf_endurance.png)
*(A) Log–log I–V analysis showing slopes of 0.17 (off-state) and 23.6 (SET transition). (B) Cumulative distribution of V_SET across devices, samples, and batches. (C) Pulsed endurance up to 10⁶ cycles.*

---

## 4. High-Speed Pulse Transients & Interfacial Mechanism

- **Sub-Microsecond Kinetics:** Under 9 µs pulses (τ_rise = τ_fall = 250 ns, 1.25–2.75 V), turn-on relaxation time τ_rise accelerates from 340 ns to 210 ns with increasing pulse amplitude, while zero-field turn-off recovery τ_fall remains nearly invariant (320–360 ns).
- **Asymmetric Displaced Charge:** Integrated rising-edge charge *Q*_rise increases from 3.55 to 10.67 µC/cm², yielding surplus charge Δ*Q* = *Q*_rise − *Q*_fall of 0.67 to 5.29 µC/cm² (4.2 × 10¹² to 3.3 × 10¹³ cm⁻² protons, ~3–5% sub-monolayer coverage of ITO surface sites).
- **Low Power & Energy:** At 1.25 V, the junction operates at ~200 µW with a switching energy of **~300 pJ per event**.
- **Proposed Mechanism:** Field-assisted deprotonation across the sub-nanometer `ITO/PDA–H⁺` Helmholtz interface (`PDA–H⁺ + ITO–OH → PDA + ITO–OH₂⁺`) forms a compact interfacial dipole that lowers and narrows the electron-injection barrier from ITO into the polymer.

![Voltage-Dependent Pulse Transients](/images/projects/pda/pda_pulse_transient.png)
*(A) Transient current under 9 µs pulses (1.25–2.75 V). (B) Rise and fall decay times vs. pulse amplitude. (C) Integrated charge density Q_rise and Q_fall.*

---

## Outcomes & Manuscript

- **Undergraduate Thesis:** *"Fabrication and Characterization of Polydopamine-based Crossbar Devices"* (USTH, 2026).
- **Manuscript:** **Nguyen, T. X.**, Le, H. T., Tran, V. T., Nguyen, Q. V., *"Electric Field-Driven Volatile Switching in Protonated Polydopamine Asymmetric Junctions."* (Target: *Journal of the American Chemical Society*).
